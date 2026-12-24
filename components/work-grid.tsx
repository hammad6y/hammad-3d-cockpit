import { TiltCard } from "@/components/tilt-card";
import { SectionHeading } from "@/components/section-heading";

export type Project = {
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  stack: string[];
};

const projects: Project[] = [
  {
    title: "Interactive Quiz Web App",
    description:
      "A timed, score-tracking quiz experience with instant feedback, smooth transitions and a fully responsive layout.",
    href: "https://quizz-app-js-brown.vercel.app",
    linkLabel: "quizz-app-js-brown.vercel.app",
    stack: ["HTML5", "CSS3", "JavaScript"],
  },
  {
    title: "REST API Storefront UI",
    description:
      "A product storefront that fetches live catalog data from a REST API and renders it into a clean, browsable grid.",
    href: "https://api-fetching-two.vercel.app",
    linkLabel: "api-fetching-two.vercel.app",
    stack: ["JavaScript", "JSON", "REST API"],
  },
  {
    title: "Salon E-Commerce Platform",
    description:
      "A full booking and shop platform for a salon business, with product management backed by a relational database.",
    href: "https://rf.gd",
    linkLabel: "elegance-salon.rf.gd/salon",
    stack: ["PHP", "MySQL", "Responsive UI"],
  },
];

export function WorkGrid() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="work-title"
        eyebrow="Selected work"
        title="Shipped &"
        accent="clickable."
        description="Recent builds — each one deployed and ready to take for a spin."
      />
      <ul className="grid gap-6 md:grid-cols-3">
        {projects.map((project, index) => (
          <li key={project.title} className="h-full">
            <TiltCard project={project} index={index} />
          </li>
        ))}
      </ul>
    </section>
  );
}
