import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  weight: ['300', '400', '500', '600', '700'],
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "LUMA | Culinary Artistry & Gastronomy",
  description: "Experience the pinnacle of culinary refinement. A startup-level food ordering experience with cinematic interactions.",
  keywords: ["luxury food", "fine dining", "luma", "gastronomy", "food delivery premium"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${cormorant.variable} scroll-smooth antialiased`}>
      <body className="bg-background text-foreground selection:bg-brand-red selection:text-white">
        {children}
      </body>
    </html>
  );
}
