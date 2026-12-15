import type { Metadata } from "next";
import "../globals.css";
import { manrope, notoArabic } from "@/lib/fonts";

export const metadata: Metadata = {
  title: "Admin — Ilhamuddin Atal",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${manrope.variable} ${notoArabic.variable}`}>
      <body className="min-h-screen bg-navy-950 antialiased">{children}</body>
    </html>
  );
}
