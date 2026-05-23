import { FaGithub } from 'react-icons/fa';
import SectionHeading from '../components/SectionHeading';
import { SITE_CONFIG } from '../constants';

const username = SITE_CONFIG.githubUsername;

export default function GitHubStats() {
  const statsUrl = `https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0a0a0f&title_color=6366f1&icon_color=06b6d4&text_color=f1f5f9`;
  const streakUrl = `https://github-readme-streak-stats.demolab.com/?user=${username}&theme=tokyonight&hide_border=true&background=0a0a0f&ring=6366f1&fire=ec4899&currStreakLabel=f1f5f9&sideLabels=f1f5f9&dates=f1f5f9`;
  const langsUrl = `https://github-readme-stats.vercel.app/api/top-langs/?username=${username}&layout=compact&theme=tokyonight&hide_border=true&bg_color=0a0a0f&title_color=6366f1&text_color=f1f5f9`;

  return (
    <section id="github" className="section-padding relative">
      <div className="container-custom">
        <SectionHeading
          tag="GitHub"
          title="Open Source Activity"
          subtitle="My coding activity and most used languages on GitHub"
        />

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass rounded-2xl p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-4 px-2">
              <FaGithub size={20} className="text-indigo-400" />
              <span className="font-semibold text-sm">Contribution Streak</span>
            </div>
            <img
              src={streakUrl}
              alt="GitHub contribution streak"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>

          <div className="glass rounded-2xl p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-4 px-2">
              <FaGithub size={20} className="text-indigo-400" />
              <span className="font-semibold text-sm">GitHub Stats</span>
            </div>
            <img
              src={statsUrl}
              alt="GitHub statistics"
              className="w-full rounded-xl"
              loading="lazy"
            />
          </div>

          <div className="lg:col-span-3 glass rounded-2xl p-4 overflow-hidden">
            <div className="flex items-center gap-2 mb-4 px-2">
              <FaGithub size={20} className="text-indigo-400" />
              <span className="font-semibold text-sm">Most Used Languages</span>
            </div>
            <img
              src={langsUrl}
              alt="Most used programming languages"
              className="w-full max-w-2xl mx-auto rounded-xl"
              loading="lazy"
            />
          </div>
        </div>

        <p className="text-center mt-6 text-sm text-[var(--text-muted)]">
          Update <code className="text-indigo-400">VITE_GITHUB_USERNAME</code> in your .env file
          with your GitHub username.
        </p>
      </div>
    </section>
  );
}
