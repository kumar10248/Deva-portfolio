import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { profile, siteUrl } from "@/constants/profile";
import { pageMetadata } from "@/lib/metadata";
import "./globals.css";

const inter = localFont({
  src: "../../fonts/Inter-Variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

// Vercel sets VERCEL_ENV. Preview deployments must stay out of search results.
const indexable = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === "production";

export const metadata: Metadata = {
  ...pageMetadata({ description: profile.metaDescription, path: "/" }),
  metadataBase: new URL(siteUrl),
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  robots: indexable
    ? {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
      }
    : { index: false, follow: false },
  viewport: { width: "device-width", initialScale: 1 },
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#111416" },
  ],
};

// Runs before first paint. A saved choice wins over the system preference.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <a
          href="#main"
          className="sr-only z-50 focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:bg-foreground focus:px-4 focus:py-2 focus:text-background"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <Footer />
        <JsonLd
          data={{
            "@graph": [
              {
                "@type": "Person",
                "@id": `${siteUrl}/#person`,
                name: profile.name,
                url: siteUrl,
                image: `${siteUrl}/about_profile.png`,
                jobTitle: "Software Engineer",
                email: `mailto:${profile.email}`,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Bengaluru",
                  addressCountry: "IN",
                },
                sameAs: [profile.github, profile.linkedin],
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                name: profile.name,
                url: siteUrl,
                publisher: { "@id": `${siteUrl}/#person` },
              },
            ],
          }}
        />
        <Analytics />
      </body>
    </html>
  );
}
