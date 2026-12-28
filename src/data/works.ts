import type { Work } from "@/types";

/** Clients, industries and production periods as published on ssdgn.info. */
export const webWorks: Work[] = [
  { client: "バイヤーズボックス様", en: "BUYERS BOX", category: "ホームページ", industry: "アメカジ買取専門店", period: "2ヶ月", image: "/images/works/web1.jpg", url: "https://buyersbox.jp/home-buying/", alt: "バイヤーズボックス様のホームページ画面" },
  { client: "パワフルトレードセンター様", en: "POWERFUL TRADE CENTER", category: "ホームページ", industry: "設備資材買取専門店", period: "3ヶ月", image: "/images/works/web2.jpg", url: "https://www.buyersbox.co.jp/", alt: "パワフルトレードセンター様のホームページ画面" },
  { client: "沙羅曼蛇羅様", en: "SARAMADARA", category: "ホームページ", industry: "レトロゲーム買取専門店", period: "4ヶ月", image: "/images/works/web3.jpg", url: "https://powerful-game.com/", alt: "沙羅曼蛇羅様のホームページ画面" },
  { client: "札幌除雪機買取センター様", en: "SAPPORO JOSETSUKI KAITORI CENTER", category: "ホームページ", industry: "除雪機買取専門店", period: "2ヶ月", image: "/images/works/web4.jpg", url: "https://josetsuki.biz/", alt: "札幌除雪機買取センター様のホームページ画面" },
  { client: "ナカムラ除雪機販売店様", en: "NAKAMURA JOSETSUKI HANBAITEN", category: "ホームページ", industry: "中古除雪機販売専門店", period: "4ヶ月", image: "/images/works/web5.jpg", url: "https://hondajosetsuki.work/", alt: "ナカムラ除雪機販売店様のホームページ画面" },
  { client: "クラベル様", en: "KULABEL", category: "ホームページ", industry: "飲食店", period: "3ヶ月", image: "/images/works/web6.jpg", url: "https://kulabel.fun/#section-2", alt: "クラベル様のホームページ画面" },
  // ssdgn.info links this one to hotelsecret.host, which is now a parked domain (checked 2026-12-28).
  { client: "ブレークアウト様", en: "BREAKOUT", category: "ホームページ", industry: "民泊運営代行会社", period: "3ヶ月", image: "/images/works/web7.jpg", alt: "ブレークアウト様のホームページ画面" },
];

export const printWorks: Work[] = [
  { client: "ビースト様", en: "BEAST", category: "チラシ", industry: "スニーカー買取専門店", period: "1ヶ月", image: "/images/works/beast-flyer.jpg", alt: "スニーカーのイラストを敷き詰めたビースト様のチラシ" },
  { client: "バイヤーズボックス様", en: "BUYERS BOX", category: "チラシ", industry: "アメカジ買取専門店", period: "1ヶ月", image: "/images/works/buyers-box-flyer.jpg", alt: "セピア調の写真を使ったバイヤーズボックス様のチラシ" },
  { client: "クラベル様", en: "KULABEL", category: "メニュー表", industry: "飲食店", period: "2ヶ月", image: "/images/interior/kulabel-5.jpg", alt: "三つ折りのクラベル様のメニュー表" },
];

export const signWorks: Work[] = [
  { client: "クラベル様", en: "KULABEL", category: "看板", industry: "飲食店", period: "1ヶ月", image: "/images/interior/kulabel-6.jpg", alt: "青地に白文字のクラベル様の看板" },
  { client: "ブレークアウト様", en: "BREAKOUT", category: "看板", industry: "民泊運営代行会社", period: "1ヶ月", image: "/images/works/break-out-sign.jpg", alt: "芝の壁に北海道の形をあしらったブレークアウト様の看板" },
  { client: "パワフルトレードセンター様", en: "POWERFUL TRADE CENTER", category: "看板", industry: "設備資材買取専門店", period: "1ヶ月", image: "/images/works/powerful-sign.jpg", alt: "建物から突き出たパワフルトレードセンター様の看板" },
];

export const systems = [
  {
    name: "SOTODASHIくん",
    lead: "ヤフオクへの出品が効率よく且つ安全にできるソフトです。",
    body: [
      "ブラウザのヤフオク機能にはなかった、便利な機能をプラス。例えば、個人アカウント・ストアアカウント共に一括出品をすることができます。",
      "過去の商品データや配送方法、よく使用するタイトルやカテゴリーを保存できるため、出品毎に選択する手間を省き、効率よく出品作業を行うことができます。",
      "他にもいろいろな機能が備わっているので、ブラウザのヤフオクツールに比べ、最大50%の時間を削減することができます。",
    ],
    features: ["一括出品", "商品データの保存", "配送方法・カテゴリーの保存"],
    image: "/images/works/system1.jpg",
  },
  {
    name: "OTEATEKUN",
    lead: "出退勤・勤務表・給与管理などが簡単に確認できるソフトです。",
    body: [
      "勤怠は従業員により毎日こまめに入力され、リアルタイムな勤怠情報が記録されます。",
      "勤務表や給与明細は、自分の携帯からいつでもどこでも簡単に確認できるため、紛失する心配や再発行を依頼する面倒も無くなります。",
      "メッセージ機能もついているため、業務連絡や画像の送信をすることもできます。",
    ],
    features: ["出退勤・勤務表", "給与明細", "メッセージ"],
    image: "/images/works/system2.jpg",
  },
];
