import React, { useState, useEffect } from 'react';
import { FrameHeader } from './components/FrameHeader';
import { HabitCard } from './components/HabitCard';
import { EnergySlider } from './components/EnergySlider';
import { FeedbackButtons } from './components/FeedbackButtons';
import { NotificationBanner } from './components/NotificationBanner';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HabitSuggestionEngine } from './utils/habitSuggestionEngine';
import { mockUser, mockHabits } from './data/mockData';

function App() {
  const [user, setUser] = useState(null);
  const [currentHabit, setCurrentHabit] = useState(null);
  const [currentEnergyLevel, setCurrentEnergyLevel] = useState(5);
  const [showFeedback, setShowFeedback] = useState(false);
  const [habitSessions, setHabitSessions] = useState([]);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Load user data from localStorage if available
    const savedUser = localStorage.getItem('habitflow-user');
    const savedSessions = localStorage.getItem('habitflow-sessions');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setShowOnboarding(false);
    }
    
    if (savedSessions) {
      setHabitSessions(JSON.parse(savedSessions));
    }
  }, []);

  useEffect(() => {
    // Auto-suggest habits based on energy level and time
    if (user && !currentHabit) {
      const suggestion = HabitSuggestionEngine.getSuggestion(
        currentEnergyLevel,
        user.preferences,
        habitSessions
      );
      
      if (suggestion && Math.random() > 0.7) { // 30% chance to show suggestion
        setCurrentHabit(suggestion);
        setNotification({
          type: 'informational',
          message: 'Perfect timing for a quick habit boost!'
        });
        
        setTimeout(() => setNotification(null), 3000);
      }
    }
  }, [currentEnergyLevel, user, currentHabit, habitSessions]);

  const handleCompleteOnboarding = (userData) => {
    const newUser = { ...mockUser, ...userData, id: Date.now() };
    setUser(newUser);
    setShowOnboarding(false);
    localStorage.setItem('habitflow-user', JSON.stringify(newUser));
  };

  const handleAcceptHabit = () => {
    if (currentHabit) {
      const session = {
        id: Date.now(),
        userId: user.id,
        habitId: currentHabit.id,
        habitType: currentHabit.type,
        startTime: new Date().toISOString(),
        energyBefore: currentEnergyLevel,
        status: 'active'
      };
      
      setHabitSessions(prev => [...prev, session]);
      setShowFeedback(true);
      
      // Simulate habit completion
      setTimeout(() => {
        const completedSession = {
          ...session,
          endTime: new Date().toISOString(),
          status: 'completed'
        };
        
        setHabitSessions(prev => 
          prev.map(s => s.id === session.id ? completedSession : s)
        );
      }, currentHabit.durationSeconds * 1000);
    }
  };

  const handleSkipHabit = () => {
    if (currentHabit) {
      const session = {
        id: Date.now(),
        userId: user.id,
        habitId: currentHabit.id,
        habitType: currentHabit.type,
        startTime: new Date().toISOString(),
        energyBefore: currentEnergyLevel,
        status: 'skipped'
      };
      
      setHabitSessions(prev => [...prev, session]);
    }
    
    setCurrentHabit(null);
    setShowFeedback(false);
  };

  const handleFeedback = (feedback) => {
    const lastSession = habitSessions[habitSessions.length - 1];
    if (lastSession) {
      const updatedSession = {
        ...lastSession,
        feedback: feedback,
        energyAfter: currentEnergyLevel
      };
      
      setHabitSessions(prev => 
        prev.map(s => s.id === lastSession.id ? updatedSession : s)
      );
      
      localStorage.setItem('habitflow-sessions', JSON.stringify(
        habitSessions.map(s => s.id === lastSession.id ? updatedSession : s)
      ));
    }
    
    setShowFeedback(false);
    setCurrentHabit(null);
    
    setNotification({
      type: 'positive',
      message: 'Thanks for the feedback! Your habits are getting smarter.'
    });
    
    setTimeout(() => setNotification(null), 3000);
  };

  const handleNewHabitRequest = () => {
    const suggestion = HabitSuggestionEngine.getSuggestion(
      currentEnergyLevel,
      user?.preferences || {},
      habitSessions
    );
    setCurrentHabit(suggestion);
  };

  if (showOnboarding) {
    return (
      <div className="min-h-screen bg-bg">
        <OnboardingFlow onComplete={handleCompleteOnboarding} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-md mx-auto px-4 py-6">
        <FrameHeader 
          user={user}
          variant="withAvatar"
          onEnergyUpdate={setCurrentEnergyLevel}
        />
        
        {notification && (
          <NotificationBanner 
            type={notification.type}
            message={notification.message}
            onDismiss={() => setNotification(null)}
          />
        )}
        
        <div className="space-y-6">
          <EnergySlider 
            value={currentEnergyLevel}
            onChange={setCurrentEnergyLevel}
          />
          
          {currentHabit ? (
            <div className="space-y-4">
              <HabitCard 
                habit={currentHabit}
                variant="suggested"
                onAccept={handleAcceptHabit}
                onSkip={handleSkipHabit}
              />
              
              {showFeedback && (
                <FeedbackButtons 
                  onFeedback={handleFeedback}
                  className="animate-slide-up"
                />
              )}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="space-y-4">
                <div className="text-muted-fg body-text">
                  No habit suggestions right now. How are you feeling?
                </div>
                <button
                  onClick={handleNewHabitRequest}
                  className="px-6 py-3 bg-accent text-white rounded-lg font-medium hover:bg-accent/90 transition-colors"
                >
                  Get a habit suggestion
                </button>
              </div>
            </div>
          )}
          
          {habitSessions.length > 0 && (
            <div className="bg-surface rounded-lg p-4 shadow-card">
              <h3 className="frame-focus mb-3">Recent Activity</h3>
              <div className="space-y-2">
                {habitSessions.slice(-3).reverse().map(session => (
                  <div key={session.id} className="flex justify-between items-center">
                    <span className="caption-text text-neutral-fg">
                      {mockHabits.find(h => h.id === session.habitId)?.name || 'Unknown Habit'}
                    </span>
                    <span className={`caption-text ${
                      session.status === 'completed' ? 'text-green-600' :
                      session.status === 'skipped' ? 'text-orange-500' :
                      'text-blue-500'
                    }`}>
                      {session.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;