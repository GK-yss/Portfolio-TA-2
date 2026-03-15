import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: "พิพัฒน์พงศ์ วรดี | Oil Terminal Operations",
  description: "ผู้เชี่ยวชาญด้านปฏิบัติการคลังน้ำมัน (Oil Terminal Operations)",
  keywords: ["Oil Terminal Operations", "ผู้เชี่ยวชาญ", "ปฏิบัติการคลังน้ำมัน"],
};

import LiquidCursor from "@/components/LiquidCursor";
import PipelineScrollProgress from "@/components/PipelineScrollProgress";
import OilPriceWidget from "@/components/OilPriceWidget";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" suppressHydrationWarning className={cn("font-sans", geist.variable)}>
      <body suppressHydrationWarning className="bg-[#0a0e17] overflow-x-hidden">
        <PipelineScrollProgress />
        <LiquidCursor />
        {children}
        <OilPriceWidget />
      </body>
    </html>
  );
}
