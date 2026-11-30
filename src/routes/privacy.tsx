import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { privacySections } from "@/lib/legal-content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/privacy")({
  head: () => pageHead("Privacy Policy", "How Ayari handles account information, vendor applications, shopping data and visitor analytics."),
  component: Privacy,
});

function Privacy() { return <LegalPage kind="privacy" sections={privacySections} />; }