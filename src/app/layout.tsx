import type { Metadata, Viewport } from "next";
import { Manrope, Playfair_Display } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import TopBar from "@/components/TopBar";
import Footer from "@/components/Footer";
import SiteVisitTab from "@/components/SiteVisitTab";
import IntroCurtain from "@/components/IntroCurtain";
import ScrollProgress from "@/components/ScrollProgress";
import { site } from "@/data/site";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} – ${site.motto}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} – ${site.motto}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    type: "website",
    images: ["/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1a3a",
};

// Runs before paint: skip the intro curtain if it already played this session.
const introScript = `try{if(sessionStorage.getItem('agastya-intro')){document.documentElement.dataset.intro='seen'}else{sessionStorage.setItem('agastya-intro','1')}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="flex min-h-full flex-col">
        <Script id="intro-once" strategy="beforeInteractive">
          {introScript}
        </Script>
        <IntroCurtain />
        <ScrollProgress />
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <SiteVisitTab />
      </body>
    </html>
  );
}
