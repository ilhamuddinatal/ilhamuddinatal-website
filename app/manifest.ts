import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ilhamuddin Atal — ATAL",
    short_name: "ATAL",
    description:
      "Ilhamuddin Atal, Web Developer. Learn programming in Pashto and English — 18 languages, 566 lessons. Building Ideas Into Reality.",
    id: "/ps",
    start_url: "/ps",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#07111F",
    theme_color: "#07111F",
    lang: "ps",
    dir: "rtl",
    categories: ["education", "productivity"],
    icons: [
      { src: "/app-icon/192", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/app-icon/512", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/app-icon/192", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/app-icon/512", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      {
        name: "زده‌کړه — Learn Programming",
        short_name: "زده‌کړه",
        description: "18 programming languages, 566 lessons in Pashto and English",
        url: "/ps/learn",
        icons: [{ src: "/app-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "زما په اړه — About Me",
        short_name: "زما په اړه",
        description: "About Ilhamuddin Atal",
        url: "/ps/about",
        icons: [{ src: "/app-icon/192", sizes: "192x192", type: "image/png" }],
      },
      {
        name: "اړیکه — Contact",
        short_name: "اړیکه",
        description: "Contact Ilhamuddin Atal",
        url: "/ps/contact",
        icons: [{ src: "/app-icon/192", sizes: "192x192", type: "image/png" }],
      },
    ],
  };
}
