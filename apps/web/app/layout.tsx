import type { Metadata, Viewport } from "next"
import { headers } from "next/headers"
import "@workspace/ui/globals.css"
import { body, heading } from "./fonts"
import { ThemeProvider } from "@/components/theme-provider"
import { SiteHeader } from "@/components/site/header"
import { SiteFooter } from "@/components/site/footer"
import { JsonLd } from "@/components/site/json-ld"
import { A11Y_BOOT } from "@/components/site/a11y-tools"
import { SITE, CONTACT } from "@workspace/content/facts"

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: "জেলা পরিষদ, ঠাকুরগাঁওয়ের দাপ্তরিক ওয়েবসাইট: নাগরিক সেবা, ডাকবাংলো, নোটিশ, বাজেট ও প্রকল্পের তথ্য, অভিযোগ ও আবেদন।",
  applicationName: SITE.name,
  openGraph: { type: "website", siteName: SITE.name, locale: "bn_BD" },
  alternates: { canonical: "/" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0a2e22" },
    { media: "(prefers-color-scheme: dark)", color: "#071a13" },
  ],
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The nonce proxy.ts generated for this request (docs: content-security-policy.md).
  const nonce = (await headers()).get("x-nonce") ?? undefined

  return (
    <html lang="bn-BD" suppressHydrationWarning className={`${body.variable} ${heading.variable}`}>
      <body className="relative flex min-h-svh flex-col">
        {/* Applies the visitor's saved text size / contrast before the first paint. */}
        <script nonce={nonce} dangerouslySetInnerHTML={{ __html: A11Y_BOOT }} />
        <a
          href="#main"
          className="sr-only z-50 rounded-md bg-green px-4 py-2 text-on-green focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          মূল বিষয়বস্তুতে যান
        </a>
        <ThemeProvider nonce={nonce}>
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
        <JsonLd
          nonce={nonce}
          data={{
            "@context": "https://schema.org",
            "@type": "GovernmentOrganization",
            name: SITE.name,
            alternateName: SITE.nameEn,
            url: SITE.url,
            email: CONTACT.emails[0],
            telephone: CONTACT.officePhone.tel,
            foundingDate: String(SITE.established),
            address: { "@type": "PostalAddress", addressLocality: "Thakurgaon", addressCountry: "BD" },
            geo: { "@type": "GeoCoordinates", latitude: CONTACT.geo.lat, longitude: CONTACT.geo.lng },
            parentOrganization: { "@type": "GovernmentOrganization", name: SITE.ministry },
            inLanguage: "bn-BD",
          }}
        />
      </body>
    </html>
  )
}
