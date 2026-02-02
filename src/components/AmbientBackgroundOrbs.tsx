import { motion } from 'framer-motion';

const SAGE = 'rgba(178, 172, 136, 0.14)'; // #B2AC88, very low opacity

const ORBS = [
  { size: 380, left: '15%', top: '20%', x: [0, 28, -22, 12, 0], y: [0, -18, 24, -10, 0], duration: 24 },
  { size: 420, left: '55%', top: '50%', x: [0, -20, 25, -14, 0], y: [0, 15, -22, 8, 0], duration: 28 },
  { size: 340, left: '35%', top: '70%', x: [0, 22, -26, 10, 0], y: [0, -14, 20, -8, 0], duration: 26 },
];

export default function AmbientBackgroundOrbs() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: -10 }}
      aria-hidden="true"
    >
      {ORBS.map((orb, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full will-change-transform"
          style={{
            width: orb.size,
            height: orb.size,
            left: orb.left,
            top: orb.top,
            background: SAGE,
            filter: 'blur(120px)',
          }}
          animate={{
            x: orb.x,
            y: orb.y,
            scale: [1, 1.06, 1],
          }}
          transition={{
            x: { duration: orb.duration, repeat: Infinity, ease: 'easeInOut' },
            y: { duration: orb.duration + 1, repeat: Infinity, ease: 'easeInOut' },
            scale: { duration: 10 + i * 2, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
      ))}
    </div>
  );
}
