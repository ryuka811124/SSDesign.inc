"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { ActionButton } from "@/components/ui/Button";
import { type Inquiry, type InquiryInput, inquiryCategories, inquirySchema } from "@/lib/validation";

type Step = "input" | "confirm" | "done";

const labels: [keyof InquiryInput, string][] = [
  ["company", "会社名"],
  ["name", "担当者名"],
  ["postal", "郵便番号"],
  ["address", "ご住所"],
  ["email", "メールアドレス"],
  ["tel", "電話番号"],
  ["category", "ご相談の種類"],
  ["message", "ご依頼内容"],
];

const failures: Record<string, string> = {
  limited: "送信回数が上限に達しました。10分ほど時間をおいてから、もう一度お試しください。",
  not_configured: "現在フォームの送信を準備中のため、送信できませんでした。入力内容は送信されていません。",
};
const failed = "送信できませんでした。入力内容はこの画面に残っています。時間をおいて、もう一度お試しください。";

const field = "w-full border border-text-sub/60 bg-white px-4 py-3 text-base aria-[invalid=true]:border-[#c4162a] aria-[invalid=true]:border-2";

export function ContactForm() {
  const [step, setStep] = useState<Step>("input");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [data, setData] = useState<Inquiry | null>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  const { register, handleSubmit, formState: { errors } } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { company: "", name: "", postal: "", address: "", email: "", tel: "", message: "", website: "" },
  });

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    heading.current?.focus();
    heading.current?.scrollIntoView({ block: "center" });
  }, [step]);

  async function send() {
    setSending(true);
    setError("");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const body = (await res.json()) as { ok: boolean; error?: string };
      if (res.ok && body.ok) setStep("done");
      else setError(failures[body.error ?? ""] ?? failed);
    } catch {
      setError(failed);
    } finally {
      setSending(false);
    }
  }

  if (step === "done") {
    return (
      <div>
        <h2 ref={heading} tabIndex={-1} className="text-heading font-bold outline-none">お問い合わせを受け付けました</h2>
        <p className="mt-4">内容を確認のうえ、ご入力いただいたメールアドレスへご連絡いたします。</p>
      </div>
    );
  }

  if (step === "confirm" && data) {
    return (
      <div>
        <h2 ref={heading} tabIndex={-1} className="text-heading font-bold outline-none">入力内容の確認</h2>
        <dl className="mt-6 border-t border-line">
          {labels.map(([key, label]) => (
            <div key={key} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[10rem_1fr]">
              <dt className="font-bold">{label}</dt>
              <dd className="whitespace-pre-wrap break-words">{data[key] || "未記入"}</dd>
            </div>
          ))}
        </dl>
        <p role="alert" className="mt-5 font-bold text-[#c4162a] empty:hidden">{error}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ActionButton type="button" onClick={send} disabled={sending}>{sending ? "送信しています" : "この内容で送信する"}</ActionButton>
          <button type="button" onClick={() => { setError(""); setStep("input"); }} disabled={sending} className="link-line min-h-14 px-6 font-bold text-blue">入力画面に戻る</button>
        </div>
      </div>
    );
  }

  const props = (key: keyof InquiryInput) => ({
    id: key,
    "aria-invalid": errors[key] ? true : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    ...register(key),
  });
  const wrap = (key: keyof InquiryInput, required: boolean, control: React.ReactNode) => (
    <div>
      <label htmlFor={key} className="mb-2 flex items-center gap-3 font-bold">
        {labels.find(([k]) => k === key)![1]}
        <span className={`px-2 text-xs leading-5 ${required ? "bg-blue text-white" : "border border-line text-text-sub"}`}>{required ? "必須" : "任意"}</span>
      </label>
      {control}
      {errors[key] && <p id={`${key}-error`} className="mt-1.5 text-sm font-bold text-[#c4162a]">{errors[key]?.message}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={handleSubmit((d) => { setData(d); setStep("confirm"); })} className="space-y-7">
      <h2 ref={heading} tabIndex={-1} className="sr-only">お問い合わせフォーム</h2>
      {wrap("company", true, <input type="text" autoComplete="organization" required className={field} {...props("company")} />)}
      {wrap("name", true, <input type="text" autoComplete="name" required className={field} {...props("name")} />)}
      <div className="grid gap-7 md:grid-cols-[1fr_2fr]">
        {wrap("postal", false, <input type="text" inputMode="numeric" autoComplete="postal-code" className={field} {...props("postal")} />)}
        {wrap("address", false, <input type="text" autoComplete="street-address" className={field} {...props("address")} />)}
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        {wrap("email", true, <input type="email" autoComplete="email" required className={field} {...props("email")} />)}
        {wrap("tel", false, <input type="tel" autoComplete="tel" className={field} {...props("tel")} />)}
      </div>
      {wrap("category", true, (
        <select required defaultValue="" className={`${field} h-13`} {...props("category")}>
          <option value="" disabled>選択してください</option>
          {inquiryCategories.map((c) => <option key={c}>{c}</option>)}
        </select>
      ))}
      {wrap("message", true, <textarea rows={8} required className={field} {...props("message")} />)}
      <div aria-hidden className="absolute -left-[999rem]">
        <label>Website<input type="text" tabIndex={-1} autoComplete="off" {...register("website")} /></label>
      </div>
      <p className="text-sm">
        <Link href="/privacy" className="text-blue underline underline-offset-4">プライバシーポリシー</Link>をご確認のうえ、お進みください。
      </p>
      <ActionButton type="submit" size="lg">入力内容を確認する</ActionButton>
    </form>
  );
}
