import React, { useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { GameScreen } from './components/GameScreen';
import { RulesScreen } from './components/RulesScreen';
import { AboutScreen } from './components/AboutScreen';
import { BottomNav } from './components/ui/BottomNav';
import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [screen, setScreen] = useState<'menu' | 'game' | 'rules' | 'about'>('menu');

  // Background Gradient Animation
  // We use a fixed full-screen background with a subtle animated gradient
  // Fixed imports by ensuring framer-motion is installed

  
  return (
    <div className="relative h-screen w-full overflow-hidden bg-background font-sans text-foreground">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#E0C3FC] via-[#8EC5FC] to-[#E0C3FC] bg-[length:400%_400%]" 
           style={{ animation: 'gradient 15s ease infinite' }}>
           <div className="absolute inset-0 bg-white/30 backdrop-blur-[100px]" /> {/* Frosted overlay */}
           
           {/* Floating Orbs for extra depth */}
           <motion.div 
             animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
             transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
             className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-purple-400/30 blur-3xl"
           />
           <motion.div 
             animate={{ x: [0, -100, 0], y: [0, 100, 0] }}
             transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
             className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-blue-400/30 blur-3xl"
           />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 h-full w-full max-w-md mx-auto shadow-2xl overflow-hidden bg-white/5 md:rounded-[40px] md:border md:border-white/20 md:h-[852px] md:my-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.3 }}
            className="h-full w-full"
          >
            {screen === 'menu' && <MainMenu onStart={() => setScreen('game')} />}
            {screen === 'game' && <GameScreen />}
            {screen === 'rules' && <RulesScreen />}
            {screen === 'about' && <AboutScreen />}
          </motion.div>
        </AnimatePresence>

        {/* Persistent Bottom Navigation */}
        <BottomNav currentScreen={screen} onNavigate={setScreen} />
      </div>
      
      {/* Global Styles for Gradient Animation */}
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
      `}</style>
    </div>
  );
}
