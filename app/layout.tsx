import type { Metadata, Viewport } from "next";
import "./globals.css";

// サイト全体のメタデータ（SEO・OGP）
export const metadata: Metadata = {
  title: "たかまつ内科クリニック｜高松市 JR高松駅 徒歩5分の内科",
  description:
    "高松市の内科クリニック。風邪・発熱、高血圧、糖尿病、脂質異常症、胃腸の不調、生活習慣病のご相談。JR高松駅 徒歩5分。ご予約・お問い合わせはお電話（087-000-1234）で承ります。",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        {/* Google Fonts：やさしい丸ゴシック（見出し）＋ 読みやすいゴシック（本文） */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;700&family=Zen+Maru+Gothic:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
