import { pageAnchors } from "./anchors";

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
    <section className="wrap contact" id={pageAnchors.contact} aria-labelledby="kontakt-tittel">
      <h2 id="kontakt-tittel">Kontakt oss</h2>
      {action ? (
        <form className="contact-fields" action={action} method="post">
          {fields}
        </form>
      ) : (
        <div className="contact-fields">{fields}</div>
      )}
    </section>
  );
}
