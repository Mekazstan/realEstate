import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Lato } from "next/font/google";
import "./globals.css";

const lato = Lato({
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Agressov | Premium Real Estate & Hospitality",
  description:
    "Agressov Group — a union of real-estate and hospitality pioneers delivering premium properties and world-class experiences.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={lato.variable}>
      <body className="bg-[#0A0A0A]">{children}</body>
    </html>
  );
}
