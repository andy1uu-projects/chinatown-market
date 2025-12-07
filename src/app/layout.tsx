import React from "react";

import type { Metadata } from "next";

import { Rubik } from "next/font/google";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { ThemeProvider } from "next-themes";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

import "./globals.css";
import { storeInfo } from "@/types/StoreInfo";

const rubik = Rubik({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(storeInfo.url),
  title: storeInfo.title,
  description: storeInfo.description,
  keywords: storeInfo.keywords,
  authors: [
    { name: storeInfo.title, url: storeInfo.url },
    { name: "Andy Luu", url: "https://andyluu.vercel.app/" },
  ],
  openGraph: {
    title: storeInfo.title,
    description: storeInfo.description,
    url: storeInfo.url,
    siteName: storeInfo.title,
    images: [
      {
        url: storeInfo.image,
        width: 4530,
        height: 4530,
        alt: `${storeInfo.title} Storefront`,
      },
    ],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: storeInfo.title,
    description: storeInfo.description,
    images: storeInfo.gallery,
  },

  alternates: {
    canonical: storeInfo.url,
  },

  icons: {
    icon: "/favicon.ico",
  },

  applicationName: "Chinatown Market",
  other: {
    "google-site-verification": "UPQlVeObStI_CrxaF31bnUky0jG7liuPRNptih6nAiU",
  },
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="en" className="light" style={{ colorScheme: "light" }}>
    <body className={rubik.className}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <main className="bg-light dark:bg-dark text-dark dark:text-light flex min-h-screen w-full overflow-x-hidden overflow-y-auto">
          <div className="flex w-full flex-col">
            <Header />
            {children}
            <Footer />
          </div>
        </main>
      </ThemeProvider>
      <Analytics />
      <SpeedInsights />
    </body>
  </html>
);

export default RootLayout;
