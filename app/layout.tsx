import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fragrance-Free Finder | Mature Skin Ingredient Checker",
  description:
    "Quickly screen beauty ingredient lists for fragrance and common irritants for sensitive and mature skin.",
  keywords: [
    "fragrance free skincare checker",
    "sensitive skin ingredient checker",
    "menopause skincare ingredients",
    "mature skin product filter"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
