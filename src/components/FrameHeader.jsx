import React from 'react';
import { User, Settings, Zap } from 'lucide-react';
import clsx from 'clsx';

export function FrameHeader({ 
  user, 
  variant = 'withTitle', 
  onEnergyUpdate,
  className 
}) {
  const getEnergyIcon = (level) => {
    if (level >= 8) return '⚡';
    if (level >= 6) return '🔋';
    if (level >= 4) return '🟡';
    return '🔴';
  };

  return (
    <header className={clsx(
      'flex items-center justify-between mb-6',
      className
    )}>
      <div className="flex items-center space-x-3">
        {variant === 'withAvatar' && user && (
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        )}
        
        <div>
          <h1 className="display-text text-primary">HabitFlow</h1>
          {variant === 'withTitle' && (
            <p className="caption-text text-muted-fg">
              Sync your habits with your energy
            </p>
          )}
          {variant === 'withAvatar' && user && (
            <p className="caption-text text-muted-fg">
              Welcome back, {user.farcasterId || 'User'}
            </p>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        {user && (
          <div className="flex items-center space-x-1 px-3 py-2 bg-surface rounded-lg shadow-card">
            <Zap className="w-4 h-4 text-accent" />
            <span className="caption-text text-neutral-fg">
              {getEnergyIcon(user.currentEnergy || 5)}
            </span>
          </div>
        )}
        
        <button className="p-2 text-muted-fg hover:text-neutral-fg transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}