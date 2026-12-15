import { Manrope, Noto_Sans_Arabic } from "next/font/google";

export const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
export const notoArabic = Noto_Sans_Arabic({
  subsets: ["arabic"], variable: "--font-noto-arabic", display: "swap",
});
