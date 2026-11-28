import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OrbitVPN — Fast, Private, Secure Internet",
  description: "Protect your digital life with OrbitVPN. Military-grade encryption, global server network, and zero activity tracking. Fast, private, and secure internet for everyone.",
  keywords: ["VPN", "privacy", "security", "encryption", "OrbitVPN"],
  authors: [{ name: "OrbitVPN" }],
  creator: "OrbitVPN",
  publisher: "OrbitVPN",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://orbitvpn.com",
    title: "OrbitVPN — Fast, Private, Secure Internet",
    description: "Protect your digital life with OrbitVPN. Military-grade encryption, global server network, and zero activity tracking.",
    siteName: "OrbitVPN",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrbitVPN — Fast, Private, Secure Internet",
    description: "Protect your digital life with OrbitVPN. Military-grade encryption, global server network, and zero activity tracking.",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-navy-950 text-navy-50">
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}