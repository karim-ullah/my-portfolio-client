import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";
import { skillGroups } from "@/data/portfolio";

const SkillsAndExpertise = () => {
  return (
    <section id="skills" className="scroll-mt-20 bg-slate-900 py-20" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Modern stack for"
          accent="full-stack delivery"
          description="Grouped skills across frontend, backend, and workflow tools, rendered from centralized portfolio data."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.title}
              delay={index * 0.06}
              className="rounded-lg border border-white/10 bg-slate-950 p-6 transition hover:border-sky-400/40"
            >
              <h2
                id={index === 0 ? "skills-title" : undefined}
                className="text-xl font-bold text-white"
              >
                {group.title}
              </h2>
              <p className="mt-2 min-h-14 text-sm leading-6 text-slate-400">{group.description}</p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {group.skills.map((skill) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={skill.name}
                      tabIndex={0}
                      className="flex min-h-24 flex-col items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] p-3 text-center outline-none transition hover:border-sky-400/40 hover:bg-white/[0.06] focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      <Icon size={26} className="text-sky-300" aria-hidden="true" />
                      <span className="mt-3 text-sm font-medium leading-5 text-slate-200">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsAndExpertise;
