"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { mainNav, myPageUrl } from "@/data/navigation";
import { services } from "@/data/services";

/** Native modal dialog: the browser supplies the focus trap, Escape and inert background. */
export function MobileMenu({ pathname }: { pathname: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  useEffect(() => close(), [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);

  return (
    <div className="flex lg:hidden">
      <button
        type="button"
        aria-label="メニューを開く"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
        className="-mr-2.5 grid size-12 place-content-center gap-[7px] self-center"
      >
        <span aria-hidden className="h-0.5 w-7 -skew-x-[17deg] bg-white" />
        <span aria-hidden className="ml-2 h-0.5 w-5 -skew-x-[17deg] bg-aqua" />
      </button>

      <dialog
        ref={dialog}
        aria-label="メニュー"
        className="menu on-dark m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-navy text-white"
      >
        <div className="site-container flex h-16 items-center justify-between">
          <Logo onClick={close} />
          <button
            type="button"
            aria-label="メニューを閉じる"
            onClick={close}
            className="-mr-2.5 grid size-12 place-items-center"
          >
            <X aria-hidden className="size-7" strokeWidth={1.75} />
          </button>
        </div>
        <nav aria-label="モバイルナビゲーション" className="site-container pb-12 pt-4">
          <ul className="border-t border-line-dark">
            {mainNav.map((item) => (
              <li key={item.href} className="border-b border-line-dark">
                <Link
                  href={item.href}
                  onClick={close}
                  aria-current={pathname === item.href ? "page" : undefined}
                  className="group flex min-h-16 items-center justify-between aria-[current]:text-aqua"
                >
                  <span className="font-en text-2xl font-bold">{item.label}</span>
                  <span className="text-[0.8125rem] text-mist">{item.ja}</span>
                </Link>
                {item.hasServices && (
                  <ul className="grid gap-x-6 pb-4 min-[375px]:grid-cols-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}`}
                          onClick={close}
                          className="flex min-h-11 items-center text-[0.9375rem]"
                        >
                          {s.ja}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-8" onClick={close}>
            <Button href="/contact" variant="bright" className="w-full">お問い合わせ</Button>
          </div>
          <a
            href={myPageUrl}
            className="mt-4 inline-flex min-h-11 items-center gap-1 font-en text-sm font-medium text-mist"
          >
            MY PAGE
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.75} />
          </a>
        </nav>
      </dialog>
    </div>
  );
}
