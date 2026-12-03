import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Disclaimer" };
// Starter text. Review it with a legal professional before launch.
export default function Disclaimer() {
  return <LegalPage title="Disclaimer" sections={[
    ["No hosting of files", "NEXDROP is a directory. We do not host, upload or distribute game or software files. Every download button links to an external page run by the publisher or another third party."],
    ["Third-party content", "Names, logos and images belong to their respective owners. Listing an item does not imply endorsement by, or affiliation with, its owner."],
    ["Use at your own risk", "We try to list only legitimate, authorized sources, but we cannot guarantee external sites or files. Check files with security software before opening them."],
    ["Copyright and takedowns", "If you own content listed here and want it changed or removed, contact us and we will review your request promptly."],
  ]} />;
}
