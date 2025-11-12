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
  title: "Creative Journey Animation | ShortBuzz BD",
  description:
    "Aarav के साथ ShortBuzz BD पर जुड़ें और हर दिन नई animation story का हिस्सा बनें। Follow करें, comments और stitch करें, और अपनी creativity को स्क्रीन तक पहुँचाएँ।",
  openGraph: {
    title: "Creative Journey Animation — ShortBuzz BD",
    description:
      "क्या आप भी छोटी-छोटी animation stories बनाना चाहते हैं? Aarav के साथ daily creative यात्रा में शामिल हों।",
    url: "https://agentic-bea581d6.vercel.app",
    siteName: "ShortBuzz BD · Creative Journey Animation",
    locale: "hi_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Journey Animation — ShortBuzz BD",
    description:
      "Aarav हर दिन आपके कमेंट्स से नई animation story बनाता है। Follow करें, comment करें, stitch करें!",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
