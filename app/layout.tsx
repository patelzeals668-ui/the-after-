import type { Metadata, Viewport } from "next";
import { Open_Sans, Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { site } from "@/lib/data/company";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/motion/PageTransition";
import EditorialMotion from "@/components/motion/EditorialMotion";

const heading = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Software Development & IT Consulting`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["software development", "IT consulting", "product engineering", "cloud platforms", "AI automation", "THE AFTER"],
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#f5f5f2",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    logo: new URL("/logo.png", site.url).toString(),
    description: site.description,
  };

  return (
    <html lang="en" className={`${heading.variable} ${body.variable}`}>
      <body>
        <Link href="#main-content" className="skip-link">Skip to content</Link>
        <Navbar />
        <script type="application/ld+json">{JSON.stringify(structuredData).replace(/</g, "\\u003c")}</script>
        <PageTransition><EditorialMotion>{children}</EditorialMotion></PageTransition>
        <Footer />
      </body>
    </html>
  );
}
