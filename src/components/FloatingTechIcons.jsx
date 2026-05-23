import { motion } from 'framer-motion';
import { SiReact, SiNodedotjs, SiPython, SiMongodb } from 'react-icons/si';

const icons = [
  { Icon: SiReact, color: '#61DAFB', top: '15%', left: '8%', delay: 0 },
  { Icon: SiNodedotjs, color: '#339933', top: '25%', right: '10%', delay: 0.5 },
  { Icon: SiPython, color: '#3776AB', bottom: '30%', left: '5%', delay: 1 },
  { Icon: SiMongodb, color: '#47A248', bottom: '20%', right: '8%', delay: 1.5 },
];

export default function FloatingTechIcons() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden hidden lg:block" aria-hidden="true">
      {icons.map(({ Icon, color, top, left, right, bottom, delay }, i) => (
        <motion.div
          key={i}
          className="absolute glass rounded-2xl p-4 opacity-30"
          style={{ top, left, right, bottom }}
          animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
        >
          <Icon size={28} style={{ color }} />
        </motion.div>
      ))}
    </div>
  );
}
