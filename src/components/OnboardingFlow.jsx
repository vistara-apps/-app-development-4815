import React, { useState } from 'react';
import { ArrowRight, Check, Zap, Clock, Target } from 'lucide-react';
import clsx from 'clsx';

export function OnboardingFlow({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0);
  const [userData, setUserData] = useState({
    farcasterId: '',
    preferences: {
      preferredDuration: 60,
      favoriteTypes: [],
      workSchedule: 'standard'
    },
    currentEnergy: 5
  });

  const steps = [
    {
      id: 'welcome',
      title: 'Welcome to HabitFlow',
      subtitle: 'Sync your habits with your energy, anytime, anywhere',
      component: WelcomeStep
    },
    {
      id: 'preferences',
      title: 'Customize Your Experience',
      subtitle: 'Tell us what works best for you',
      component: PreferencesStep
    },
    {
      id: 'energy',
      title: 'Current Energy Check',
      subtitle: 'How are you feeling right now?',
      component: EnergyStep
    }
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(userData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <div className="flex justify-center space-x-2 mb-6">
          {steps.map((_, index) => (
            <div
              key={index}
              className={clsx(
                'w-8 h-8 rounded-full flex items-center justify-center transition-colors',
                index <= currentStep ? 'bg-accent text-white' : 'bg-gray-200 text-gray-400'
              )}
            >
              {index < currentStep ? (
                <Check className="w-4 h-4" />
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>
          ))}
        </div>
        
        <h1 className="display-text text-primary mb-2">
          {steps[currentStep].title}
        </h1>
        <p className="body-text text-muted-fg">
          {steps[currentStep].subtitle}
        </p>
      </div>

      <div className="mb-8">
        <CurrentStepComponent 
          userData={userData}
          setUserData={setUserData}
        />
      </div>

      <div className="flex justify-between">
        {currentStep > 0 ? (
          <button
            onClick={handleBack}
            className="px-6 py-3 text-muted-fg hover:text-neutral-fg border border-gray-200 rounded-lg transition-colors"
          >
            Back
          </button>
        ) : (
          <div />
        )}
        
        <button
          onClick={handleNext}
          className="flex items-center space-x-2 px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors"
        >
          <span>{currentStep === steps.length - 1 ? 'Get Started' : 'Next'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function WelcomeStep({ userData, setUserData }) {
  return (
    <div className="space-y-6">
      <div className="bg-surface rounded-lg p-6 shadow-card">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <Zap className="w-8 h-8 text-accent" />
          </div>
          
          <div>
            <h3 className="frame-focus text-primary mb-2">
              Contextual Micro-Habits
            </h3>
            <p className="body-text text-muted-fg">
              Get 30-120 second habit suggestions that fit your current energy and activity
            </p>
          </div>
        </div>
      </div>
      
      <div className="space-y-4">
        <label className="block">
          <span className="caption-text text-neutral-fg mb-2 block">
            Farcaster ID (optional)
          </span>
          <input
            type="text"
            placeholder="@yourhandle"
            value={userData.farcasterId}
            onChange={(e) => setUserData(prev => ({
              ...prev,
              farcasterId: e.target.value
            }))}
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors"
          />
        </label>
      </div>
    </div>
  );
}

function PreferencesStep({ userData, setUserData }) {
  const habitTypes = [
    { id: 'mindfulness', label: 'Mindfulness', icon: '🧘' },
    { id: 'movement', label: 'Movement', icon: '🏃' },
    { id: 'focus', label: 'Focus', icon: '🎯' },
    { id: 'breathing', label: 'Breathing', icon: '💨' },
    { id: 'stretching', label: 'Stretching', icon: '🤸' },
    { id: 'hydration', label: 'Hydration', icon: '💧' }
  ];

  const durations = [
    { value: 30, label: '30 seconds' },
    { value: 60, label: '1 minute' },
    { value: 120, label: '2 minutes' }
  ];

  const toggleHabitType = (typeId) => {
    setUserData(prev => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        favoriteTypes: prev.preferences.favoriteTypes.includes(typeId)
          ? prev.preferences.favoriteTypes.filter(id => id !== typeId)
          : [...prev.preferences.favoriteTypes, typeId]
      }
    }));
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="frame-focus text-primary mb-4">Preferred Habit Types</h3>
        <div className="grid grid-cols-2 gap-3">
          {habitTypes.map(type => (
            <button
              key={type.id}
              onClick={() => toggleHabitType(type.id)}
              className={clsx(
                'flex items-center space-x-3 p-4 rounded-lg border-2 transition-all',
                userData.preferences.favoriteTypes.includes(type.id)
                  ? 'border-accent bg-accent/5'
                  : 'border-gray-200 hover:border-gray-300'
              )}
            >
              <span className="text-2xl">{type.icon}</span>
              <span className="caption-text font-medium">{type.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      <div>
        <h3 className="frame-focus text-primary mb-4">Preferred Duration</h3>
        <div className="space-y-2">
          {durations.map(duration => (
            <label key={duration.value} className="flex items-center space-x-3">
              <input
                type="radio"
                name="duration"
                value={duration.value}
                checked={userData.preferences.preferredDuration === duration.value}
                onChange={(e) => setUserData(prev => ({
                  ...prev,
                  preferences: {
                    ...prev.preferences,
                    preferredDuration: parseInt(e.target.value)
                  }
                }))}
                className="w-4 h-4 text-accent"
              />
              <span className="body-text">{duration.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

function EnergyStep({ userData, setUserData }) {
  const energyLevels = [
    { value: 1, label: 'Drained', emoji: '😴', color: 'text-red-500' },
    { value: 3, label: 'Low', emoji: '😐', color: 'text-orange-500' },
    { value: 5, label: 'Balanced', emoji: '😊', color: 'text-yellow-500' },
    { value: 7, label: 'Good', emoji: '😄', color: 'text-green-500' },
    { value: 9, label: 'Energized', emoji: '⚡', color: 'text-green-600' }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="body-text text-muted-fg mb-6">
          This helps us suggest the right habits for your current state
        </p>
      </div>
      
      <div className="space-y-3">
        {energyLevels.map(level => (
          <button
            key={level.value}
            onClick={() => setUserData(prev => ({
              ...prev,
              currentEnergy: level.value
            }))}
            className={clsx(
              'w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all',
              userData.currentEnergy === level.value
                ? 'border-accent bg-accent/5'
                : 'border-gray-200 hover:border-gray-300'
            )}
          >
            <div className="flex items-center space-x-4">
              <span className="text-2xl">{level.emoji}</span>
              <span className="frame-focus">{level.label}</span>
            </div>
            
            {userData.currentEnergy === level.value && (
              <Check className="w-5 h-5 text-accent" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}