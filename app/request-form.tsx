"use client";

import type { ReactNode } from "react";

type RequestFormProps = Readonly<{ children: ReactNode; className: string; formId?: string; formUrl?: string; subject: string }>;

export function RequestForm({ children, className, formId, formUrl, subject }: RequestFormProps) {
  const action = formId ? `https://formsubmit.co/${encodeURIComponent(formId)}` : undefined;
  const baseUrl = formUrl && !formUrl.endsWith("/") ? `${formUrl}/` : formUrl;
  const confirmationUrl = action && baseUrl
    ? new URL("foresporsel-sendt/", baseUrl).href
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
      {children}
      <button type="submit" className="action" disabled={!action}>Send</button>
    </form>
  );
}
