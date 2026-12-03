import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
export const metadata: Metadata = { title: "Privacy Policy" };
// Starter text. Review it with a legal professional and update it to match what your site really does (analytics, ads, cookies).
export default function Privacy() {
  return <LegalPage title="Privacy Policy" sections={[
    ["Information we collect", "NEXDROP does not require an account and does not ask visitors for personal information. Searches and filters run in your browser."],
    ["Analytics and cookies", "If we add analytics or advertising in the future, we will describe the tools and cookies used here before they are enabled."],
    ["External websites", "Download links lead to third-party websites. Those sites have their own privacy policies, which we do not control."],
    ["Changes", "We may update this policy. The date at the top shows the latest revision."],
  ]} />;
}
