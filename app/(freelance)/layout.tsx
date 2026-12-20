import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { DESCRIPTION, KEYWORDS, SITE_NAME, SITE_URL, jsonLd } from "@/lib/seo";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: "%s | Pritesh Singh" },
  description: DESCRIPTION,
  keywords: KEYWORDS,
  authors: [{ name: "Pritesh Singh", url: SITE_URL }],
  creator: "Pritesh Singh",
  alternates: { canonical: "/freelance" },
  openGraph: { type: "website", url: "/freelance", siteName: SITE_NAME, title: SITE_NAME, description: DESCRIPTION, locale: "en_US" },
  twitter: { card: "summary_large_image", title: SITE_NAME, description: DESCRIPTION, creator: "@singhpriteshh" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  // add your Google Search Console token here: verification: { google: "..." },
};

export const viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={grotesk.variable}>
      <body className="noise">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
