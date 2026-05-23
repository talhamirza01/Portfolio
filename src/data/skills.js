import {
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiJavascript,
  SiHtml5,
  SiRedux,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiPostgresql,
  SiPython,
  SiGithub,
  SiFirebase,
  SiShopify,
  SiVercel,
  SiNetlify,
  SiFigma,
} from 'react-icons/si';
import { FaDatabase, FaServer, FaCode, FaTools, FaBrain, FaCss3Alt } from 'react-icons/fa';
import { TbBrandCSharp } from 'react-icons/tb';

export const SKILL_CATEGORIES = [
  {
    title: 'Frontend',
    icon: FaCode,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'React.js', icon: SiReact, level: 92 },
      { name: 'Next.js', icon: SiNextdotjs, level: 78 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, level: 95 },
      { name: 'JavaScript', icon: SiJavascript, level: 90 },
      { name: 'HTML5', icon: SiHtml5, level: 95 },
      { name: 'CSS3', icon: FaCss3Alt, level: 90 },
      { name: 'Redux Toolkit', icon: SiRedux, level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: FaServer,
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, level: 88 },
      { name: 'Express.js', icon: SiExpress, level: 85 },
      { name: 'REST APIs', icon: FaServer, level: 90 },
      { name: 'Authentication', icon: FaServer, level: 85 },
      { name: 'Serverless APIs', icon: FaServer, level: 75 },
    ],
  },
  {
    title: 'Databases',
    icon: FaDatabase,
    color: 'from-emerald-500 to-teal-500',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, level: 88 },
      { name: 'MySQL', icon: SiMysql, level: 82 },
      { name: 'PostgreSQL', icon: SiPostgresql, level: 80 },
      { name: 'Drizzle ORM', icon: FaDatabase, level: 75 },
    ],
  },
  {
    title: 'Languages',
    icon: FaCode,
    color: 'from-amber-500 to-orange-500',
    skills: [
      { name: 'JavaScript', icon: SiJavascript, level: 92 },
      { name: 'Python', icon: SiPython, level: 80 },
      { name: 'C#', icon: TbBrandCSharp, level: 70 },
      { name: 'SQL', icon: FaDatabase, level: 85 },
    ],
  },
  {
    title: 'Tools',
    icon: FaTools,
    color: 'from-pink-500 to-rose-500',
    skills: [
      { name: 'GitHub', icon: SiGithub, level: 90 },
      { name: 'Firebase', icon: SiFirebase, level: 82 },
      { name: 'Shopify', icon: SiShopify, level: 78 },
      { name: 'Vercel', icon: SiVercel, level: 85 },
      { name: 'Netlify', icon: SiNetlify, level: 80 },
      { name: 'Figma', icon: SiFigma, level: 75 },
    ],
  },
  {
    title: 'Other',
    icon: FaBrain,
    color: 'from-violet-500 to-fuchsia-500',
    skills: [
      { name: 'Digital Marketing', icon: FaTools, level: 75 },
      { name: 'Content Creation', icon: FaTools, level: 80 },
      { name: 'AI Tools', icon: FaBrain, level: 85 },
      { name: 'E-commerce Branding', icon: SiShopify, level: 82 },
    ],
  },
];
