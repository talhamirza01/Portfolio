import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '../components/SectionHeading';
import { SKILL_CATEGORIES } from '../data/skills';

function SkillBar({ level }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <div ref={ref} className="h-1.5 rounded-full bg-white/5 overflow-hidden">
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500"
        initial={{ width: 0 }}
        animate={{ width: inView ? `${level}%` : 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      />
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent pointer-events-none" />
      <div className="container-custom relative">
        <SectionHeading
          tag="Skills"
          title="Technical Expertise"
          subtitle="Technologies and tools I use to build world-class applications"
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const CatIcon = category.icon;
            return (
              <div
                key={category.title}
                className="glass rounded-2xl p-6 hover:border-indigo-500/20 transition-all hover:-translate-y-1"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-20`}
                  >
                    <CatIcon className="text-white" size={22} />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill) => {
                    const SkillIcon = skill.icon;
                    return (
                      <div key={skill.name} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <SkillIcon size={16} className="text-indigo-400" />
                            <span className="text-sm font-medium">{skill.name}</span>
                          </div>
                          <span className="text-xs text-[var(--text-muted)]">{skill.level}%</span>
                        </div>
                        <SkillBar level={skill.level} />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
