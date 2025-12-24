import React from 'react';
import { GlassCard } from './ui/GlassCard';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function RulesScreen() {
  const rules = [
    { winner: '🪨', loser: '✂️', text: 'Камень ломает ножницы' },
    { winner: '✂️', loser: '📄', text: 'Ножницы режут бумагу' },
    { winner: '📄', loser: '🪨', text: 'Бумага накрывает камень' },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 pb-32">
      <h1 className="mb-8 text-3xl font-bold text-white">Правила игры</h1>
      
      <div className="space-y-4">
        {rules.map((rule, i) => (
          <GlassCard key={i} delay={i * 0.1} className="flex items-center justify-between p-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl">{rule.winner}</span>
              <div className="flex flex-col items-center">
                 <span className="text-xs text-muted-foreground">побеждает</span>
                 <ArrowRight className="h-4 w-4 text-white/50" />
              </div>
              <span className="text-4xl grayscale opacity-50">{rule.loser}</span>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard delay={0.4} className="mt-8">
        <h3 className="mb-2 text-lg font-semibold text-primary">Как играть</h3>
        <p className="text-sm text-muted-foreground">
          Выберите один из трех знаков. Телефон выберет свой знак случайно. 
          Побеждает тот, чей знак сильнее по правилам выше.
        </p>
      </GlassCard>
    </div>
  );
}
