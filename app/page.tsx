import Header from "./components/Header";

// 電話番号（表示用とタップ発信用）
const TEL_DISPLAY = "087-000-1234";
const TEL_LINK = "tel:0870001234";

// 診療時間表のデータ（午前・午後 × 曜日）
// ○ = 診療 / ― = 休診
const WEEK = ["月", "火", "水", "木", "金", "土", "日祝"];
const HOURS = {
  am: ["○", "○", "○", "○", "○", "○", "―"], // 午前 9:00〜12:30（土も診療）
  pm: ["○", "○", "○", "―", "○", "―", "―"], // 午後 15:00〜18:30（木・土午後、日祝は休診）
};

// 症状リンク
const SYMPTOMS = [
  { title: "発熱・風邪症状", desc: "熱・だるさ・悪寒など" },
  { title: "せき・のどの痛み", desc: "長引くせき・のどの違和感" },
  { title: "腹痛・胃腸の不調", desc: "腹痛・下痢・胃もたれ" },
  { title: "生活習慣病の相談", desc: "血圧・血糖・コレステロール" },
];

// ブログ・お知らせ（3件）
const POSTS = [
  {
    date: "2024.05.10",
    category: "お知らせ",
    title: "季節の変わり目に多い風邪の予防と対策",
    tone: "post--pink",
  },
  {
    date: "2024.04.18",
    category: "健康診断",
    title: "健康診断の結果の見方と再検査のすすめ",
    tone: "post--blue",
  },
  {
    date: "2024.03.25",
    category: "生活習慣病",
    title: "高血圧を予防するための毎日の生活習慣",
    tone: "post--green",
  },
];

// 診療内容
const SERVICES = [
  "風邪・発熱",
  "高血圧",
  "糖尿病",
  "脂質異常症",
  "胃腸炎・胃もたれ",
];

