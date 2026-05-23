import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SITE_CONFIG, TYPING_ROLES } from '../constants';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { fadeInUp, slideInRight, staggerContainer } from '../animations/variants';
import { scrollToSection } from '../utils/scrollToSection';

const socials = [
  { icon: FaGithub, href: SITE_CONFIG.github, label: 'GitHub' },
  { icon: FaLinkedin, href: SITE_CONFIG.linkedin, label: 'LinkedIn' },
  { icon: SiFiverr, href: SITE_CONFIG.fiverr, label: 'Fiverr' },
  { icon: FaEnvelope, href: `mailto:${SITE_CONFIG.email}`, label: 'Email' },
];

export default function Hero() {
  const typedRole = useTypingEffect(TYPING_ROLES);

  const scrollTo = (id) => scrollToSection(id);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center section-padding pt-28 overflow-hidden"
    >
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse-glow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] animate-pulse-glow" />

      <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="order-2 lg:order-1"
        >
          <motion.div variants={fadeInUp} className="flex items-center gap-2 mb-6">
            <Sparkles className="text-indigo-400" size={20} />
            <span className="text-sm font-medium text-indigo-400">
              Welcome to my portfolio
            </span>
          </motion.div>

          <motion.p variants={fadeInUp} className="text-[var(--text-muted)] text-lg mb-2">
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={fadeInUp}
            className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
          >
            <span className="gradient-text">{SITE_CONFIG.name}</span>
          </motion.h1>

          <motion.div variants={fadeInUp} className="h-10 sm:h-12 mb-6">
            <span className="text-xl sm:text-2xl md:text-3xl font-semibold text-[var(--text-main)]">
              {typedRole}
              <span className="inline-block w-0.5 h-7 sm:h-8 bg-indigo-500 ml-1 animate-pulse" />
            </span>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="text-[var(--text-muted)] text-base md:text-lg max-w-xl mb-8 leading-relaxed"
          >
            I build premium, scalable web applications with React.js, MERN Stack, and modern
            technologies. Passionate about crafting exceptional digital experiences for startups
            and businesses worldwide.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-4 mb-8">
            <button
              onClick={() => scrollTo('#contact')}
              className="group flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-white font-semibold hover:shadow-xl hover:shadow-indigo-500/30 transition-all hover:-translate-y-0.5"
            >
              Hire Me
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={SITE_CONFIG.cvUrl}
              download={SITE_CONFIG.cvFileName}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass font-semibold hover:border-indigo-500/30 transition-all hover:-translate-y-0.5"
            >
              <FaDownload size={16} />
              Download CV
            </a>
            <button
              onClick={() => scrollTo('#projects')}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl glass font-semibold text-indigo-400 hover:border-indigo-500/30 transition-all hover:-translate-y-0.5"
            >
              View Projects
            </button>
          </motion.div>

          <motion.div variants={fadeInUp} className="flex gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="p-3 rounded-xl glass hover:border-indigo-500/30 text-[var(--text-muted)] hover:text-indigo-400 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10"
              >
                <Icon size={20} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          variants={slideInRight}
          initial="hidden"
          animate="visible"
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/40 to-cyan-500/30 rounded-full blur-3xl scale-110 animate-pulse-glow" />
            <motion.div
              className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full gradient-border p-1 animate-float"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-full h-full rounded-full overflow-hidden glass">
                <img
                  src="/profile.png"
                  alt="Muhammad Talha - Full Stack Developer"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </motion.div>
            <motion.div
              className="absolute -bottom-4 -right-4 glass rounded-2xl px-4 py-3 shadow-xl"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <p className="text-xs text-[var(--text-muted)]">Status</p>
              <p className="text-sm font-semibold text-emerald-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Available for work
              </p>
            </motion.div>
            <motion.div
              className="absolute -top-2 -left-4 glass rounded-2xl px-4 py-3"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: 0.5 }}
            >
              <p className="text-2xl font-bold gradient-text">3+</p>
              <p className="text-xs text-[var(--text-muted)]">Years Experience</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
