"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { services } from "@/data/services";
import type { NavItem } from "@/types";

/** SERVICE link plus a disclosure. Opens on mouse hover; the chevron serves keyboard and touch. */
export function ServiceMenu({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLLIElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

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
      className="relative flex items-center"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !root.current?.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-current={pathname === item.href ? "page" : undefined}
        className="nav-link"
      >
        {item.label}
      </Link>
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="service-menu"
        aria-label="サービス一覧を開閉"
        // A mouse has already opened the menu by hovering, so its click must not close it.
        onPointerUp={(e) => e.pointerType !== "mouse" && setOpen((v) => !v)}
        onClick={(e) => e.detail === 0 && setOpen((v) => !v)}
        className="-mr-3 grid h-11 w-8 place-items-center"
      >
        <ChevronDown
          aria-hidden
          className={`size-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          strokeWidth={2}
        />
      </button>
      <div id="service-menu" hidden={!open} className="absolute -left-6 top-full w-76 pt-2">
        <ul className="border-t-2 border-ink bg-white py-3">
          {services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/${s.slug}`}
                aria-current={pathname === `/${s.slug}` ? "page" : undefined}
                className="flex min-h-12 items-center justify-between gap-4 px-6 text-sm font-medium hover:bg-pale aria-[current]:bg-pale"
              >
                {s.ja}
                <span aria-hidden className="font-en text-[0.6875rem] text-text-sub">{s.en}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
