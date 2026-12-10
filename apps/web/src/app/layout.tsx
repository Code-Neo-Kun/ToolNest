import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SupportFloatingButton } from "@/components/ui/SupportButton";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { Analytics } from "@vercel/analytics/react";
import { TOOLS } from "@/lib/tools-registry";
import { SITE_URL, SITE_NAME, CONTACT_EMAIL } from "@/lib/site-config";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ToolNest — Free Browser-Only Online Tools",
    template: "%s | ToolNest",
  },
  description:
    `${TOOLS.length}+ fast, free browser-only tools for images, PDFs, text, developers, SEO, and finance. Zero uploads, zero ads, no signup required.`,
  keywords: [
    "free online tools",
    "browser image resizer",
    "compress image to 50kb",
    "resize photo in cm",
    "client side image compressor",
    "merge pdf without upload",
    "compress pdf online",
    "json formatter",
    "jwt decoder offline",
    "regex tester online",
    "unix timestamp converter",
    "seo tools",
    "sitemap generator",
    "open graph preview",
    "income tax calculator india",
    "gst calculator",
    "sip calculator",
    "developer tools",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ToolNest — Free Browser-Only Online Tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  verification: {
    google: "google9845a8efe8fbd2e6",
  },
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/icon-192.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0b1120" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = JSON.stringify([
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icons/icon-512.png`,
      description:
        `${TOOLS.length}+ fast, free browser-only online tools for images, PDFs, text, developers, SEO, and finance. Zero uploads, zero ads, no signup required.`,
      contactPoint: {
        "@type": "ContactPoint",
        email: CONTACT_EMAIL,
        contactType: "customer support",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      url: SITE_URL,
      name: SITE_NAME,
      description:
        `${TOOLS.length}+ fast, free browser-only online tools. All processing happens locally in your browser.`,
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: SITE_URL,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ]);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <ThemeProvider>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: structuredData }}
          />
          <Script
            src="https://www.googletagmanager.com/gtag/js?id=G-MMT2FDG4WS"
            strategy="lazyOnload"
          />
          <Script id="google-analytics" strategy="lazyOnload">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-MMT2FDG4WS');
            `}
          </Script>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to content
          </a>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <SupportFloatingButton />
          {process.env.VERCEL === "1" && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  );
}
