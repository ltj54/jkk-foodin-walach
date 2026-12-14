"use client";

import { useRef, useState } from "react";
import { pageAnchors } from "./anchors";
import { useCart } from "./cart-preview";
import { commerceCopy } from "./commerce-copy";
import type { Language } from "./languages";
import { RequestForm } from "./request-form";

export function BusinessContact({ formId, formUrl, language }: Readonly<{ formId?: string; formUrl?: string; language: Language }>) {
  const copy = commerceCopy[language];
  const dialog = useRef<HTMLDialogElement>(null);
  const [includeCart, setIncludeCart] = useState(false);
  const { lines } = useCart();
  const cartItems = lines.map(({ name, quantity }) => `${quantity} × ${name} (1 kg)`);
  const hasCartItems = cartItems.length > 0;
  const attachCart = hasCartItems && includeCart;
  const subject = "Bedriftsforespørsel – JKK FoodIn";

  return (
    <>
      <a
        className="action"
        href={`#${pageAnchors.contact}`}
        aria-haspopup="dialog"
        aria-controls="bedriftskontakt"
        onClick={(event) => {
          if (!dialog.current) return;
          event.preventDefault();
          dialog.current.showModal();
        }}
      >
        {copy.contact}
      </a>
      <dialog className="contact-dialog" id="bedriftskontakt" ref={dialog} aria-labelledby="bedriftskontakt-tittel" onClose={() => setIncludeCart(false)}>
        <div className="contact-dialog-header">
          <h2 id="bedriftskontakt-tittel">{copy.contact}</h2>
          <button className="contact-dialog-close" type="button" aria-label={copy.closeContact} onClick={() => dialog.current?.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <RequestForm className="business-request" formId={formId} formUrl={formUrl} subject={subject} language={language} includesCart={attachCart}>
          <label>
            <span>{copy.company}</span>
            <input name="Bedrift" autoComplete="organization" required />
          </label>
          <label>
            <span>{copy.contactPerson}</span>
            <input name="Navn" autoComplete="name" required />
          </label>
          <label>
            <span>{copy.email}</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>{copy.message}</span>
            <textarea name="Melding" rows={4} required />
          </label>
          <label className="include-cart">
            <input type="checkbox" checked={attachCart} disabled={!hasCartItems} onChange={(event) => setIncludeCart(event.currentTarget.checked)} />
            <span>{copy.includeCart}{!hasCartItems && " (0)"}</span>
          </label>
          {attachCart && (
            <>
              <ul className="business-cart-items">
                {cartItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <input type="hidden" name="Handlekurv" value={cartItems.join("\r\n")} />
            </>
          )}
        </RequestForm>
      </dialog>
    </>
  );
}
