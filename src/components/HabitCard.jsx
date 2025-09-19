import React, { useState } from 'react';
import { Clock, CheckCircle, X, Play } from 'lucide-react';
import clsx from 'clsx';

export function HabitCard({ 
  habit, 
  variant = 'suggested', 
  onAccept, 
  onSkip,
  className 
}) {
  const [isActive, setIsActive] = useState(false);

  const handleAccept = () => {
    setIsActive(true);
    onAccept?.();
    
    // Simulate habit completion
    setTimeout(() => {
      setIsActive(false);
    }, habit.durationSeconds * 1000);
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'suggested':
        return 'bg-surface border-2 border-accent/20 shadow-card';
      case 'active':
        return 'bg-accent/5 border-2 border-accent shadow-overlay';
      case 'completed':
        return 'bg-green-50 border-2 border-green-200 shadow-card';
      default:
        return 'bg-surface border border-gray-200 shadow-card';
    }
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  };

  return (
    <div className={clsx(
      'rounded-lg p-6 transition-all duration-200',
      getVariantStyles(),
      isActive && 'scale-105',
      className
    )}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="frame-focus text-primary mb-2">
            {habit.name}
          </h3>
          <p className="body-text text-muted-fg mb-3">
            {habit.description}
          </p>
          
          <div className="flex items-center space-x-4 text-sm text-muted-fg">
            <div className="flex items-center space-x-1">
              <Clock className="w-4 h-4" />
              <span>{formatDuration(habit.durationSeconds)}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-accent"></span>
              <span className="capitalize">{habit.type}</span>
            </div>
          </div>
        </div>
        
        {variant === 'completed' && (
          <CheckCircle className="w-6 h-6 text-green-500" />
        )}
      </div>
      
      {variant === 'suggested' && !isActive && (
        <div className="flex space-x-3">
          <button
            onClick={handleAccept}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors"
          >
            <Play className="w-4 h-4" />
            <span>Do It Now</span>
          </button>
          
          <button
            onClick={onSkip}
            className="px-4 py-3 text-muted-fg hover:text-neutral-fg border border-gray-200 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      
      {isActive && (
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-accent/10 text-accent rounded-lg">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span className="caption-text font-medium">In Progress...</span>
          </div>
        </div>
      )}
    </div>
  );
}