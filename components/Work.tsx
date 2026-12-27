import { FeaturedProject, ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";
import { featuredProject, otherProjects, projectIds } from "@/data/projects";
import type { Dictionary } from "@/i18n";
import type { Locale } from "@/i18n/config";

type WorkProps = {
  locale: Locale;
  dict: Dictionary["work"];
};

function indexOf(id: string) {
  return String(projectIds.indexOf(id as (typeof projectIds)[number]) + 1).padStart(2, "0");
}

export function Work({ locale, dict }: WorkProps) {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="border-t border-line py-24 md:py-32 lg:py-40"
    >
      <div className="shell">
        <SectionHeader
          index={dict.index}
          title={dict.title}
          titleId="work-title"
          description={dict.description}
        />

        <div className="mt-14 md:mt-20">
          <FeaturedProject
            project={featuredProject}
            copy={dict.projects[featuredProject.id]}
            index={indexOf(featuredProject.id)}
            dict={dict}
            locale={locale}
          />
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-16 md:mt-28 md:grid-cols-2 md:gap-y-20 lg:gap-x-12 lg:gap-y-24">
          {otherProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              copy={dict.projects[project.id]}
              index={indexOf(project.id)}
              dict={dict}
              locale={locale}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
