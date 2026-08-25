import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const display = Anton({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TurfHQ — Noida's Premium Box Cricket Turf",
  description:
    "Floodlights on, nets up, ball in hand. TurfHQ is Noida's premium box cricket turf — 6 AM to 11 PM, every single day. Book your slot on WhatsApp.",
  openGraph: {
    title: "TurfHQ — Noida's Premium Box Cricket Turf",
    description:
      "Six players. One cage. Floodlights on. Book your slot at Noida's premium box cricket turf.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#04070f",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
