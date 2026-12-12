import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forespørselen er sendt – JKK FoodIn",
  robots: { index: false, follow: false },
};

export default function RequestSentPage() {
  return (
    <main className="wrap content-page">
      <h1>Forespørselen er sendt</h1>
      <p>Vi svarer på e-postadressen du oppga.</p>
      <Link className="action" href="/">Tilbake til forsiden</Link>
    </main>
  );
}
