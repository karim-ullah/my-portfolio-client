import Reveal from "@/components/shared/Reveal";
import { stats } from "@/data/portfolio";

const Stats = () => {
  return (
    <section className="bg-slate-900/70 py-10" aria-label="Portfolio stats">
      <div className="container grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;
          return (
            <Reveal
              key={item.label}
              delay={index * 0.04}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-5"
            >
              <Icon className="text-sky-300" size={24} aria-hidden="true" />
              <p className="mt-4 text-3xl font-bold text-white">{item.value}</p>
              <p className="mt-1 text-sm leading-6 text-slate-400">{item.label}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
};

export default Stats;
