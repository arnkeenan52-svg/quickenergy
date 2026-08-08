import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import { CartProvider } from "@/components/CartContext";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://quickenergy.vercel.app"),
  title: "QUICK Energy Spray — Energy + Focus, Fast Acting, No Crash",
  description:
    "Caffeine you spray, not sip. QUICK Energy Spray delivers natural caffeine with L-theanine in minutes — zero sugar, zero calories, no crash. Cool Mint flavor.",
  openGraph: {
    title: "QUICK Energy Spray",
    description:
      "Energy + focus in your pocket. Natural caffeine, fast acting, no crash.",
    images: ["/images/banner-wide.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${archivo.variable} ${mono.variable} antialiased`}
      >
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
