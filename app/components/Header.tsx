"use client";

// ヘッダー
// - PC：ナビゲーション ＋ 右上に電話予約ボタン
// - スマホ：ロゴ ＋ ハンバーガーメニュー（開閉のみの簡易版）
import { useState } from "react";

// ナビの項目（1か所で管理）
const NAV_ITEMS = [
  { label: "初めての方へ", href: "#first" },
  { label: "診療案内", href: "#services" },
  { label: "症状から探す", href: "#symptoms" },
  { label: "院長紹介", href: "#doctor" },
  { label: "ブログ", href: "#blog" },
  { label: "アクセス", href: "#access" },
];

// 電話番号（表示用とタップ発信用）
const TEL_DISPLAY = "087-000-1234";
const TEL_LINK = "tel:0870001234";

export default function Header() {
  // スマホメニューの開閉状態
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        {/* ロゴ ＋ クリニック名 ＋ エリア */}
        <a className="header__brand" href="#top" aria-label="たかまつ内科クリニック トップへ">
          <span className="header__logo" aria-hidden="true">
            {/* 十字（医療）を丸くやさしくデザインしたロゴ */}
            <svg viewBox="0 0 40 40" width="40" height="40" role="img">
              <circle cx="20" cy="20" r="20" fill="var(--pink-soft)" />
              <path
                d="M20 10.5c-.9 0-1.6.7-1.6 1.6v6.3h-6.3c-.9 0-1.6.7-1.6 1.6s.7 1.6 1.6 1.6h6.3v6.3c0 .9.7 1.6 1.6 1.6s1.6-.7 1.6-1.6v-6.3h6.3c.9 0 1.6-.7 1.6-1.6s-.7-1.6-1.6-1.6h-6.3v-6.3c0-.9-.7-1.6-1.6-1.6z"
                fill="var(--pink-deep)"
              />
            </svg>
          </span>
          <span className="header__name">
            <span className="header__title">たかまつ内科クリニック</span>
            <span className="header__area">高松市 / JR高松駅 徒歩5分</span>
          </span>
        </a>

        {/* PCナビ */}
        <nav className="header__nav" aria-label="メインメニュー">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="header__nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        {/* PC：電話予約ボタン */}
        <a href={TEL_LINK} className="header__tel btn btn--primary">
          <PhoneIcon />
          <span className="header__tel-text">
            <span className="header__tel-label">お電話でご予約</span>
            <span className="header__tel-number">{TEL_DISPLAY}</span>
          </span>
        </a>

        {/* スマホ：ハンバーガーボタン */}
        <button
          type="button"
          className="header__hamburger"
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={`header__bars ${menuOpen ? "is-open" : ""}`} aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
        </button>
      </div>

      {/* スマホ：開いたときだけ表示するメニュー */}
      {menuOpen && (
        <nav className="header__drawer" aria-label="モバイルメニュー">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="header__drawer-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={TEL_LINK}
            className="btn btn--primary header__drawer-tel"
            onClick={() => setMenuOpen(false)}
          >
            <PhoneIcon />
            電話でご予約 {TEL_DISPLAY}
          </a>
        </nav>
      )}
    </header>
  );
}

// 電話アイコン（絵文字は使わずSVGで統一）
function PhoneIcon() {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
