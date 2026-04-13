import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ERP 需求配置問卷 - 智能對話式問答",
  description: "透過對話式介面快速完成 ERP 需求分析，智能跳題，5-8 分鐘完成",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body>{children}</body>
    </html>
  );
}
