export const onboardingRoutes = {
  tally: '/onboarding/tally',
  tweaks: '/onboarding/tweaks',
  voiceToken: '/voice/token',
} as const;

export const dailyGoalGrams = 30;

export const tallySaidLength = { min: 3, max: 600 } as const;
