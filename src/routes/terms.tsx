import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { termsSections } from "@/lib/legal-content";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/terms")({
  head: () => pageHead("Terms of Service", "Terms for using Ayari’s website, member accounts, shop and vendor application process."),
  component: Terms,
});

function Terms() { return <LegalPage kind="terms" sections={termsSections} />; }