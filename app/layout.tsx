import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: siteUrl,
  openGraph: {type:"website", siteName:"ULEMAJA", locale:"id_ID", title:"ULEMAJA — Setiap Momen, Ada Cerita.", images:["/images/templates/the-eternal/preview-desktop.jpg"]},
  title: {
    default: "ULEMAJA — Undangan Digital Premium",
    template: "%s | ULEMAJA",
  },
  description: "Buat undangan digital elegan dan personal bersama ULEMAJA. Setiap Momen, Ada Cerita.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
