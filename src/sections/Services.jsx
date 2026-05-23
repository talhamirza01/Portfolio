import SectionHeading from '../components/SectionHeading';
import { SERVICES } from '../data/services';

export default function Services() {
  return (
    <section id="services" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          tag="Services"
          title="What I Offer"
          subtitle="Premium development services tailored to your business needs"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group glass rounded-2xl p-6 hover:border-indigo-500/30 transition-all hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/20 flex items-center justify-center mb-5 group-hover:from-indigo-500/30 group-hover:to-cyan-500/30 transition-colors">
                  <Icon className="text-indigo-400 group-hover:text-cyan-400 transition-colors" size={26} />
                </div>
                <h3 className="font-display text-lg font-semibold mb-3 group-hover:text-indigo-400 transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
