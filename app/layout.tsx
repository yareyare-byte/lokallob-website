import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "../components/Footer";
import { description, site } from "../lib/site";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-sans",
});

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "LokalLob — Bald verfügbar",
    template: "%s · LokalLob",
  },
  description,
  applicationName: site.name,
  authors: [{ name: site.operator }],
  creator: site.name,
  manifest: "/site.webmanifest",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  referrer: "origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: site.url,
    siteName: site.name,
    title: "LokalLob — Bald verfügbar",
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "LokalLob — Bald verfügbar",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LokalLob — Bald verfügbar",
    description,
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="de" className={sans.variable}>
      <body>
        <a className="skip" href="#inhalt">
          Zum Inhalt springen
        </a>
        <main id="inhalt">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
