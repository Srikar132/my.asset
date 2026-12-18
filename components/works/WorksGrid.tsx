import { WorkCard } from "@/components/ds/WorkCard";
import { workHref, type WorkProject } from "@/lib/works";

export default function WorksGrid({ works }: { works: WorkProject[] }) {
  return (
    <div className="grid gap-x-5 gap-y-10 md:grid-cols-2 xl:grid-cols-3">
      {works.map((work) => (
        <WorkCard
          key={work.slug}
          name={work.name}
          category={work.category}
          badge={work.badge}
          image={work.images[0]}
          video={work.video}
          frame={work.kind === "app" ? "phones" : "browser"}
          phones={work.images.slice(0, 3)}
          href={workHref(work)}
        />
      ))}
    </div>
  );
}
