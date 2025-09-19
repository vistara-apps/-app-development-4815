import React from 'react';
import { ThumbsUp, ThumbsDown, Meh, Clock, Target } from 'lucide-react';
import clsx from 'clsx';

export function FeedbackButtons({ onFeedback, className }) {
  const feedbackOptions = [
    {
      id: 'helpful',
      icon: ThumbsUp,
      label: 'Helpful',
      variant: 'positive',
      color: 'text-green-600 bg-green-50 hover:bg-green-100'
    },
    {
      id: 'neutral',
      icon: Meh,
      label: 'Okay',
      variant: 'neutral',
      color: 'text-yellow-600 bg-yellow-50 hover:bg-yellow-100'
    },
    {
      id: 'not-helpful',
      icon: ThumbsDown,
      label: 'Not Helpful',
      variant: 'negative',
      color: 'text-red-600 bg-red-50 hover:bg-red-100'
    },
    {
      id: 'wrong-time',
      icon: Clock,
      label: 'Wrong Time',
      variant: 'neutral',
      color: 'text-blue-600 bg-blue-50 hover:bg-blue-100'
    },
    {
      id: 'too-short',
      icon: Target,
      label: 'Too Short',
      variant: 'neutral',
      color: 'text-purple-600 bg-purple-50 hover:bg-purple-100'
    }
  ];

  return (
    <div className={clsx('bg-surface rounded-lg p-6 shadow-card', className)}>
      <h3 className="frame-focus text-primary mb-4 text-center">
        How was that habit?
      </h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {feedbackOptions.map((option) => {
          const Icon = option.icon;
          
          return (
            <button
              key={option.id}
              onClick={() => onFeedback(option.id)}
              className={clsx(
                'flex flex-col items-center justify-center p-4 rounded-lg transition-all duration-200 hover:scale-105',
                option.color
              )}
            >
              <Icon className="w-6 h-6 mb-2" />
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          );
        })}
      </div>
      
      <p className="text-xs text-muted-fg text-center mt-4">
        Your feedback helps us suggest better habits for you
      </p>
    </div>
  );
}