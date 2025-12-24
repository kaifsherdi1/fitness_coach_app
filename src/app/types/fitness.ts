export interface UserInput {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  goal: 'weight_loss' | 'muscle_gain' | 'general_fitness';
  level: 'beginner' | 'intermediate' | 'advanced';
  location: 'home' | 'gym' | 'outdoor';
  diet: 'vegetarian' | 'non_veg' | 'vegan' | 'keto';
  medical?: string;
}

export interface WorkoutDay {
  day: string;
  exercises: Array<{
    name: string;
    sets: number;
    reps: string;
    rest: string;
    equipment: string;
  }>;
}

export interface DietDay {
  day: string;
  meals: {
    breakfast: string;
    lunch: string;
    dinner: string;
    snack1: string;
    snack2: string;
  };
}

export interface FitnessPlan {
  workout_plan: WorkoutDay[];
  diet_plan: DietDay[];
  tips_motivation: string;
}
