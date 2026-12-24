import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", variable: "--inter", display: "swap" });
// Inter drawn for large sizes, as the app uses it for titles.
const display = localFont({ src: "./fonts/inter-display-bold.woff2", variable: "--display", weight: "700", display: "swap" });

const title = "OmaMusic: a local, lossless music player for Linux";
const description =
  "OmaMusic 3.0: free and open source, no login, no ads, no tracking. A new Rust window, bit-perfect playback, synced lyrics, playlist import and FLAC sharing.";

export const metadata: Metadata = {
  metadataBase: new URL("https://omamusic.org"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "OmaMusic", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#0d0d0e", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
