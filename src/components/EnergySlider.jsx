import React from 'react';
import { Battery, Zap } from 'lucide-react';
import clsx from 'clsx';

export function EnergySlider({ value, onChange, className }) {
  const getEnergyLabel = (level) => {
    if (level >= 9) return 'Energized';
    if (level >= 7) return 'Focused';
    if (level >= 5) return 'Balanced';
    if (level >= 3) return 'Tired';
    return 'Drained';
  };

  const getEnergyColor = (level) => {
    if (level >= 7) return 'text-green-500';
    if (level >= 5) return 'text-yellow-500';
    if (level >= 3) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <div className={clsx('bg-surface rounded-lg p-6 shadow-card', className)}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Battery className="w-5 h-5 text-accent" />
          <span className="frame-focus text-primary">Energy Level</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Zap className={clsx('w-4 h-4', getEnergyColor(value))} />
          <span className={clsx('caption-text font-medium', getEnergyColor(value))}>
            {getEnergyLabel(value)}
          </span>
        </div>
      </div>
      
      <div className="space-y-4">
        <input
          type="range"
          min="1"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, #ef4444 0%, #f59e0b 30%, #eab308 50%, #22c55e 70%, #16a34a 100%)`
          }}
        />
        
        <div className="flex justify-between text-xs text-muted-fg">
          <span>Drained</span>
          <span>Balanced</span>
          <span>Energized</span>
        </div>
      </div>
      
      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}