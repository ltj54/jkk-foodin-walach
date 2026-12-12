import { Home } from "../../home";
import { localizedAlternates } from "../../site-document";

export const metadata = localizedAlternates("en", "home");

export default function EnglishHome() {
  return <Home language="en" />;
}
