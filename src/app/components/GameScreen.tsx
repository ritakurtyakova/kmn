import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassCard } from './ui/GlassCard';
import canvasConfetti from 'canvas-confetti';
import { RefreshCcw } from 'lucide-react';

type Choice = 'rock' | 'paper' | 'scissors';
type GameResult = 'win' | 'lose' | 'draw' | null;

const CHOICES: { id: Choice; emoji: string; beats: Choice }[] = [
  { id: 'rock', emoji: '🪨', beats: 'scissors' },
  { id: 'scissors', emoji: '✂️', beats: 'paper' },
  { id: 'paper', emoji: '📄', beats: 'rock' },
];

export function GameScreen() {
  const [playerChoice, setPlayerChoice] = useState<Choice | null>(null);
  const [computerChoice, setComputerChoice] = useState<Choice | null>(null);
  const [result, setResult] = useState<GameResult>(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const [isChoosing, setIsChoosing] = useState(false);

  const handleChoice = (choice: Choice) => {
    if (isChoosing || playerChoice) return;
    setIsChoosing(true);
    setPlayerChoice(choice);

    // Simulate computer thinking
    setTimeout(() => {
      const randomChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)].id;
      setComputerChoice(randomChoice);
      determineWinner(choice, randomChoice);
      setIsChoosing(false);
    }, 1500);
  };

  const determineWinner = (player: Choice, computer: Choice) => {
    let res: GameResult = 'draw';
    if (player === computer) {
      res = 'draw';
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'scissors' && computer === 'paper') ||
      (player === 'paper' && computer === 'rock')
    ) {
      res = 'win';
      setScore(s => ({ ...s, player: s.player + 1 }));
      canvasConfetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } else {
      res = 'lose';
      setScore(s => ({ ...s, computer: s.computer + 1 }));
    }
    setResult(res);
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult(null);
  };

  return (
    <div className="flex h-full flex-col justify-between p-6 pb-32">
      {/* Score Header */}
      <GlassCard className="mx-auto flex w-full max-w-xs justify-between px-6 py-3">
        <div className="text-center">
          <div className="text-xs font-medium text-muted-foreground uppercase">Игрок</div>
          <div className="text-2xl font-bold text-primary">{score.player}</div>
        </div>
        <div className="text-center">
          <div className="text-xs font-medium text-muted-foreground uppercase">Телефон</div>
          <div className="text-2xl font-bold text-purple-500">{score.computer}</div>
        </div>
      </GlassCard>

      {/* Battle Area */}
      <div className="relative flex flex-1 flex-col items-center justify-center gap-8 py-8">
        
        {/* Computer Choice (Top) */}
        <div className="relative flex h-32 w-32 items-center justify-center">
             <AnimatePresence mode='wait'>
                {!playerChoice ? (
                   <motion.div 
                     key="waiting"
                     initial={{ opacity: 0 }} 
                     animate={{ opacity: 0.5 }} 
                     className="text-6xl grayscale opacity-20"
                   >
                     📱
                   </motion.div>
                ) : !computerChoice ? (
                   <motion.div
                     key="thinking"
                     animate={{ rotate: 360 }}
                     transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                     className="h-16 w-16 rounded-full border-4 border-dashed border-white/50"
                   />
                ) : (
                   <motion.div
                     key="revealed"
                     initial={{ rotateX: 90, opacity: 0 }}
                     animate={{ rotateX: 0, opacity: 1 }}
                     transition={{ type: "spring" }}
                     className="flex h-32 w-32 items-center justify-center rounded-[32px] bg-white/20 text-6xl shadow-xl backdrop-blur-xl"
                   >
                     {CHOICES.find(c => c.id === computerChoice)?.emoji}
                   </motion.div>
                )}
             </AnimatePresence>
        </div>

        {/* VS Indicator */}
        <div className="text-2xl font-bold italic text-white/50">VS</div>

        {/* Player Choice Display (When Selected) */}
        <div className="relative h-32 w-32">
             {playerChoice && (
                <motion.div
                    layoutId={`card-${playerChoice}`}
                    className="flex h-full w-full items-center justify-center rounded-[32px] bg-white/20 text-6xl shadow-xl backdrop-blur-xl"
                >
                    {CHOICES.find(c => c.id === playerChoice)?.emoji}
                </motion.div>
             )}
        </div>
      </div>

      {/* Result Banner */}
      <AnimatePresence>
        {result && (
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 50, opacity: 0 }}
                className="absolute inset-x-0 top-1/2 z-20 -translate-y-1/2 text-center"
            >
                <div className="bg-white/90 py-4 backdrop-blur-md shadow-2xl dark:bg-black/80">
                    <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                        {result === 'win' ? 'Победа!' : result === 'lose' ? 'Поражение!' : 'Ничья!'}
                    </h2>
                </div>
            </motion.div>
        )}
      </AnimatePresence>

      {/* Controls / Selection */}
      <div className="mb-20">
         {!playerChoice ? (
             <div className="grid grid-cols-3 gap-4">
                 {CHOICES.map((choice, index) => (
                     <motion.button
                        key={choice.id}
                        layoutId={`card-${choice.id}`}
                        onClick={() => handleChoice(choice.id)}
                        whileTap={{ scale: 0.9 }}
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="aspect-square flex flex-col items-center justify-center gap-2 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 shadow-lg hover:bg-white/30"
                     >
                         <span className="text-4xl">{choice.emoji}</span>
                     </motion.button>
                 ))}
             </div>
         ) : result ? (
             <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={resetGame}
                className="mx-auto flex items-center justify-center gap-2 rounded-full bg-white/20 px-8 py-4 font-semibold text-white backdrop-blur-md hover:bg-white/30"
             >
                 <RefreshCcw className="h-5 w-5" /> Сыграть снова
             </motion.button>
         ) : (
            <div className="h-24" /> // Spacer
         )}
      </div>
    </div>
  );
}
