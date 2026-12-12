import { confirmationMetadata, RequestSentPage } from "../../request-sent-page";

export const metadata = confirmationMetadata("nb");

export default function NorwegianConfirmation() {
  return <RequestSentPage language="nb" />;
}
