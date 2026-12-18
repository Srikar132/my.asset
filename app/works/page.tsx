import WorksExplorer from "@/components/works/WorksExplorer";
import { works } from "@/lib/works";

export const metadata = {
  title: "Works — Srikar.dev",
  description: "Hackathon products with full write-ups, and live client sites.",
};

export default function WorksPage() {
  return <WorksExplorer works={works} />;
}
