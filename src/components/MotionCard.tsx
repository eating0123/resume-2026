import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function MotionCard({ href, children, className = '' }: Props) {
  return (
    <motion.a
      href={href}
      className={`transition-shadow duration-200 hover:shadow-xl ${className}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 },
      }}
      whileTap={{ scale: 0.99 }}
    >
      {children}
    </motion.a>
  );
}
