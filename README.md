# জেলা পরিষদ, ঠাকুরগাঁও: public portal

Front end for the Zila Parishad Thakurgaon website. It is a Next.js monorepo with three workspaces:

- `apps/web`: the site.
- `packages/ui`: design system.
- `packages/content`: site content and media manifest.

Design rules are in `DESIGN.md`, and the change history is in `BUILD-LOG.md`.

## Develop

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck && npm run lint
```

## Docker

You need Docker with Compose v2.

**Release image.** The build stops on purpose while temporary art or photos are still in use; see `apps/web/scripts/check-art.mjs` and `check-media.mjs`.

```bash
docker compose up --build -d             # http://localhost:3000
```

**Local preview.** This skips those two checks. Do not publish a preview image.

```bash
docker compose build --build-arg PREVIEW=true
docker compose up -d
```

**Stop.**

```bash
docker compose down
```

### What the image contains

- The `Dockerfile` has three stages:
  1. `npm ci`.
  2. `next build` with `output: "standalone"`.
  3. The runtime stage, which holds only Node and the traced server bundle, static assets and public files.
- The container runs as the unprivileged `node` user.
- Compose adds these safeguards:
  - a read-only root filesystem (tmpfs for `/tmp` and the image cache)
  - all Linux capabilities dropped
  - `no-new-privileges`
  - a 512 MB memory and 1 CPU limit
  - rotated logs
  - a health check on `/`
- Security headers and the per-request CSP nonce come from the app itself (`next.config.ts`, `proxy.ts`).
- In production, put HTTPS (a TLS reverse proxy) in front of port 3000.
