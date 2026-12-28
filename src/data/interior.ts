import type { InteriorProject } from "@/types";
import photos from "./interior-photos.json";

const all = "全ての内装デザインと家具・インテリアコーディネート・カメラマンを担当。";

export const interiorProjects: InteriorProject[] = [
  { slug: "otaru-aioicho", name: "小樽相生町", description: ["小樽市にある民泊の内装デザインを手がけました。", all] },
  { slug: "tomahawk", name: "トマホーク", description: ["小樽市にある施設の内装デザインを手がけました。", all] },
  { slug: "jznk407", name: "JZNK407" },
  { slug: "ams-tower", name: "AMS TOWER", description: ["札幌市中央区にある民泊の内装デザインを手がけました。", all] },
  { slug: "bios1215", name: "BIOS1215" },
  { slug: "kulabel", name: "KuLaBel", description: ["札幌市中央区、すすきのに店を構えるカウンター9席の和食店。", "看板デザインと内装の撮影を手がけました。"] },
  { slug: "bios522", name: "BIOS522", description: ["札幌市中央区にある民泊の内装デザインを手がけました。", all, "リビングルームは落ち着いたカラーでまとめ、和室は華やかなクロスを取り入れた和モダンデザインに。"] },
  { slug: "frontier-yamahana", name: "フロンティア山鼻" },
  { slug: "powerful-trade-center", name: "パワフルトレードセンター", description: ["札幌市東区にあるリサイクルショップの看板デザインと、内装の撮影を手がけました。", "リサイクルショップとは思えないオシャレな外観へ大変身。"] },
  { slug: "anserije", name: "アンセリジェ", description: ["札幌市中央区にある賃貸物件の内装デザインと、内装の撮影を手がけました。"] },
  { slug: "the-landscape", name: "THE LANDSCAPE" },
  { slug: "jznk501", name: "JZNK501", description: ["札幌市南区にある民泊の内装デザインを手がけました。", all, "大自然を感じられる空間、そして非日常を味わえる空間。"] },
];

/** Width and height of every photo published for a project on ssdgn.info; photo n is `<slug>-<n>.jpg`. */
export const interiorPhotos = (slug: string) => (photos as unknown as Record<string, [number, number][]>)[slug];

export const interiorImage = (slug: string, n = 1) => `/images/interior/${slug}-${n}.jpg`;
