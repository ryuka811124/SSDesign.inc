"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { ActionButton } from "@/components/ui/Button";

const field =
  "peer w-full border-0 border-b border-text-sub bg-transparent pb-3 pt-2 text-lg outline-none transition-colors focus-visible:border-blue";

/**
 * Posts straight to the client login at `action`, using WordPress's field names.
 * Without an address nothing leaves the browser, and the form says so.
 */
export function LoginForm({ action, currentLogin }: { action?: string; currentLogin: string }) {
  const [shown, setShown] = useState(false);
  const [blocked, setBlocked] = useState(false);

  return (
    <form
      method="post"
      action={action}
      onSubmit={action ? undefined : (e) => { e.preventDefault(); setBlocked(true); }}
      className="space-y-9"
    >
      <div className="relative">
        <label htmlFor="login-id" className="block text-sm font-bold">ユーザー名またはメールアドレス</label>
        <input id="login-id" name={action && "log"} type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={field} />
        <span aria-hidden className="login-line" />
      </div>
      <div className="relative">
        <label htmlFor="login-password" className="block text-sm font-bold">パスワード</label>
        <input id="login-password" name={action && "pwd"} type={shown ? "text" : "password"} autoComplete="current-password" required className={`${field} pr-14`} />
        <span aria-hidden className="login-line" />
        <button
          type="button"
          aria-label="パスワードを表示する"
          aria-pressed={shown}
          onClick={() => setShown(!shown)}
          className="absolute bottom-1 right-0 grid size-11 place-items-center text-text-sub hover:text-blue"
        >
          {shown ? <EyeOff aria-hidden className="size-5" strokeWidth={1.75} /> : <Eye aria-hidden className="size-5" strokeWidth={1.75} />}
        </button>
      </div>
      <ActionButton type="submit" size="lg">ログイン</ActionButton>
      <div role="alert" className="empty:hidden">
        {blocked && (
          <p className="border-l-[3px] border-blue bg-ice px-5 py-4 text-sm">
            この画面からのログインは準備中です。入力内容は送信されていません。
            <a href={currentLogin} className="font-bold text-blue underline underline-offset-4">現在のログイン画面</a>をご利用ください。
          </p>
        )}
      </div>
    </form>
  );
}
