import React from 'react';
import { GlassCard } from './ui/GlassCard';

export function AboutScreen() {
  return (
    <div className="flex h-full flex-col items-center p-6 pt-12 pb-32">
      <GlassCard className="w-full max-w-sm text-center">
        <h2 className="mb-6 text-2xl font-bold">О разработчиках</h2>
        
        <div className="mb-6 flex justify-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/20 bg-gradient-to-br from-pink-400 to-purple-500 text-4xl shadow-xl">
            🎓
          </div>
        </div>

        <div className="space-y-2 mb-6">
          <h3 className="text-xl font-bold">Куртякова Маргарита</h3>
          <h3 className="text-xl font-bold">Разумова Алина</h3>
        </div>
        
        <p className="text-sm font-medium text-muted-foreground">
          Студентки группы ОИСТ-32
        </p>

        <div className="mt-8 border-t border-white/10 pt-4">
           <div className="text-xs text-muted-foreground">Версия 1.0.0 (2026)</div>
        </div>
      </GlassCard>
    </div>
  );
}
