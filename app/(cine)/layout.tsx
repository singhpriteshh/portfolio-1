import type { Metadata, Viewport } from "next";
import { Newsreader, Inter_Tight, Space_Mono, Mrs_Saint_Delafield } from "next/font/google";
import { SITE_URL } from "@/lib/seo";
import "./cine.css";

const serif = Newsreader({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-serif", display: "swap" });
const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans", display: "swap" });
const mono = Space_Mono({ subsets: ["latin"], weight: "400", variable: "--f-mono", display: "swap" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", variable: "--f-script", display: "swap" });

const DESC = "Pritesh Singh — full-stack software engineer. Selected work, core projects, skills and journey, told as a scroll-driven film.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Pritesh Singh — Full-stack Software Engineer", template: "%s | Pritesh Singh" },
  description: DESC,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Pritesh Singh", title: "Pritesh Singh — Full-stack Software Engineer", description: DESC },
  twitter: { card: "summary_large_image", title: "Pritesh Singh — Full-stack Software Engineer", description: DESC, creator: "@singhpriteshh" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#07080c" };

export default function CineLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
