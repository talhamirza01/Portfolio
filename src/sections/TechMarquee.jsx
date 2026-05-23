import SectionHeading from '../components/SectionHeading';
import { TECH_LOGOS } from '../data/techMarquee';

export default function TechMarquee() {
  const duplicated = [...TECH_LOGOS, ...TECH_LOGOS];

  return (
    <section className="py-16 relative overflow-hidden">
      <div className="container-custom mb-10">
        <SectionHeading
          tag="Tech Stack"
          title="Technologies I Work With"
          subtitle="Modern tools powering my development workflow"
        />
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[var(--bg-main)] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[var(--bg-main)] to-transparent z-10" />

        <div className="overflow-hidden">
          <div className="marquee-track gap-8 px-4">
            {duplicated.map((tech, i) => {
              const Icon = tech.icon;
              return (
                <div
                  key={`${tech.name}-${i}`}
                  className="flex items-center gap-3 px-6 py-4 glass rounded-2xl shrink-0 hover:border-indigo-500/20 transition-colors"
                >
                  <Icon size={28} style={{ color: tech.color }} />
                  <span className="font-medium text-sm whitespace-nowrap">{tech.name}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
