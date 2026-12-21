import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const inter = localFont({ src: "./fonts/inter.woff2", variable: "--inter", display: "swap" });

const title = "OmaMusic: a local, lossless music player for Linux";
const description =
  "Free and open source. No login, no ads, no tracking. Bit-perfect playback, synced lyrics, YouTube and Spotify import and FLAC sharing, built in Rust.";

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
    <html lang="en" className={inter.variable}>
      <body>{children}</body>
    </html>
  );
}
