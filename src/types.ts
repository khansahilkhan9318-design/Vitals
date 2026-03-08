import { Type } from "@google/genai";

export interface UserProfile {
  age: number;
  gender: string;
  height: number;
  weight: number;
  bmi: number;
  conditions: string[];
  allergies: string[];
  dietary_restrictions: string[];
}

export interface Biomarker {
  id: number;
  marker_name: string;
  value: number;
  unit: string;
  recorded_at: string;
}

export interface FoodLog {
  id: number;
  food_name: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sodium: number;
  };
  score: number;
  reasoning: string;
  timestamp: string;
}

export interface FoodAnalysis {
  food_name: string;
  calories: number;
  macros: {
    protein: number;
    carbs: number;
    fat: number;
    fiber: number;
    sodium: number;
  };
  score: number;
  reasoning: string;
  risks: string[];
  benefits: string[];
  alternatives: {
    name: string;
    reason: string;
  }[];
}
