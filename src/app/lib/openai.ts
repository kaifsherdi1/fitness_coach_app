import OpenAI from 'openai';
import { FitnessPlan } from '../types/fitness';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Mock function for demo purposes - replace with actual OpenAI call when API key is available
export async function generateFitnessPlan(userInput: any): Promise<any> {
  console.log('Generating mock fitness plan for:', userInput);

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  const mockPlan = {
    workout_plan: [
      {
        day: "Monday",
        exercises: [
          { name: "Push-ups", sets: 3, reps: "10-12", rest: "60s", equipment: "bodyweight" },
          { name: "Squats", sets: 3, reps: "15-20", rest: "90s", equipment: "bodyweight" },
          { name: "Plank", sets: 3, reps: "30-45s", rest: "60s", equipment: "bodyweight" }
        ]
      },
      {
        day: "Tuesday",
        exercises: [
          { name: "Rest Day", sets: 0, reps: "0", rest: "0", equipment: "none" }
        ]
      },
      {
        day: "Wednesday",
        exercises: [
          { name: "Pull-ups", sets: 3, reps: "6-8", rest: "90s", equipment: "bodyweight" },
          { name: "Lunges", sets: 3, reps: "10/leg", rest: "60s", equipment: "bodyweight" },
          { name: "Burpees", sets: 3, reps: "8-10", rest: "60s", equipment: "bodyweight" }
        ]
      },
      {
        day: "Thursday",
        exercises: [
          { name: "Rest Day", sets: 0, reps: "0", rest: "0", equipment: "none" }
        ]
      },
      {
        day: "Friday",
        exercises: [
          { name: "Dips", sets: 3, reps: "8-12", rest: "60s", equipment: "bodyweight" },
          { name: "Mountain Climbers", sets: 3, reps: "20/side", rest: "60s", equipment: "bodyweight" },
          { name: "Jumping Jacks", sets: 3, reps: "50", rest: "60s", equipment: "bodyweight" }
        ]
      },
      {
        day: "Saturday",
        exercises: [
          { name: "Rest Day", sets: 0, reps: "0", rest: "0", equipment: "none" }
        ]
      },
      {
        day: "Sunday",
        exercises: [
          { name: "Full Body Circuit", sets: 3, reps: "10-15 each", rest: "60s", equipment: "bodyweight" }
        ]
      }
    ],
    diet_plan: [
      {
        day: "Monday",
        meals: {
          breakfast: "Oatmeal with banana and almonds",
          lunch: "Grilled chicken salad with vegetables",
          dinner: "Fish with quinoa and broccoli",
          snack1: "Greek yogurt with berries",
          snack2: "Apple with peanut butter"
        }
      },
      {
        day: "Tuesday",
        meals: {
          breakfast: "Scrambled eggs with spinach",
          lunch: "Turkey wrap with veggies",
          dinner: "Grilled salmon with sweet potato",
          snack1: "Protein shake",
          snack2: "Carrot sticks with hummus"
        }
      },
      {
        day: "Wednesday",
        meals: {
          breakfast: "Smoothie with spinach, banana, and protein powder",
          lunch: "Quinoa bowl with chicken and vegetables",
          dinner: "Lean beef stir-fry with brown rice",
          snack1: "Cottage cheese",
          snack2: "Mixed nuts"
        }
      },
      {
        day: "Thursday",
        meals: {
          breakfast: "Whole grain toast with avocado",
          lunch: "Tuna salad with mixed greens",
          dinner: "Chicken breast with roasted vegetables",
          snack1: "Greek yogurt",
          snack2: "Banana"
        }
      },
      {
        day: "Friday",
        meals: {
          breakfast: "Egg muffins with vegetables",
          lunch: "Grilled chicken with couscous",
          dinner: "Baked cod with quinoa",
          snack1: "Protein bar",
          snack2: "Orange"
        }
      },
      {
        day: "Saturday",
        meals: {
          breakfast: "Pancakes with fruit",
          lunch: "Turkey burger with salad",
          dinner: "Grilled steak with vegetables",
          snack1: "Cheese and crackers",
          snack2: "Yogurt"
        }
      },
      {
        day: "Sunday",
        meals: {
          breakfast: "Omelette with veggies",
          lunch: "Salmon salad",
          dinner: "Roast chicken with potatoes",
          snack1: "Trail mix",
          snack2: "Apple"
        }
      }
    ],
    tips_motivation: "Stay consistent with your workouts and nutrition. Remember that progress takes time. Celebrate small victories and stay hydrated throughout your fitness journey!"
  };

  return mockPlan;
}
