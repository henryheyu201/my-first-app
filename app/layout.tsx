import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "习惯打卡 | my-first-app",
  description: "Vibe coding 第一个练习项目",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
