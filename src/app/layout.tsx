import type { Metadata } from "next";
import { Noto_Sans_JP, Inter } from "next/font/google";
import "./globals.css";

const notoLinesJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "RE:FRAME | CIM作成代行・3D CAD BPOサービス",
  description: "国土交通省の公共工事での現場代理人経験を持つプロフェッショナルが、TREND-COREを駆使し、高品質なCIMモデリングを提供します。",
  keywords: ["BIM", "CIM", "3D CAD", "建設業", "BPO", "TREND-CORE", "EX-TREND武蔵"],
  icons: {
    icon: "/favicon.ico?v=9999",
    shortcut: "/favicon.ico?v=9999",
    apple: "/app-icon.png?v=9999",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoLinesJP.variable} ${inter.variable}`}>
      <body className="font-noto-sans">
        {children}
      </body>
    </html>
  );
}
