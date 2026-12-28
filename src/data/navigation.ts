import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "HOME", ja: "ホーム", href: "/" },
  { label: "SERVICE", ja: "サービス", href: "/service", hasServices: true },
  { label: "COMPANY", ja: "会社概要", href: "/company" },
  { label: "NEWS", ja: "お知らせ", href: "/news" },
  { label: "INTERIOR", ja: "内装デザイン", href: "/interior" },
];

/** The login that clients use today. This project has no login of its own (see /login). */
export const currentLoginUrl = "https://ssdgn.info/login";
