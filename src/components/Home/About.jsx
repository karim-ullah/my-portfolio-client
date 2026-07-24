import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";
import { aboutHighlights } from "@/data/portfolio";

const About = () => {
  return (
    <section id="about" className="scroll-mt-20 bg-slate-950 py-20" aria-labelledby="about-title">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="A developer focused on"
          accent="useful products"
          description="Temporary editable content: replace the journey details below with Karim's exact background, milestones, and client/project history when available."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="rounded-lg border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 id="about-title" className="text-2xl font-bold text-white">
              Building from interface to infrastructure
            </h2>
            <div className="mt-5 space-y-5 text-base leading-8 text-slate-300">
              <p>
                My programming journey is centered on learning how real products are shaped:
                understanding the user problem, designing a clean interface, building the API
                behind it, and keeping the codebase maintainable as features grow.
              </p>
              <p>
                I enjoy full-stack development because it connects the whole product story.
                React, Next.js, TypeScript, Node.js, Express, and MongoDB give me the tools
                to move from an idea to a fast, scalable, user-friendly application.
              </p>
              <p>
                I like work that rewards clear thinking: simplifying complex flows, improving
                performance, organizing data, and polishing details until the product feels
                dependable. I am also actively learning, improving my engineering judgment,
                and refining how I solve problems with each project.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {aboutHighlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.title}
                  delay={index * 0.05}
                  className="rounded-lg border border-white/10 bg-slate-900 p-5 transition hover:border-sky-400/40"
                >
                  <div className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                      <Icon size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-400">{item.description}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
