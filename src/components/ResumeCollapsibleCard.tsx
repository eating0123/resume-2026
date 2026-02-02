import { motion, AnimatePresence } from 'framer-motion';
import { useState, type ReactNode } from 'react';

interface Props {
  title: string;
  badgeLabel: string;
  clickToView: string;
  children: ReactNode;
}

export default function ResumeCollapsibleCard({ title, badgeLabel, clickToView, children }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      layout
      className="cursor-pointer overflow-hidden rounded-xl border border-[var(--border-color)] bg-white/60 shadow-sm backdrop-blur-md transition-all duration-200 hover:shadow-md dark:bg-zinc-800/60 dark:border-[var(--border-color)]"
      whileHover={{ scale: 1.01 }}
      onClick={() => setIsOpen((o) => !o)}
    >
      <motion.div layout className="px-4 py-3" style={{ minHeight: '5rem' }}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="font-medium text-[var(--text-primary)]">{title}</h3>
            <p className="text-xs text-[var(--text-secondary)]">{badgeLabel}</p>
          </div>
          <motion.span
            className="flex-shrink-0 text-[var(--text-secondary)]"
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </motion.span>
        </div>
        {!isOpen && (
          <p className="mt-1 text-xs text-[var(--text-secondary)]">{clickToView}</p>
        )}
      </motion.div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="expandable"
            layout
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden border-t border-[var(--border-color)]"
          >
            <div className="px-4 py-2 text-sm">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
