export class HabitSuggestionEngine {
  static getSuggestion(energyLevel, preferences = {}, previousSessions = []) {
    const { mockHabits } = require('../data/mockData');
    
    // Filter habits based on energy level
    let suitableHabits = mockHabits.filter(habit => {
      // High energy (7-10): All habits suitable
      if (energyLevel >= 7) return true;
      
      // Medium energy (4-6): Exclude high-intensity habits
      if (energyLevel >= 4) {
        return !['movement', 'exercise'].includes(habit.type);
      }
      
      // Low energy (1-3): Only gentle habits
      return ['breathing', 'mindfulness', 'hydration'].includes(habit.type);
    });
    
    // Filter by user preferences
    if (preferences.favoriteTypes && preferences.favoriteTypes.length > 0) {
      const preferredHabits = suitableHabits.filter(habit => 
        preferences.favoriteTypes.includes(habit.type)
      );
      
      // Use preferred habits if available, otherwise fall back to all suitable
      if (preferredHabits.length > 0) {
        suitableHabits = preferredHabits;
      }
    }
    
    // Filter by preferred duration
    if (preferences.preferredDuration) {
      suitableHabits = suitableHabits.filter(habit => 
        habit.durationSeconds <= preferences.preferredDuration + 30 &&
        habit.durationSeconds >= preferences.preferredDuration - 30
      );
    }
    
    // Avoid recently suggested habits
    const recentHabitIds = previousSessions
      .slice(-5)
      .map(session => session.habitId);
    
    const novelHabits = suitableHabits.filter(habit => 
      !recentHabitIds.includes(habit.id)
    );
    
    // Use novel habits if available, otherwise any suitable habit
    const finalHabits = novelHabits.length > 0 ? novelHabits : suitableHabits;
    
    if (finalHabits.length === 0) {
      return mockHabits[0]; // Fallback to first habit
    }
    
    // Weight habits by efficacy score and randomize
    const weighted = finalHabits.map(habit => ({
      ...habit,
      weight: (habit.efficacyScore || 0.5) + Math.random() * 0.3
    }));
    
    weighted.sort((a, b) => b.weight - a.weight);
    
    return weighted[0];
  }
  
  static getContextualTriggers(timeOfDay, dayOfWeek) {
    const triggers = {
      morning: ['hydration', 'breathing', 'movement'],
      afternoon: ['focus', 'stretching', 'mindfulness'],
      evening: ['breathing', 'mindfulness', 'reflection']
    };
    
    const hour = new Date().getHours();
    
    if (hour < 12) return triggers.morning;
    if (hour < 17) return triggers.afternoon;
    return triggers.evening;
  }
}