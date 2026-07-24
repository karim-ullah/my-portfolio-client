"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@heroui/react";
import { motion, useReducedMotion } from "framer-motion";
import { IoCodeSlashOutline } from "react-icons/io5";
import { LiaExternalLinkAltSolid } from "react-icons/lia";
import { LuArrowRight } from "react-icons/lu";
import SectionHeader from "@/components/shared/SectionHeader";
import { projects } from "@/data/portfolio";

const ProjectAction = ({ href, children, icon }) => {
  if (!href) {
    return (
      <span
        className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-slate-500"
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
      className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/10 px-3 text-sm font-semibold text-slate-300 outline-none transition hover:border-sky-400/40 hover:text-white focus-visible:ring-2 focus-visible:ring-sky-400"
    >
      {icon}
      {children}
    </a>
  );
};

const FeaturedProjects = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="scroll-mt-20 bg-slate-950 py-20" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Selected work with"
          accent="product thinking"
          description="A compact project gallery with scalable layouts, reusable card structure, and detail pages for each featured build."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.slug}
              className="flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-slate-900"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, ease: "easeOut", delay: index * 0.05 }}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                <Image
                  src={project.image}
                  alt={`${project.title} project preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-sm font-medium text-sky-300">{project.category}</p>
                <h2
                  id={index === 0 ? "projects-title" : undefined}
                  className="mt-2 text-xl font-bold leading-7 text-white"
                >
                  {project.title}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-6 grid gap-2 sm:grid-cols-3">
                  <Button
                    as={Link}
                    href={`/projects/${project.slug}`}
                    className="h-10 rounded-lg bg-sky-500 text-sm font-semibold text-slate-950 sm:col-span-3"
                    endContent={<LuArrowRight aria-hidden="true" />}
                  >
                    View Details
                  </Button>
                  <ProjectAction
                    href={project.github}
                    icon={<IoCodeSlashOutline aria-hidden="true" />}
                  >
                    GitHub
                  </ProjectAction>
                  <ProjectAction
                    href={project.demo}
                    icon={<LiaExternalLinkAltSolid aria-hidden="true" />}
                  >
                    Live
                  </ProjectAction>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProjects;
