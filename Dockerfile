# syntax=docker/dockerfile:1
# Zila Parishad Thakurgaon portal: production image (front end only, no database).
#
#   docker compose up --build                      # release build: art and media guards enforced
#   docker compose build --build-arg PREVIEW=true  # local preview while temporary art/photos are in use
#
# Stages: deps (npm ci) → build (next build, standalone output) → run (Node only, non-root).

ARG NODE_IMAGE=node:22-alpine

# ---------- 1. dependencies (cached until a package.json or the lockfile changes) ----------
FROM ${NODE_IMAGE} AS deps
WORKDIR /repo
COPY package.json package-lock.json .npmrc ./
COPY apps/web/package.json apps/web/
COPY packages/content/package.json packages/content/
COPY packages/ui/package.json packages/ui/
COPY packages/eslint-config/package.json packages/eslint-config/
COPY packages/typescript-config/package.json packages/typescript-config/
RUN --mount=type=cache,target=/root/.npm \
    npm ci --no-audit --no-fund

# ---------- 2. build ----------
FROM ${NODE_IMAGE} AS build
WORKDIR /repo
ENV NEXT_TELEMETRY_DISABLED=1
# PREVIEW=true skips the release guards (scripts/check-art.mjs, check-media.mjs),
# which stop the build while temporary art or photos are still in use.
ARG PREVIEW=false
COPY --from=deps /repo/node_modules ./node_modules
COPY . .
RUN if [ "$PREVIEW" = "true" ]; then \
      echo "PREVIEW build: release guards skipped. Do not publish this image."; \
      cd apps/web && npx next build; \
    else \
      npm run build -w web; \
    fi

# ---------- 3. runtime ----------
FROM ${NODE_IMAGE} AS run
ARG PREVIEW=false
LABEL org.opencontainers.image.title="zpthakurgaon-portal" \
      org.opencontainers.image.description="Zila Parishad Thakurgaon public portal (Next.js)" \
      bd.gov.zpthakurgaon.preview="${PREVIEW}"
WORKDIR /app
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# Only the traced server bundle, the static assets and public files. No sources, no dev tools.
COPY --from=build --chown=node:node /repo/apps/web/.next/standalone ./
COPY --from=build --chown=node:node /repo/apps/web/.next/static ./apps/web/.next/static
COPY --from=build --chown=node:node /repo/apps/web/public ./apps/web/public

# The official image's unprivileged "node" user (uid 1000).
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD wget -q --spider http://127.0.0.1:3000/ || exit 1
CMD ["node", "apps/web/server.js"]
