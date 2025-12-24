import React from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function GlassCard({ children, className, delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={twMerge(
        "relative overflow-hidden rounded-[32px] border border-white/40 bg-white/60 p-6 shadow-xl backdrop-blur-xl",
        "dark:border-white/10 dark:bg-black/40",
        className
      )}
    >
      {/* Glossy reflection effect */}
      <div className="pointer-events-none absolute -inset-full top-0 block -rotate-45 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-20" />
      {children}
    </motion.div>
  );
}
