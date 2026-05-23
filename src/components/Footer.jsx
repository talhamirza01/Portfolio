import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { SiFiverr } from 'react-icons/si';
import { Heart } from 'lucide-react';
import { SITE_CONFIG, NAV_LINKS } from '../constants';
import { scrollToSection } from '../utils/scrollToSection';

const socials = [
  { icon: FaGithub, href: SITE_CONFIG.github, label: 'GitHub' },
  { icon: FaLinkedin, href: SITE_CONFIG.linkedin, label: 'LinkedIn' },
  { icon: SiFiverr, href: SITE_CONFIG.fiverr, label: 'Fiverr' },
  { icon: FaEnvelope, href: `mailto:${SITE_CONFIG.email}`, label: 'Email' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[var(--card-bg)]">
      <div className="section-padding pb-8">
        <div className="container-custom grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-display text-2xl font-bold gradient-text mb-3">
              {SITE_CONFIG.name}
            </h3>
            <p className="text-[var(--text-muted)] text-sm leading-relaxed max-w-xs">
              Full Stack Developer crafting premium digital experiences with React, MERN Stack, and
              modern web technologies.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-indigo-400">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-sm text-[var(--text-muted)] hover:text-indigo-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-indigo-400">
              Connect
            </h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-xl glass hover:border-indigo-500/30 text-[var(--text-muted)] hover:text-indigo-400 transition-all hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="container-custom mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <p>© {year} {SITE_CONFIG.name}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <span className="text-indigo-400 font-medium">React.js</span> &{' '}
            <span className="text-cyan-400 font-medium">Tailwind CSS</span>
            <Heart size={14} className="text-pink-500 fill-pink-500 ml-1" />
          </p>
        </div>
      </div>
    </footer>
  );
}
