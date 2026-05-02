import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rafikalkhayyatstore.com"),
  title: "Rafik Al-khayyat Store | Comfort essentials since 1990",
  description:
    "Rafik Al-khayyat Store, also searched as Rafik Al Khayyat Store, Rafik Khayyat Store, and Rafik Store, is a local Lebanese clothing and home essentials shop.",
  keywords: [
    "Rafik Al-khayyat Store",
    "Rafik Al Khayyat Store",
    "Rafik Alkhayyat Store",
    "Rafik Al-khayyat",
    "Rafik Al Khayyat",
    "Rafik Alkhayyat",
    "Rafik Khayyat Store",
    "Rafik Khayyat",
    "Rafik Store",
    "Khayyat Store",
    "Khayyat Store Lebanon",
    "Lebanon clothing store",
    "underwear pajamas socks bedsheets Lebanon",
  ],
  alternates: {
    canonical: "/",
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon-48x48.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Rafik Al-khayyat Store",
    description:
      "Rafik Al-khayyat Store is a local Lebanese shop for underwear, pajamas, socks, tracksuits, pillows, bedsheets, and everyday family essentials.",
    type: "website",
    url: "/",
    siteName: "Rafik Al-khayyat Store",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Rafik Al-khayyat Store logo and clothing essentials brand banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafik Al-khayyat Store",
    description:
      "Local Lebanese clothing and home essentials shop for underwear, pajamas, socks, pillows, bedsheets, and everyday family basics.",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
