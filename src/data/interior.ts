import type { InteriorProject } from "@/types";

const all = "全ての内装デザインと家具・インテリアコーディネート・カメラマンを担当。";
const large = { images: 6, width: 1024, height: 683 };

export const interiorProjects: InteriorProject[] = [
  { slug: "otaru-aioicho", name: "小樽相生町", description: ["小樽市にある民泊の内装デザインを手がけました。", all], ...large },
  { slug: "tomahawk", name: "トマホーク", description: ["小樽市にある施設の内装デザインを手がけました。", all], ...large },
  { slug: "jznk407", name: "JZNK407", ...large },
  { slug: "ams-tower", name: "AMS TOWER", description: ["札幌市中央区にある民泊の内装デザインを手がけました。", all], ...large },
  { slug: "bios1215", name: "BIOS1215", images: 6, width: 567, height: 374 },
  { slug: "kulabel", name: "KuLaBel", description: ["札幌市中央区、すすきのに店を構えるカウンター9席の和食店。", "看板デザインと内装の撮影を手がけました。"], ...large },
  { slug: "bios522", name: "BIOS522", description: ["札幌市中央区にある民泊の内装デザインを手がけました。", all, "リビングルームは落ち着いたカラーでまとめ、和室は華やかなクロスを取り入れた和モダンデザインに。"], ...large },
  { slug: "frontier-yamahana", name: "フロンティア山鼻", images: 6, width: 405, height: 270 },
  { slug: "powerful-trade-center", name: "パワフルトレードセンター", description: ["札幌市東区にあるリサイクルショップの看板デザインと、内装の撮影を手がけました。", "リサイクルショップとは思えないオシャレな外観へ大変身。"], images: 6, width: 500, height: 333 },
  { slug: "anserije", name: "アンセリジェ", description: ["札幌市中央区にある賃貸物件の内装デザインと、内装の撮影を手がけました。"], images: 7, width: 1024, height: 683 },
  { slug: "the-landscape", name: "THE LANDSCAPE", ...large },
  { slug: "jznk501", name: "JZNK501", description: ["札幌市南区にある民泊の内装デザインを手がけました。", all, "大自然を感じられる空間、そして非日常を味わえる空間。"], images: 6, width: 360, height: 240 },
];

export const interiorImage = (slug: string, n = 1) => `/images/interior/${slug}-${n}.jpg`;
