"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { pageAnchors } from "./anchors";
import { useCart } from "./cart-preview";
import { RequestForm } from "./request-form";

export function BusinessContact({ formId }: Readonly<{ formId?: string }>) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [includeCart, setIncludeCart] = useState(false);
  const { lines } = useCart();
  const cartItems = lines.map(({ name, quantity }) => `${quantity} × ${name} (1 kg)`);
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
        Kontakt oss
      </a>
      <dialog className="contact-dialog" id="bedriftskontakt" ref={dialog} aria-labelledby="bedriftskontakt-tittel" onClose={() => setIncludeCart(false)}>
        <div className="contact-dialog-header">
          <h2 id="bedriftskontakt-tittel">Kontakt oss</h2>
          <button className="contact-dialog-close" type="button" aria-label="Lukk kontakt" onClick={() => dialog.current?.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <RequestForm className="business-request" formId={formId} subject={subject}>
          <label>
            <span>Bedrift</span>
            <input name="Bedrift" autoComplete="organization" required />
          </label>
          <label>
            <span>Kontaktperson</span>
            <input name="Navn" autoComplete="name" required />
          </label>
          <label>
            <span>E-post</span>
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            <span>Melding</span>
            <textarea name="Melding" rows={4} required />
          </label>
          {cartItems.length > 0 && (
            <label className="include-cart">
              <input type="checkbox" checked={includeCart} onChange={(event) => setIncludeCart(event.currentTarget.checked)} />
              <span>Legg ved varer fra handlekurven</span>
            </label>
          )}
          {includeCart && cartItems.length > 0 && (
            <>
              <ul className="business-cart-items">
                {cartItems.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <input type="hidden" name="Handlekurv" value={cartItems.join("\r\n")} />
            </>
          )}
          <Link className="form-privacy" href="/personvern/" target="_blank" rel="noopener" aria-label="Personvern (åpnes i ny fane)">Personvern</Link>
        </RequestForm>
      </dialog>
    </>
  );
}
