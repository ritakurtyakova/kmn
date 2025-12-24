import React from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { GlassCard } from './ui/GlassCard';
import { GlassButton } from './ui/GlassButton';

interface MainMenuProps {
  onStart: () => void;
}

export function MainMenu({ onStart }: MainMenuProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center p-6 pb-32 text-center">
      <GlassCard className="flex w-full max-w-sm flex-col items-center gap-8 py-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "backOut" }}
          className="relative"
        >
          {/* Animated Icons */}
          <div className="flex gap-4">
             <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
               className="text-6xl"
             >
               🪨
             </motion.div>
             <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
               className="text-6xl"
             >
               ✂️
             </motion.div>
             <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
               className="text-6xl"
             >
               📄
             </motion.div>
          </div>
        </motion.div>

        <div className="space-y-2">
          <h1 className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-4xl font-bold text-transparent">
            Камень
            <br />
            Ножницы
            <br />
            Бумага
          </h1>
          <p className="text-muted-foreground">Классическая игра в новом формате</p>
        </div>

        <GlassButton onClick={onStart} className="w-full max-w-[200px] text-lg" fullWidth>
          <Play className="mr-2 h-5 w-5" /> Начать игру
        </GlassButton>
      </GlassCard>
    </div>
  );
}
