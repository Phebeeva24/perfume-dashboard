import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PERFUME | Global Enterprise Dashboard",
  description: "Premium global management dashboard for luxury fragrance business.",
};

import { ModeSwitch } from "@/components/ModeSwitch";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased bg-background text-foreground h-full min-h-screen`}>
        {children}
        <ModeSwitch />
      </body>
    </html>
  );
}
