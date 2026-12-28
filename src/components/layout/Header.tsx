"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { ServiceMenu } from "./ServiceMenu";
import { mainNav, myPageUrl } from "@/data/navigation";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300 ${
        scrolled ? "border-line bg-paper" : "border-transparent"
      }`}
    >
      <div
        className={`site-container flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-16" : "h-16 lg:h-22"
        }`}
      >
        <Logo />

        <div className="hidden items-center gap-8 lg:flex xl:gap-10">
          <nav aria-label="メインナビゲーション">
            <ul className="flex items-center gap-7 xl:gap-9">
              {mainNav.map((item) =>
                item.hasServices ? (
                  <ServiceMenu key={item.href} item={item} pathname={pathname} />
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className="nav-link"
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <a
            href={myPageUrl}
            className="inline-flex min-h-11 items-center gap-1 font-en text-xs font-medium text-text-sub hover:text-ink"
          >
            MY PAGE
            <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.75} />
          </a>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center bg-ink px-6 font-en text-[0.8125rem] font-bold tracking-[0.04em] text-white transition-colors hover:bg-[#2b2f36]"
          >
            CONTACT
          </Link>
        </div>

        <MobileMenu pathname={pathname} />
      </div>
    </header>
  );
}
