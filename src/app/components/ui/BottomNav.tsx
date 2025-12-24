import React from 'react';
import { Gamepad2, BookOpen, User } from 'lucide-react';
import { GlassButton } from './GlassButton';

interface BottomNavProps {
  currentScreen: 'menu' | 'game' | 'rules' | 'about';
  onNavigate: (screen: 'menu' | 'game' | 'rules' | 'about') => void;
}

export function BottomNav({ currentScreen, onNavigate }: BottomNavProps) {
  // Only show nav if not in active game? The prompt implies "Persistent status bar integration" and "Bottom navigation bar" on Main Menu.
  // But usually bottom nav is persistent. Let's make it persistent but unobtrusive.
  
  const navItems = [
    { id: 'menu', icon: Gamepad2, label: 'Играть' },
    { id: 'rules', icon: BookOpen, label: 'Правила' },
    { id: 'about', icon: User, label: 'Авторы' },
  ] as const;

  return (
    <div className="absolute bottom-8 left-0 right-0 z-50 flex justify-center px-4">
      <div className="flex items-center gap-2 rounded-[32px] border border-white/30 bg-white/30 p-2 shadow-2xl backdrop-blur-2xl dark:bg-black/30">
        {navItems.map((item) => (
          <GlassButton
            key={item.id}
            variant={currentScreen === item.id ? 'primary' : 'ghost'}
            onClick={() => onNavigate(item.id)}
            className={`h-12 w-12 !rounded-full !p-0 ${
              currentScreen === item.id ? 'shadow-lg ring-2 ring-white/50' : ''
            }`}
            aria-label={item.label}
          >
            <item.icon className="h-6 w-6" />
          </GlassButton>
        ))}
      </div>
    </div>
  );
}
