import "@/styles/globals.css";
import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "YAT Mongolia | Агаарын дулааны насос — -50°C хүйтэнд тэсвэртэй",
  description:
    "YAT Mongolia агаарын дулааны насос – халаалтын зардлыг 50% хүртэл, цахилгаанын хэрэглээг 40% хүртэл бууруулна. Эрдэнэт хот.",
  keywords: "YAT Mongolia, агаарын дулааны насос, халаалт, эрчим хүч хэмнэлт, heat pump, Mongolia",
  openGraph: {
    title: "YAT Mongolia | Агаарын дулааны насос",
    description: "-50°C хүйтэнд тэсвэртэй — 40% цахилгаан хэмнэнэ",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="mn" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
