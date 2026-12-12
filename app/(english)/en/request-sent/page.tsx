import { confirmationMetadata, RequestSentPage } from "../../../request-sent-page";

export const metadata = confirmationMetadata("en");

export default function EnglishConfirmation() {
  return <RequestSentPage language="en" />;
}
