"use client";

import { useRouter } from "next/navigation";
import { useState, type ReactNode, type SubmitEvent } from "react";
import { readCart, updateCart } from "./cart-storage";
import { commerceCopy } from "./commerce-copy";
import { languages, type Language } from "./languages";

type RequestFormProps = Readonly<{ children: ReactNode; className: string; formId?: string; subject: string; language: Language; includesCart?: boolean }>;

export function RequestForm({ children, className, formId, subject, language, includesCart }: RequestFormProps) {
  const router = useRouter();
  const copy = commerceCopy[language];
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const action = formId ? `https://formspree.io/f/${encodeURIComponent(formId)}` : undefined;

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!action || sending) return;

    const body = new FormData(event.currentTarget);
    const submittedCart = includesCart ? readCart() : undefined;
    setFailed(false);
    setSending(true);

    const response = await fetch(action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body,
      signal: AbortSignal.timeout(25000),
    }).catch(() => null);

    if (!response?.ok) {
      setFailed(true);
      setSending(false);
      return;
    }

    if (submittedCart !== undefined && readCart() === submittedCart) updateCart({});
    router.push(`/${languages[language].confirmation}`);
  }

  return (
    <form
      className={`request-form ${className}`}
      action={action}
      method="post"
      onSubmit={submit}
    >
      <input type="hidden" name="subject" value={subject} />
      {language === "en" && <input type="hidden" name="Språk" value="English" />}
      {children}
      <button type="submit" className="action" disabled={!action || sending}>{sending ? copy.sending : copy.submit}</button>
      {sending && <output>{copy.sending}</output>}
      {failed && <p role="alert">{copy.sendError}</p>}
    </form>
  );
}
