import { Briefcase } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE } from '../data/experience';

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          tag="Experience"
          title="My Journey"
          subtitle="Professional milestones and continuous growth in web development"
        />

        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500 via-cyan-500 to-pink-500 md:-translate-x-1/2" />

          {EXPERIENCE.map((item, index) => (
            <div
              key={item.title}
              className={`relative flex flex-col md:flex-row gap-6 mb-10 ${
                index % 2 === 0 ? 'md:flex-row-reverse' : ''
              }`}
            >
              <div className="hidden md:block md:w-1/2" />
              <div
                className={`md:w-1/2 pl-12 md:pl-0 ${
                  index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'
                }`}
              >
                <div className="glass rounded-2xl p-6 hover:border-indigo-500/20 transition-all hover:-translate-y-1">
                  <span className="text-xs font-medium text-indigo-400 mb-2 block">
                    {item.period}
                  </span>
                  <h3 className="font-display text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] mb-4 leading-relaxed">
                    {item.description}
                  </p>
                  <div
                    className={`flex flex-wrap gap-2 ${
                      index % 2 === 0 ? 'md:justify-end' : ''
                    }`}
                  >
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="absolute left-4 md:left-1/2 w-8 h-8 -translate-x-1/2 flex items-center justify-center z-10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Briefcase size={14} className="text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
