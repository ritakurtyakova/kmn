import React from 'react';
import { motion } from 'motion/react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
}

export function GlassButton({ 
  children, 
  className, 
  variant = 'primary', 
  fullWidth = false,
  ...props 
}: GlassButtonProps) {
  const baseStyles = "relative flex items-center justify-center rounded-[24px] px-8 py-4 font-medium transition-all duration-300 outline-none select-none";
  
  const variants = {
    primary: "bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 active:scale-95",
    secondary: "bg-white/40 border border-white/50 text-foreground hover:bg-white/60 backdrop-blur-md active:scale-95",
    ghost: "bg-transparent hover:bg-white/20 text-foreground active:scale-95"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{ scale: 1.02 }}
      className={twMerge(
        baseStyles,
        variants[variant],
        fullWidth ? "w-full" : "",
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
}
