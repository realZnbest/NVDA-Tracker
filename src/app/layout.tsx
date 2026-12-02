import type { Metadata } from "next";
import { IBM_Plex_Sans_Thai, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { AppChrome } from "@/components/app-chrome";
import { AlertsProvider } from "@/components/alerts-provider";

const plexThai = IBM_Plex_Sans_Thai({
  variable: "--font-plex-thai",
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.APP_BASE_URL ?? "https://nvda-tracker.vercel.app"),
  title: "Stock Tracker",
  description: "ค้นหาและติดตามกราฟหุ้นทุกตัว",
  openGraph: {
    title: "Stock Tracker",
    description: "ค้นหาและติดตามกราฟหุ้นทุกตัว",
    siteName: "Stock Tracker",
    images: [
      {
        url: "/og-image.png",
        width: 2639,
        height: 1665,
        alt: "Stock Tracker — ค้นหาและติดตามกราฟหุ้นทุกตัว",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Stock Tracker",
    description: "ค้นหาและติดตามกราฟหุ้นทุกตัว",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      className={`${plexThai.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AlertsProvider>
          <AppChrome>{children}</AppChrome>
        </AlertsProvider>
      </body>
    </html>
  );
}
