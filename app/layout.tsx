import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "พิพัฒน์พงศ์ วรดี | Oil Terminal Operations",
  description: "ผู้เชี่ยวชาญด้านปฏิบัติการคลังน้ำมัน (Oil Terminal Operations)",
  keywords: ["Oil Terminal Operations", "ผู้เชี่ยวชาญ", "ปฏิบัติการคลังน้ำมัน"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
