"use client";

import type { ReactNode } from "react";
import { commerceCopy } from "./commerce-copy";
import { languages, type Language } from "./languages";

type RequestFormProps = Readonly<{ children: ReactNode; className: string; formId?: string; formUrl?: string; subject: string; language: Language }>;

export function RequestForm({ children, className, formId, formUrl, subject, language }: RequestFormProps) {
  const action = formId ? `https://formsubmit.co/${encodeURIComponent(formId)}` : undefined;
  const baseUrl = formUrl && !formUrl.endsWith("/") ? `${formUrl}/` : formUrl;
  const confirmationUrl = action && baseUrl
    ? new URL(languages[language].confirmation, baseUrl).href
    : undefined;

  return (
    <form
      className={`request-form ${className}`}
      action={action}
      method="post"
      onSubmit={(event) => {
        if (!action) event.preventDefault();
      }}
    >
      <input type="hidden" name="_subject" value={subject} />
      {action && formUrl && <input type="hidden" name="_url" value={formUrl} />}
      {confirmationUrl && <input type="hidden" name="_next" value={confirmationUrl} />}
      {language === "en" && <input type="hidden" name="Språk" value="English" />}
      {children}
      <button type="submit" className="action" disabled={!action}>{commerceCopy[language].submit}</button>
    </form>
  );
}