export default function Home() {
  return (
    <>
      {/* 1. ヘッダー */}
      <Header />

      <main id="top">
        {/* 2. ヒーロー */}
        <section className="hero">
          {/* 背景のやわらかい丸い装飾（画像がなくても雰囲気を出す） */}
          <span className="hero__blob hero__blob--1" aria-hidden="true" />
          <span className="hero__blob hero__blob--2" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__body">
              <p className="hero__eyebrow">高松市 / JR高松駅 徒歩5分の内科</p>
              <h1 className="hero__title">
                体調の不安を、
                <br />
                やさしく診ます
              </h1>
              <p className="hero__lead">
                どんな小さなことでも、お気軽にご相談ください。
              </p>
              <div className="hero__actions">
                <a href={TEL_LINK} className="btn btn--primary btn--lg">
                  <PhoneIcon />
                  <span>
                    お電話で予約・お問い合わせ
                    <strong className="hero__tel">{TEL_DISPLAY}</strong>
                  </span>
                </a>
                <a href="#first" className="btn btn--ghost btn--lg">
                  初めての方へ
                </a>
              </div>
            </div>
            {/* 右側のやさしいビジュアル（淡いグラデーション＋アイコン） */}
            <div className="hero__visual" aria-hidden="true">
              <div className="hero__card">
                <HeartPulseIcon />
                <p className="hero__card-text">
                  地域のかかりつけ医として
                  <br />
                  健康をサポートします
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 診療時間 */}
        <section className="section" id="hours">
          <div className="container">
            <SectionHeading kicker="Consultation Hours" title="診療時間" />
            <div className="hours">
              <table className="hours__table">
                <thead>
                  <tr>
                    <th scope="col">受付</th>
                    {WEEK.map((d) => (
                      <th key={d} scope="col" className={d === "日祝" ? "is-holiday" : ""}>
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      午前
                      <span className="hours__time">9:00〜12:30</span>
                    </th>
                    {HOURS.am.map((v, i) => (
                      <td key={i} className={v === "―" ? "is-off" : ""}>
                        {v}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">
                      午後
                      <span className="hours__time">15:00〜18:30</span>
                    </th>
                    {HOURS.pm.map((v, i) => (
                      <td key={i} className={v === "―" ? "is-off" : ""}>
                        {v}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
              <ul className="hours__notes">
                <li>土曜日は午前のみ診療しています。</li>
                <li>木曜午後・土曜午後・日曜・祝日は休診です。</li>
              </ul>
            </div>
          </div>
        </section>

        {/* 4. 電話予約ブロック */}
        <section className="callout" id="reserve">
          <div className="container callout__inner">
            <p className="callout__lead">お電話でご予約・お問い合わせください</p>
            <a href={TEL_LINK} className="callout__tel">
              <PhoneIcon />
              {TEL_DISPLAY}
            </a>
            <p className="callout__hours">受付時間 9:00〜12:30 / 15:00〜18:30</p>
            <a href={TEL_LINK} className="btn btn--primary btn--lg callout__btn">
              電話をかける
            </a>
          </div>
        </section>

        {/* 5. 症状リンク */}
        <section className="section section--soft" id="symptoms">
          <div className="container">
            <SectionHeading
              kicker="Symptoms"
              title="このような症状はありませんか？"
            />
            <div className="symptoms">
              {SYMPTOMS.map((s) => (
                <a key={s.title} href={TEL_LINK} className="symptom-card">
                  <span className="symptom-card__icon" aria-hidden="true">
                    <StethoscopeIcon />
                  </span>
                  <span className="symptom-card__title">{s.title}</span>
                  <span className="symptom-card__desc">{s.desc}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 6. 院長あいさつ */}
        <section className="section" id="doctor">
          <div className="container doctor">
            <div className="doctor__photo" aria-hidden="true">
              {/* 写真プレースホルダー（public に画像を置く想定） */}
              <UserIcon />
              <span className="doctor__photo-note">院長 写真</span>
            </div>
            <div className="doctor__body">
              <SectionHeading kicker="Greeting" title="院長あいさつ" align="left" />
              <p className="doctor__name">
                院長　山田 花子
                <span className="doctor__cert">日本内科学会 総合内科専門医</span>
              </p>
              <p className="doctor__message">
                地域の皆さまが健やかに毎日を過ごせるよう、わかりやすい説明と
                丁寧な診療を心がけています。体調の不安や気になる症状があれば、
                どうぞお気軽にご相談ください。
              </p>
              <a href="#doctor" className="link-arrow">
                詳しくはこちら
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {/* 7. 院長ブログ・お知らせ */}
        <section className="section section--soft" id="blog">
          <div className="container">
            <SectionHeading kicker="Blog & News" title="院長ブログ・お知らせ" />
            <div className="posts">
              {POSTS.map((p) => (
                <a key={p.title} href="#blog" className="post">
                  {/* サムネイル（画像がない場合の淡いプレースホルダー） */}
                  <span className={`post__thumb ${p.tone}`} aria-hidden="true">
                    <DocumentIcon />
                  </span>
                  <span className="post__body">
                    <span className="post__meta">
                      <time className="post__date">{p.date}</time>
                      <span className="post__category">{p.category}</span>
                    </span>
                    <span className="post__title">{p.title}</span>
                  </span>
                </a>
              ))}
            </div>
            <div className="section__more">
              <a href="#blog" className="btn btn--ghost">
                一覧を見る
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {/* 8. 診療内容 */}
        <section className="section" id="services">
          <div className="container">
            <SectionHeading kicker="Services" title="診療内容" />
            <ul className="services">
              {SERVICES.map((s) => (
                <li key={s} className="service-item">
                  <CheckIcon />
                  {s}
                </li>
              ))}
            </ul>
            <div className="section__more">
              <a href="#services" className="btn btn--ghost">
                診療内容を詳しく見る
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        {/* 9. アクセス */}
        <section className="section section--soft" id="access">
          <div className="container">
            <SectionHeading kicker="Access" title="アクセス" />
            <div className="access">
              <div className="access__info">
                <dl className="access__list">
                  <div className="access__row">
                    <dt>住所</dt>
                    <dd>〒760-0000 香川県高松市○○町1-2-3</dd>
                  </div>
                  <div className="access__row">
                    <dt>アクセス</dt>
                    <dd>JR高松駅 徒歩5分</dd>
                  </div>
                  <div className="access__row">
                    <dt>駐車場</dt>
                    <dd>6台</dd>
                  </div>
                  <div className="access__row">
                    <dt>ご予約</dt>
                    <dd>
                      <a href={TEL_LINK} className="access__tel">
                        {TEL_DISPLAY}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
              {/* Google Map 風の枠（iframe は仮） */}
              <div className="access__map">
                <iframe
                  title="たかまつ内科クリニックの地図（仮）"
                  src="https://www.google.com/maps?q=%E9%AB%98%E6%9D%BE%E9%A7%85&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 10. フッター */}
      <footer className="footer" id="first">
        <div className="container footer__inner">
          <p className="footer__brand">たかまつ内科クリニック</p>
          <nav className="footer__nav" aria-label="フッターメニュー">
            <a href="#top">ホーム</a>
            <a href="#services">診療案内</a>
            <a href="#access">アクセス</a>
            <a href="#privacy">プライバシーポリシー</a>
          </nav>
          <p className="footer__copy">
            © 2024 たかまつ内科クリニック All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* スマホ用：画面下に固定される電話予約バー（PCでは非表示） */}
      <a href={TEL_LINK} className="mobile-callbar">
        <PhoneIcon />
        <span className="mobile-callbar__text">
          電話でご予約
          <strong>{TEL_DISPLAY}</strong>
        </span>
      </a>
    </>
  );
}

/* ───────────── 小さな部品（見出し・アイコン） ───────────── */

// 共通の見出し
function SectionHeading({
  kicker,
  title,
  align = "center",
}: {
  kicker: string;
  title: string;
  align?: "center" | "left";
}) {
  return (
    <div className={`heading heading--${align}`}>
      <span className="heading__kicker">{kicker}</span>
      <h2 className="heading__title">{title}</h2>
    </div>
  );
}

// 以下、装飾用アイコン（絵文字は使わずSVGで統一）
function PhoneIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function StethoscopeIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.8 2.3A2 2 0 0 0 3 4.3v4.2a5 5 0 0 0 10 0V4.3a2 2 0 0 0-1.8-2" />
      <path d="M8 14v1a6 6 0 0 0 12 0v-3" />
      <circle cx="20" cy="10" r="2" />
    </svg>
  );
}

function HeartPulseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="56" height="56" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20.8 5.6a5.5 5.5 0 0 0-7.8 0L12 6.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1 7.8 7.8 7.8-7.8 1-1a5.5 5.5 0 0 0 0-7.8z" />
      <polyline points="3.5 12.5 8 12.5 10 9 12.5 15 14.5 12.5 20.5 12.5" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="8" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>
  );
}
