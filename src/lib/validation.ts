import { z } from "zod";

export const inquiryCategories = ["WEBデザイン", "チラシ・ステッカー", "看板", "システム構築", "内装デザイン", "その他"] as const;

const line = (max: number) => z.string().trim().max(max, `${max}文字以内で入力してください`).regex(/^[^\r\n]*$/, "改行は使えません");

/** Shared by the form and the server, so both enforce the same rules. */
export const inquirySchema = z.object({
  company: line(100).min(1, "会社名を入力してください"),
  name: line(60).min(1, "担当者名を入力してください"),
  email: line(200).min(1, "メールアドレスを入力してください").pipe(z.email("メールアドレスの形式で入力してください（例：name@example.com）")),
  postal: line(8).regex(/^(\d{3}-?\d{4})?$/, "郵便番号は半角数字7桁で入力してください（例：004-0022）").default(""),
  address: line(200).default(""),
  tel: line(20).regex(/^[0-9+\-() ]*$/, "電話番号は半角数字とハイフンで入力してください"),
  category: z.enum(inquiryCategories, "ご相談の種類を選択してください"),
  message: z.string().trim().min(1, "ご依頼内容を入力してください").max(4000, "4000文字以内で入力してください"),
  /** Hidden from people; bots tend to fill it in. */
  website: z.string().max(200).default(""),
});

export type InquiryInput = z.input<typeof inquirySchema>;
export type Inquiry = z.output<typeof inquirySchema>;
