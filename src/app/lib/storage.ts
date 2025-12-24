import { PlanData, UserInput, FitnessPlan } from '../types/fitness';

export function savePlanToStorage(data: PlanData): void {
  try {
    localStorage.setItem('fitnessPlan', JSON.stringify(data, null, 2));
    console.log('✅ Plan saved to localStorage');
  } catch (error) {
    console.error('❌ Failed to save plan:', error);
  }
}

export function getPlanFromStorage(): PlanData | null {
  try {
    const saved = localStorage.getItem('fitnessPlan');
    return saved ? JSON.parse(saved) as PlanData : null;
  } catch (error) {
    console.error('❌ Failed to read plan from localStorage:', error);
    localStorage.removeItem('fitnessPlan'); // Clear corrupted data
    return null;
  }
}

export function clearPlanStorage(): void {
  localStorage.removeItem('fitnessPlan');
  console.log('🗑️ Plan cleared from localStorage');
}

export function saveUserInputToStorage(userInput: UserInput): void {
  localStorage.setItem('lastUserInput', JSON.stringify(userInput));
}

export function getUserInputFromStorage(): UserInput | null {
  try {
    const saved = localStorage.getItem('lastUserInput');
    return saved ? JSON.parse(saved) as UserInput : null;
  } catch {
    return null;
  }
}

// Auto-save user input while typing (optional enhancement)
export function autoSaveUserInput(userInput: UserInput): void {
  localStorage.setItem('draftUserInput', JSON.stringify(userInput));
}
