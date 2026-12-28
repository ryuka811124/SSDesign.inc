"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, UserRound } from "lucide-react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ServiceMenu } from "./ServiceMenu";
import { mainNav } from "@/data/navigation";
import type { NavItem } from "@/types";

/** Clear over the landing page's first view, solid navy everywhere else and after scrolling. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const current = mainNav.find((n) => (n.href === "/" ? pathname === "/" : pathname.startsWith(n.href)))?.href;
  const marked = hovered ?? current;
  const clear = pathname === "/" && !scrolled && hovered !== "/service";

  const link = (item: NavItem) => (
    <Link
      href={item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(item.href)}
      className="relative flex h-full flex-col justify-center px-3 leading-none xl:px-5"
    >
      {marked === item.href && (
        <motion.span
          aria-hidden
          layoutId="nav-mark"
          className="absolute inset-y-0 inset-x-1 border-b-[3px] border-aqua bg-white/10"
          style={{ skewX: -17 }}
          transition={{ type: "spring", stiffness: 320, damping: 34 }}
        />
      )}
      <span className="relative font-en text-[0.8125rem] font-bold tracking-[0.06em]">{item.label}</span>
      <span className="relative mt-1.5 text-[0.6875rem] text-mist">{item.ja}</span>
    </Link>
  );

  return (
    <header
      className={`on-dark sticky top-0 z-40 border-b text-white transition-colors duration-500 ${clear ? "border-white/15 bg-navy/0" : "border-line-dark bg-navy"}`}
    >
      <div className="flex h-16 items-stretch justify-between pl-gutter max-lg:pr-gutter lg:h-20 min-[1600px]:pl-[calc((100vw-100rem)/2+var(--spacing-gutter))]">
        <div className="flex items-center"><Logo /></div>

        <div className="hidden items-stretch lg:flex">
          <MotionConfig reducedMotion="user">
            <nav aria-label="メインナビゲーション" onPointerLeave={() => setHovered(null)}>
              <ul className="flex h-full items-stretch">
                {mainNav.map((item) =>
                  item.hasServices ? (
                    <ServiceMenu key={item.href} pathname={pathname}>{link(item)}</ServiceMenu>
                  ) : (
                    <li key={item.href}>{link(item)}</li>
                  ),
                )}
              </ul>
            </nav>
          </MotionConfig>
          <Link
            href="/login"
            aria-current={pathname === "/login" ? "page" : undefined}
            className="mr-1 flex items-center gap-1.5 whitespace-nowrap px-2 font-en text-xs font-medium text-mist transition-colors hover:text-white aria-[current]:text-aqua xl:ml-4 xl:mr-6"
          >
            <UserRound aria-hidden className="size-4" strokeWidth={1.75} />
            MY PAGE
          </Link>
          <Link href="/contact" aria-current={pathname === "/contact" ? "page" : undefined} className="head-cta">
            <span aria-hidden className="head-cta-plate" />
            <span className="relative leading-none">
              <span className="block font-en text-[0.8125rem] font-bold tracking-[0.06em]">CONTACT</span>
              <span className="mt-1.5 block text-[0.6875rem]">お問い合わせ</span>
            </span>
            <span aria-hidden className="btn-arrow btn-arrow-plain">
              <ArrowRight strokeWidth={1.75} />
              <ArrowRight strokeWidth={1.75} />
            </span>
          </Link>
        </div>

        <MobileMenu pathname={pathname} />
      </div>
    </header>
  );
}
