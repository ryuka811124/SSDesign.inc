import type { NewsEntry } from "@/types";

const all = "全ての内装デザインと家具・インテリアコーディネート・カメラマンを担当";
const img = (...names: string[]) => names.map((n) => `/images/interior/${n}.jpg`);

/** Announcements carried over from ssdgn.info, newest first. Add new entries at the top. */
export const news: NewsEntry[] = [
  { slug: "otaru-aioicho", date: "2022-07-16", category: "内装デザイン", title: "小樽相生町", body: ["小樽市にある民泊の内装デザインを手がけました。", all], images: img("otaru-aioicho-1", "otaru-aioicho-2", "otaru-aioicho-16", "otaru-aioicho-13", "otaru-aioicho-34", "otaru-aioicho-82") },
  { slug: "tomahawk", date: "2022-07-05", category: "内装デザイン", title: "トマホーク", body: ["小樽市にある施設の内装デザインを手がけました。", all], images: img("tomahawk-1", "tomahawk-8", "tomahawk-13", "tomahawk-17", "tomahawk-21", "tomahawk-35") },
  { slug: "ams-tower", date: "2022-06-11", category: "内装デザイン", title: "AMS TOWER", body: ["札幌市中央区にある民泊の内装デザインを手がけました。", all], images: img("ams-tower-19", "ams-tower-4", "ams-tower-21", "ams-tower-8", "ams-tower-9", "ams-tower-32") },
  { slug: "anserije-3", date: "2022-06-04", category: "内装デザイン", title: "アンセリジェ③", body: ["札幌市中央区にある賃貸物件の内装デザインを手がけました。", "また、内装の撮影もさせていただきました。", "木目調にブラックのクロスを使用することでシックな印象に。", "緑のアクセントクロスがあることで落ち着いた空間になります。"], images: img("anserije-12", "anserije-4", "anserije-13", "anserije-14") },
  { slug: "anserije-2", date: "2022-05-30", category: "内装デザイン", title: "アンセリジェ②", body: ["札幌市中央区にある賃貸物件の内装デザインを手がけました。", "また、内装の撮影もさせていただきました。", "ベースはダークブラウン系でまとめ、落ち着いた赤紫のアクセントクロスを使用することで和モダンな印象に。"], images: img("anserije-10", "anserije-3", "anserije-11") },
  { slug: "anserije-1", date: "2022-05-20", category: "内装デザイン", title: "アンセリジェ①", body: ["札幌市中央区にある賃貸物件の内装デザインを手がけました。", "また、内装の撮影もさせていただきました。", "備え付けの家具やキッチンの色味と馴染むよう茶系ベースでまとめました。", "アクセントクロスに赤を使用することで、クラシカルでリッチな印象に。"], images: img("anserije-20", "anserije-7", "anserije-21", "anserije-22") },
  { slug: "powerful-trade-center", date: "2022-04-25", category: "看板デザイン", title: "パワフルトレードセンター様", body: ["札幌市東区にあるリサイクルショップの看板デザインを手がけました。", "また、内装の撮影もさせていただきました。", "リサイクルショップとは思えないオシャレな外観へ大変身"], images: img("powerful-trade-center-1", "powerful-trade-center-5", "powerful-trade-center-4", "powerful-trade-center-3", "powerful-trade-center-2", "powerful-trade-center-6") },
  { slug: "jznk501", date: "2022-04-06", category: "内装デザイン", title: "JZNK 501号室", body: ["札幌市南区にある民泊の内装デザインを手がけました。", all, "大自然を感じられる空間、そして非日常を味わえる空間"], images: img("jznk501-8", "jznk501-1", "jznk501-7", "jznk501-4") },
  { slug: "bios522", date: "2022-03-13", category: "内装デザイン", title: "BIOS 522号室", body: ["札幌市中央区にある民泊の内装デザインを手がけました。", all, "リビングルームは落ち着いたカラーでまとめ、和室は華やかなクロスを取り入れた和モダンデザインに。"], images: img("bios522-news-1", "bios522-1", "bios522-12", "bios522-6", "bios522-news-2") },
  { slug: "kulabel", date: "2022-03-01", category: "看板デザイン", title: "KuLaBel様", body: ["札幌市中央区にある飲食店の看板デザインを手がけました。", "また、内装の撮影もさせていただきました。", "すすきのに店を構えるカウンター9席の和食店"], images: img("kulabel-6") },
];

export const formatDate = (iso: string) => iso.replaceAll("-", ".");
