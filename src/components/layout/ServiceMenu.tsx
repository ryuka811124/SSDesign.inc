"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { HoverVeil } from "@/components/ui/HoverVeil";
import { services } from "@/data/services";

/** SERVICE link plus a full-width panel. Opens on mouse hover; the chevron serves keyboard and touch. */
export function ServiceMenu({ children, pathname }: { children: ReactNode; pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) toggle.current?.focus();
      setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <li
      ref={root}
      className="flex items-stretch"
      onPointerEnter={(e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer.current);
        setOpen(true);
      }}
      // A short grace period lets the pointer cut a corner on its way into the panel.
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") timer.current = window.setTimeout(() => setOpen(false), 140);
      }}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      {children}
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="service-menu"
        aria-label="サービス一覧を開閉"
        // A mouse has already opened the menu by hovering, so its click must not close it.
        onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((v) => !v)}
        onClick={(e) => e.detail === 0 && setOpen((v) => !v)}
        className="-ml-4 mr-1 grid w-8 relative place-items-center"
      >
        <ChevronDown aria-hidden className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} strokeWidth={2} />
      </button>
      <div id="service-menu" hidden={!open} className="mega absolute inset-x-0 top-full border-t border-line-dark bg-navy">
        <ul className="site-container grid grid-cols-5 gap-5 py-8 xl:gap-8">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} aria-current={pathname === `/${s.slug}` ? "page" : undefined} className="group block">
                <span className="relative block aspect-[16/10] overflow-hidden bg-white">
                  <Image src={s.image} alt="" fill loading="eager" fetchPriority="low" sizes="18vw" className={`zoom ${s.fit === "contain" ? "object-contain p-3" : "object-cover"}`} />
                  <HoverVeil />
                </span>
                <span className="mt-3 block text-[0.9375rem] font-bold leading-snug group-aria-[current]:text-aqua">{s.ja}</span>
                <span className="font-en text-[0.6875rem] text-mist">{s.en}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
