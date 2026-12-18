import UiShowcase from "@/components/works/UiShowcase";
import { works } from "@/lib/works";

export const metadata = {
  title: "UI showcase — Srikar.dev",
  description: "Interfaces, components and motion studies designed by Srikar.",
};

export default function UiShowcasePage() {
  return <UiShowcase works={works.filter((work) => work.type === "ui")} />;
}
