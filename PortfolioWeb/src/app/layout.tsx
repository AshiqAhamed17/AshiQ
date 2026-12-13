import "./globals.css";
import Script from "next/script";
import type { Metadata, Viewport } from "next";
import CommandPalette from "@/components/command-palette";
import Marquee from "@/components/marquee";
import SkinExtras from "@/components/skin-extras";
import StatusBar from "@/components/status-bar";
import { codeforces } from "@/content/problems";
import { fetchCodeforces } from "@/lib/codeforces";
import Toaster from "@/components/toaster";
import TopBar from "@/components/top-bar";
import { fontVariables } from "@/lib/fonts";
import { getLiveData } from "@/lib/live-data";
import { DEFAULT_SKIN, skinBootScript } from "@/lib/skins";
import { getPersonSchema, getProfilePageSchema, getWebsiteSchema } from "@/lib/jsonLd";
import { siteConfig } from "@/site.config";

const { seo, contact, identity } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(contact.siteUrl),
  title: { template: seo.titleTemplate, default: seo.defaultTitle },
  description: seo.defaultDescription,
  keywords: seo.keywords,
  authors: [{ name: identity.name, url: contact.siteUrl }],
  creator: identity.name,
  manifest: "/manifest.json",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    locale: seo.locale,
    url: contact.siteUrl,
    title: seo.defaultTitle,
    description: seo.defaultDescription,
    siteName: identity.name,
    images: [{ url: seo.ogImage, width: 1200, height: 630, alt: identity.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.defaultDescription,
    images: [seo.ogImage],
    creator: seo.twitterHandle,
  },
  alternates: {
    canonical: contact.siteUrl,
    types: { "application/rss+xml": [{ url: "/feed.xml", title: `${identity.name} · log` }] },
  },
};

export const viewport: Viewport = {
  themeColor: seo.themeColor,
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [live, cf] = await Promise.all([getLiveData(), fetchCodeforces(codeforces.handle)]);
  const jsonLd = [{ "@context": "https://schema.org", ...getPersonSchema() }, getWebsiteSchema(), getProfilePageSchema()];

  return (
    // data-skin is rewritten before paint by skinBootScript, hence suppressHydrationWarning.
    <html lang="en" data-skin={DEFAULT_SKIN} className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: skinBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[90] focus:bg-inv focus:px-3 focus:py-2 focus:text-inv-foreground">
          skip to content
        </a>
        <Marquee
          data={{
            source: live.source,
            root: live.root,
            lifetime: live.lifetime,
            streak: live.streak,
            findings: live.findings,
            ethglobal: live.ethglobal,
          }}
        />
        <TopBar />
        {children}
        <StatusBar
          data={{
            source: live.source,
            root: live.root,
            lifetime: live.lifetime,
            sparkline: live.sparkline,
            ethglobal: live.ethglobal,
            lastDate: live.days[live.days.length - 1].date,
            cfRating: cf?.rating ?? null,
            build: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "dev",
          }}
        />
        <SkinExtras
          data={{
            root: live.root,
            throughput: siteConfig.projects.find((p) => p.slug === "parallax")?.facts.find((f) => f.key === "throughput")?.value ?? "—",
            threatModels: siteConfig.projects.filter((p) => p.detail.tab === "trust-model").length,
            name: siteConfig.identity.name,
          }}
        />
        <CommandPalette />
        <Toaster />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
