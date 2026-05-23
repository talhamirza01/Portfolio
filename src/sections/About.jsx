import { useInView } from "react-intersection-observer";
import SectionHeading from "../components/SectionHeading";
import { STATS } from "../constants";
import { useState, useEffect } from "react";

function StatCard({ stat, inView }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const duration = 2500;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = Math.floor(stat.value * progress);
      setDisplayValue(value);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [inView, stat.value]);

  return (
    <div className="glass rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-all hover:-translate-y-1 group">
      <h3 className="text-3xl md:text-4xl font-bold gradient-text mb-2">
        {inView ? displayValue : 0}
        {stat.suffix}
      </h3>
      <p className="text-sm text-[var(--text-muted)] group-hover:text-[var(--text-main)] transition-colors">
        {stat.label}
      </p>
    </div>
  );
}

export default function About() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section id="about" className="section-padding relative">
      <div className="container-custom">
        {/* Section Heading */}
        <SectionHeading
          tag="About Me"
          title="Crafting Digital Excellence"
          subtitle="Passionate developer turning ideas into powerful web experiences"
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-5 text-[var(--text-muted)] leading-relaxed">
            <p>
              I&apos;m{" "}
              <strong className="text-[var(--text-main)]">
                Muhammad Talha
              </strong>
              , a passionate{" "}
              <strong className="text-indigo-400">Full Stack Developer</strong>{" "}
              based in Pakistan with expertise in building modern, scalable web
              applications.
            </p>

            <p>
              I specialize in the{" "}
              <strong className="text-cyan-400">MERN Stack</strong>, crafting
              robust backends with Node.js & Express while delivering stunning
              frontends with{" "}
              <strong className="text-indigo-400">React.js</strong> and Tailwind
              CSS.
            </p>

            <p>
              I actively use <strong className="text-pink-400">AI tools</strong>{" "}
              to accelerate development and deliver smarter solutions. I also
              help clients launch e-commerce brands, Shopify stores, and custom
              web platforms.
            </p>

            <p>
              My focus is building fast, scalable, and visually premium
              applications with modern UI/UX and clean architecture.
            </p>
          </div>

          {/* Stats */}
          <div ref={ref} className="grid grid-cols-2 gap-4">
            {STATS.map((stat, index) => (
              <StatCard key={index} stat={stat} inView={inView} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
