export const mockUser = {
  id: 1,
  farcasterId: 'user123',
  energyProfile: {
    morningPeak: 8,
    afternoonDip: 4,
    eveningRecovery: 6
  },
  preferences: {
    preferredDuration: 60,
    favoriteTypes: ['mindfulness', 'breathing'],
    workSchedule: 'standard'
  },
  currentEnergy: 5,
  createdAt: new Date().toISOString()
};

export const mockHabits = [
  {
    id: 1,
    name: 'Box Breathing',
    description: 'Take 4 deep breaths using the 4-4-4-4 pattern to center yourself and reduce stress.',
    durationSeconds: 60,
    type: 'breathing',
    efficacyScore: 0.85
  },
  {
    id: 2,
    name: 'Desk Stretch',
    description: 'Quick shoulder and neck stretches to release tension from computer work.',
    durationSeconds: 90,
    type: 'stretching',
    efficacyScore: 0.78
  },
  {
    id: 3,
    name: 'Focus Sprint',
    description: 'Set a 2-minute timer and tackle one small task with complete focus.',
    durationSeconds: 120,
    type: 'focus',
    efficacyScore: 0.82
  },
  {
    id: 4,
    name: 'Mindful Moment',
    description: 'Notice 3 things you can see, 2 you can hear, and 1 you can feel right now.',
    durationSeconds: 45,
    type: 'mindfulness',
    efficacyScore: 0.76
  },
  {
    id: 5,
    name: 'Water Break',
    description: 'Drink a full glass of water slowly and mindfully.',
    durationSeconds: 30,
    type: 'hydration',
    efficacyScore: 0.65
  },
  {
    id: 6,
    name: 'Power Pose',
    description: 'Stand tall with hands on hips for 2 minutes to boost confidence and energy.',
    durationSeconds: 120,
    type: 'movement',
    efficacyScore: 0.73
  },
  {
    id: 7,
    name: 'Gratitude Pause',
    description: 'Think of one thing you\'re grateful for right now and why.',
    durationSeconds: 30,
    type: 'mindfulness',
    efficacyScore: 0.71
  },
  {
    id: 8,
    name: 'Eye Rest',
    description: 'Look away from screens and focus on something 20 feet away for 20 seconds.',
    durationSeconds: 30,
    type: 'focus',
    efficacyScore: 0.68
  }
];

export const mockHabitSessions = [
  {
    id: 1,
    userId: 1,
    habitId: 1,
    habitType: 'breathing',
    startTime: '2024-01-15T10:30:00Z',
    endTime: '2024-01-15T10:31:00Z',
    energyBefore: 4,
    energyAfter: 6,
    feedback: 'helpful',
    contextSnapshot: {
      timeOfDay: 'morning',
      currentActivity: 'work'
    }
  },
  {
    id: 2,
    userId: 1,
    habitId: 4,
    habitType: 'mindfulness',
    startTime: '2024-01-15T14:15:00Z',
    endTime: '2024-01-15T14:16:00Z',
    energyBefore: 3,
    energyAfter: 5,
    feedback: 'helpful',
    contextSnapshot: {
      timeOfDay: 'afternoon',
      currentActivity: 'break'
    }
  }
];