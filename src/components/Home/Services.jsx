import SectionHeader from "@/components/shared/SectionHeader";
import Reveal from "@/components/shared/Reveal";
import { services } from "@/data/portfolio";
import { CiCircleCheck } from "react-icons/ci";

const Services = () => {
  return (
    <section className="bg-slate-950 py-20" aria-labelledby="services-title">
      <div className="container">
        <SectionHeader
          eyebrow="Services"
          title="What I can"
          accent="build"
          description="Focused full-stack development services for practical, scalable web products."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={index * 0.06}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-6 transition hover:border-sky-400/40"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                  <Icon size={24} aria-hidden="true" />
                </div>
                <h2
                  id={index === 0 ? "services-title" : undefined}
                  className="mt-5 text-xl font-bold text-white"
                >
                  {item.title}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.description}</p>
                <ul className="mt-5 space-y-2">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-300">
                      <CiCircleCheck size={20} className="text-sky-300" aria-hidden="true" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
