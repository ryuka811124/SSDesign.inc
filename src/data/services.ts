import type { Service } from "@/types";

/** Japanese names follow the wording already used on ssdgn.info. */
export const services: Service[] = [
  { number: "01", slug: "web", en: "WEB DESIGN", ja: "WEBデザイン", image: "/images/works/web1.jpg", imageAlt: "バイヤーズボックス様のホームページ", fit: "contain" },
  { number: "02", slug: "tirasi", en: "FLYER / STICKER", ja: "チラシ・ステッカー", image: "/images/interior/kulabel-5.jpg", imageAlt: "クラベル様のメニュー表", fit: "cover" },
  { number: "03", slug: "kanban", en: "SIGNBOARD", ja: "看板", image: "/images/interior/kulabel-6.jpg", imageAlt: "クラベル様の青い看板", fit: "cover" },
  { number: "04", slug: "system", en: "SYSTEM DEVELOPMENT", ja: "システム構築", image: "/images/works/system1.jpg", imageAlt: "SOTODASHIくんの操作画面", fit: "contain" },
  { number: "05", slug: "interior", en: "INTERIOR DESIGN", ja: "内装デザイン", image: "/images/interior/the-landscape-3.jpg", imageAlt: "THE LANDSCAPEのダイニング", fit: "cover" },
];
