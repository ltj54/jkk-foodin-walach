"use client";

import type { ReactNode } from "react";

type RequestFormProps = Readonly<{ children: ReactNode; className: string; formId?: string; subject: string }>;

export function RequestForm({ children, className, formId, subject }: RequestFormProps) {
  const action = formId ? `https://formsubmit.co/${encodeURIComponent(formId)}` : undefined;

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
      {children}
      <button type="submit" className="action" disabled={!action}>Send</button>
    </form>
  );
}
