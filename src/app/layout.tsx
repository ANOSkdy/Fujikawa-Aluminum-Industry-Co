import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "株式会社藤川アルミ工業 | 北海道札幌市のアルミサッシ加工・建具工事",
  description:
    "株式会社藤川アルミ工業は、北海道札幌市白石区を拠点にアルミサッシ加工・取付および建具工事を行う会社の公式サイトです。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className="min-h-screen bg-[var(--color-bg)] text-slate-900">
        <Header />
        {/* 全幅にするため max-w / px を外す */}
        <main className="mt-4">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
