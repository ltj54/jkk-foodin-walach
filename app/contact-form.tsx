"use client";

import type { ReactNode } from "react";
import { pageAnchors } from "./anchors";

function openContact() {
  const dialog = document.getElementById(pageAnchors.contact);
  if (dialog instanceof HTMLDialogElement) dialog.showModal();
}

export function ContactTrigger({ children, className }: Readonly<{ children: ReactNode; className: string }>) {
  return (
    <button type="button" className={className} aria-haspopup="dialog" aria-controls={pageAnchors.contact} onClick={openContact}>
      {children}
    </button>
  );
}

export function ContactForm({ formId }: Readonly<{ formId?: string }>) {
  const action = formId ? `https://formsubmit.co/${encodeURIComponent(formId)}` : undefined;
  const fields = (
    <>
      <label>
        <span>Navn</span>
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        <span>E-post</span>
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        <span>Melding</span>
        <textarea name="message" rows={5} required />
      </label>
      <div className="contact-submit">
        <button className="action" type={action ? "submit" : "button"} disabled={!action}>
          Send
        </button>
        {!action && <p>Innsending er foreløpig deaktivert.</p>}
      </div>
    </>
  );

  return (
    <dialog className="contact-dialog" id={pageAnchors.contact} aria-labelledby="kontakt-tittel">
      <div className="contact-dialog-header">
        <h2 id="kontakt-tittel">Kontakt oss</h2>
        <button
          className="contact-dialog-close"
          type="button"
          aria-label="Lukk kontaktskjemaet"
          onClick={(event) => event.currentTarget.closest("dialog")?.close()}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
      {action ? (
        <form className="contact-fields" action={action} method="post">
          {fields}
        </form>
      ) : (
        <div className="contact-fields">{fields}</div>
      )}
    </dialog>
  );
}
