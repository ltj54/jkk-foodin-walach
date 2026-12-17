"use client";

import { useState } from "react";
import { contactEmail } from "./contact";
import type { Language } from "./languages";

const copy = {
  nb: { label: "Kopier e-postadressen", success: "Kopiert", error: "Kunne ikke kopiere" },
  en: { label: "Copy email address", success: "Copied", error: "Could not copy" },
};

export function ContactEmail({ language }: Readonly<{ language: Language }>) {
  const text = copy[language];
  const [status, setStatus] = useState("");

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setStatus(text.success);
    } catch {
      setStatus(text.error);
    }
  }

  return (
    <span className="contact-email">
      <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
      <button type="button" aria-label={text.label} title={text.label} onClick={copyAddress}>
        <span className="copy-icon" aria-hidden="true" />
      </button>
      <output>{status}</output>
    </span>
  );
}
