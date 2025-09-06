import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "../contexts/AppContext";

export const metadata: Metadata = {
  title: "News Crawler - Professional News Search Engine",
  description:
    "Search and discover news from reliable Persian and international sources with advanced technology",
  keywords:
    "news, search, crawler, persian, english, international, technology",
  authors: [{ name: "News Crawler Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "News Crawler - Professional News Search Engine",
    description:
      "Search and discover news from reliable Persian and international sources",
    type: "website",
    locale: "fa_IR",
    alternateLocale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "News Crawler - Professional News Search Engine",
    description: "Search and discover news from reliable sources",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
