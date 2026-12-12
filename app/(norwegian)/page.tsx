import { Home } from "../home";
import { localizedAlternates } from "../site-document";

export const metadata = localizedAlternates("nb", "home");

export default function NorwegianHome() {
  return <Home language="nb" />;
}
