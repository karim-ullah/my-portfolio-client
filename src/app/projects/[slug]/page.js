import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { IoCodeSlashOutline } from "react-icons/io5";
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import { LuArrowLeft } from "react-icons/lu";
import { projects } from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found | Karim Ullah",
    };
  }

  return {
    title: `${project.title} | Karim Ullah`,
    description: project.description,
  };
}

const ExternalAction = ({ href, children, icon }) => {
  if (!href) {
    return (
      <span
        className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-slate-500"
        aria-disabled="true"
        title="Replace with a real project URL"
      >
        {icon}
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-slate-300 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      {icon}
      {children}
    </a>
  );
};

export default async function ProjectDetailsPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-slate-950 pt-24">
      <div className="container py-16">
        <Link
          href="/#projects"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 px-4 text-sm font-semibold text-slate-200 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <LuArrowLeft aria-hidden="true" />
          Back to Projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="relative aspect-[16/11] overflow-hidden rounded-lg border border-white/10 bg-slate-900">
            <Image
              src={project.image}
              alt={`${project.title} detailed project preview`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold text-sky-300">{project.category}</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 text-base leading-8 text-slate-300">{project.longDescription}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm font-medium text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <ExternalAction href={project.github} icon={<IoCodeSlashOutline aria-hidden="true" />}>
                GitHub
              </ExternalAction>
              <ExternalAction
                href={project.demo}
                icon={<LiaExternalLinkAltSolid aria-hidden="true" />}
              >
                Live Preview
              </ExternalAction>
            </div>
          </div>
        </div>

        <section className="mt-12 rounded-lg border border-white/10 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold text-white">Project Highlights</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-sm leading-6 text-slate-300"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
