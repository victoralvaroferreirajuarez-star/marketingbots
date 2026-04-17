import type { Metadata } from "next";
import { Geist, Fraunces, Space_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

// Body sans — Geist stays for UI copy.
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Display serif — Fraunces is variable, expressive, supports opsz/SOFT axes.
// Used for editorial headlines, card titles and big numerals.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

// Mono — Space Mono gives tech/editorial label feel (magazine caption vibe).
const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kynto — Agencia de crecimiento",
  description:
    "Agencia editorial de marketing y automatización. Paquetes y servicios con precios agresivos para LATAM y Europa.",
};

// Inline bootstrap: reads saved currency from localStorage and applies it to
// <html data-currency> before React hydrates — prevents a visible flash.
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${fraunces.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Script id="tawk-to" strategy="lazyOnload">{`
var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
(function(){
var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
s1.async=true;
s1.src='https://embed.tawk.to/69daeeabd8a4811c366f3e44/1jlvj8jd1';
s1.charset='UTF-8';
s1.setAttribute('crossorigin','*');
s0.parentNode.insertBefore(s1,s0);
})();
        `}</Script>
      </body>
    </html>
  );
}
