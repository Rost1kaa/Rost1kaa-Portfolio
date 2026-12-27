/**
 * Display order on the site. BTA LAB is first and is the featured project.
 * Text for every language lives in i18n/{en,ka,ru}.ts -> work.projects.
 */
export const projectIds = [
  "bta-lab",
  "qey",
  "kotejebi",
  "aurora-hotel",
] as const;

export type ProjectId = (typeof projectIds)[number];

export type ProjectImage = {
  src: string;
  width: number;
  height: number;
};

export type Project = {
  id: ProjectId;
  /** Working links only. Missing links are not rendered. */
  links: {
    live?: string;
    source?: string;
  };
  /** Real screenshot stored in public/work/. Omit when no screenshot exists. */
  image?: ProjectImage;
  /** Extra real screenshots shown on the project details page. */
  gallery?: ProjectImage[];
  /** Only technologies verified on the live website. */
  tech?: string[];
  featured?: boolean;
};

/** Alt texts live in the dictionaries, so images stay translatable. */
const shot = (src: string): ProjectImage => ({ src, width: 1440, height: 900 });

/**
 * Real projects. Screenshots in public/work/ were captured from the live sites.
 *
 * Note (checked 2026-12-27): the links below returned 404, so they are kept
 * out of the UI. Make the repositories public, then add them back here:
 *  - Kotejebi:           source "https://github.com/Rost1kaa/Kotejebi---Hotel"
 *  - Hotel Aurora:       source "https://github.com/Rost1kaa/Aurora-Hotel"
 */
export const projects: Project[] = [
  {
    id: "bta-lab",
    links: { live: "https://bta-lab.vercel.app/" },
    image: shot("/work/bta-lab.jpg"),
    gallery: [shot("/work/bta-lab-2.jpg"), shot("/work/bta-lab-3.jpg")],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    featured: true,
  },
  {
    id: "qey",
    links: { live: "https://qey.ge/" },
    image: shot("/work/qey.jpg"),
    gallery: [
      shot("/work/qey-2.jpg"),
      shot("/work/qey-3.jpg"),
      shot("/work/qey-4.jpg"),
      shot("/work/qey-5.jpg"),
    ],
    tech: ["Next.js", "Tailwind CSS"],
  },
  {
    id: "kotejebi",
    links: { live: "https://kotejebi.vercel.app/" },
    image: shot("/work/kotejebi.jpg"),
    gallery: [shot("/work/kotejebi-2.jpg")],
    tech: ["Next.js", "Tailwind CSS", "Supabase", "Stripe"],
  },
  {
    id: "aurora-hotel",
    links: { live: "https://aurora-hotel-sigma.vercel.app/" },
    image: shot("/work/aurora-hotel.jpg"),
    gallery: [shot("/work/aurora-hotel-2.jpg"), shot("/work/aurora-hotel-3.jpg")],
    tech: ["Next.js", "Tailwind CSS"],
  },
];

export function isProjectId(value: string): value is ProjectId {
  return (projectIds as readonly string[]).includes(value);
}

export function getProject(id: ProjectId): Project {
  return projects.find((project) => project.id === id)!;
}

/** Projects shown in the Work section, in display order. */
export const featuredProject = projects.find((project) => project.featured)!;
export const otherProjects = projects.filter(
  (project) => project.id !== featuredProject.id,
);
