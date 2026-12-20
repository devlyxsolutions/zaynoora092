import type { Metadata } from "next";
import { Playfair_Display, Outfit, Pacifico } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";

export const dynamic = 'force-dynamic';

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-heading',
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: '--font-body',
});

const pacifico = Pacifico({
  weight: '400',
  subsets: ["latin"],
  variable: '--font-script',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'https://zaynoora.store'),
  title: "Zaynoora Olive | 100% Pure Organic & Cold-Pressed Oils",
  description: "Welcome to Zaynoora Olive — your trusted destination for first cold-pressed Extra Virgin Olive Oil, pure organic oils, raw honey, and natural wellness essentials.",
  keywords: ["zaynoora", "zaynoora olive", "extra virgin olive oil", "organic olive oil", "cold pressed oils", "organic products pakistan", "natural skincare", "organic honey"],
  openGraph: {
    title: "Zaynoora Olive | 100% Pure Organic & Cold-Pressed Oils",
    description: "Discover first cold-pressed Extra Virgin Olive Oil and curated organic wellness essentials packed in dark glass to preserve freshness.",
    url: "/",
    siteName: "Zaynoora Olive",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 600,
        alt: "Zaynoora Olive Organic Store",
      },
    ],
    locale: "en_PK",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Zaynoora Olive | Organic Cold-Pressed Oils",
    description: "Order 100% pure Extra Virgin Olive Oil & organic wellness essentials online.",
    images: ["/logo.png"],
  },
};

import FooterWrapper from "@/components/layout/FooterWrapper";
import HeaderWrapper from "@/components/layout/HeaderWrapper";
import LayoutContent from "@/components/layout/LayoutContent";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { auth } from "@/auth";

import { ThemeProvider } from "@/components/ThemeProvider";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();
  const isInternalUser = !!session?.user;

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${playfair.variable} ${pacifico.variable}`} suppressHydrationWarning>
        <ThemeProvider>
          {!isInternalUser && <AnalyticsTracker />}
          <CartProvider>
            <LayoutContent header={<HeaderWrapper />} footer={<FooterWrapper />}>
              {children}
            </LayoutContent>
          </CartProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
