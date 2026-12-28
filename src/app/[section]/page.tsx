import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

/**
 * Holding pages so every navigation link resolves while the site is being built.
 * Each entry is removed when its real route is added (Stages 5 and 6).
 */
const pending: Record<string, { en: string; ja: string }> = {
  service: { en: "SERVICE", ja: "サービス" },
  web: { en: "WEB DESIGN", ja: "WEBデザイン" },
  tirasi: { en: "FLYER / STICKER", ja: "チラシ・ステッカー" },
  kanban: { en: "SIGNBOARD", ja: "看板" },
  system: { en: "SYSTEM DEVELOPMENT", ja: "システム構築" },
  interior: { en: "INTERIOR DESIGN", ja: "内装デザイン" },
  company: { en: "COMPANY", ja: "会社概要" },
  news: { en: "NEWS", ja: "お知らせ" },
  contact: { en: "CONTACT", ja: "お問い合わせ" },
  privacy: { en: "PRIVACY POLICY", ja: "プライバシーポリシー" },
};

type Props = { params: Promise<{ section: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(pending).map((section) => ({ section }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: pending[(await params).section].ja, robots: { index: false } };
}

export default async function PendingPage({ params }: Props) {
  const page = pending[(await params).section];
  return (
    <section className="site-container flex min-h-[80svh] flex-col items-start justify-center gap-6 pt-24">
      <p className="font-en text-sm font-semibold tracking-[0.12em]">{page.en}</p>
      <h1 className="text-heading font-bold leading-snug">{page.ja}</h1>
      <p className="text-text-sub">このページは現在制作中です。</p>
      <Button href="/" variant="outline">ホームへ戻る</Button>
    </section>
  );
}
