import React, { useState, useEffect } from 'react';
import { RotateCcw, Loader2, Sparkles, ChevronLeft } from 'lucide-react';
import MealUploadZone from './MealUploadZone';
import DetectedItemsOverlay from './DetectedItemsOverlay';
import NutritionalBreakdown from './NutritionalBreakdown';
import CrossAnalysisResults from './CrossAnalysisResults';
import AlternativeMealSuggestions from './AlternativeMealSuggestions';
import MealLoggingSection from './MealLoggingSection';
import { analyzeMeal } from '../../services/geminiService';

interface DetectedItem {
  id: string;
  name: string;
  confidence: number;
  position: { x: number; y: number };
  quantity: string;
  calories: number;
}

interface MacroNutrient {
  name: string;
  value: number;
  unit: string;
  dailyValue: number;
  color: string;
}

interface Vitamin {
  name: string;
  value: number;
  unit: string;
  dailyValue: number;
}

interface NutritionalData {
  totalCalories: number;
  macroNutrients: MacroNutrient[];
  vitamins: Vitamin[];
  minerals: Vitamin[];
}

interface CompatibilityScore {
  category: string;
  score: number;
  status: 'excellent' | 'good' | 'caution' | 'avoid';
  details: string;
}

interface FoodCombination {
  items: string[];
  type: 'beneficial' | 'problematic';
  explanation: string;
  recommendation: string;
}

interface AlternativeMeal {
  id: string;
  name: string;
  image: string;
  alt: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  matchScore: number;
  benefits: string[];
  prepTime: string;
}

interface MealLoggingData {
  mealType: string;
  notes: string;
  timestamp: string;
}

const MealAnalysisInteractive = () => {
  const [mealImage, setMealImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  
  const [detectedItems, setDetectedItems] = useState<DetectedItem[]>([]);
  const [nutritionalData, setNutritionalData] = useState<NutritionalData | null>(null);
  const [compatibilityScores, setCompatibilityScores] = useState<CompatibilityScore[]>([]);
  const [foodCombinations, setFoodCombinations] = useState<FoodCombination[]>([]);
  const [alternatives, setAlternatives] = useState<AlternativeMeal[]>([]);
  const [overallScore, setOverallScore] = useState(0);

  const handleImageUpload = async (file: File, preview: string) => {
    setMealImage(preview);
    setIsAnalyzing(true);
    
    try {
      // Fetch profile for context
      const profileRes = await fetch('/api/profile');
      const userContext = await profileRes.json();
      
      const result = await analyzeMeal(preview, userContext);
      
      setDetectedItems(result.detectedItems);
      setNutritionalData(result.nutritionalData);
      setCompatibilityScores(result.compatibilityScores);
      setFoodCombinations(result.foodCombinations);
      setAlternatives(result.alternatives);
      setOverallScore(result.overallScore);
      
      setAnalysisComplete(true);
    } catch (error) {
      console.error("Analysis failed:", error);
      alert("AI Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleItemCorrection = (itemId: string, newName: string) => {
    console.log(`Correcting item ${itemId} to ${newName}`);
  };

  const handleSelectAlternative = (mealId: string) => {
    console.log(`Selected alternative meal: ${mealId}`);
  };

  const handleSaveMeal = async (data: MealLoggingData) => {
    setIsSaving(true);
    try {
      const res = await fetch('/api/log-food', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          food_name: detectedItems.map(i => i.name).join(', '),
          calories: nutritionalData?.totalCalories || 0,
          macros: {
            protein: nutritionalData?.macroNutrients.find(m => m.name === 'Protein')?.value || 0,
            carbs: nutritionalData?.macroNutrients.find(m => m.name === 'Carbs')?.value || 0,
            fat: nutritionalData?.macroNutrients.find(m => m.name === 'Fats')?.value || 0,
            fiber: nutritionalData?.macroNutrients.find(m => m.name === 'Fiber')?.value || 0,
            sodium: 0 // Gemini could provide this too
          },
          score: overallScore,
          reasoning: compatibilityScores.map(s => `${s.category}: ${s.details}`).join(' | ')
        })
      });
      
      if (res.ok) {
        alert("Meal logged successfully!");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to log meal.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setMealImage(null);
    setAnalysisComplete(false);
  };

  return (
    <div className="space-y-10 pb-20">
      {!mealImage && !isAnalyzing && (
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-black text-white tracking-tighter">Metabolic Vision: Meal Intelligence</h1>
            <p className="text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
              Analyze your meals through clinical-grade visual recognition. Map nutritional density and biological compatibility in real-time.
            </p>
          </div>
          <MealUploadZone onImageUpload={handleImageUpload} isAnalyzing={isAnalyzing} />
        </div>
      )}

      {isAnalyzing && (
        <div className="flex flex-col items-center justify-center py-32 space-y-8">
          <div className="relative">
            <div className="w-32 h-32 border-4 border-[#00FF88]/10 rounded-full"></div>
            <div className="absolute inset-0 w-32 h-32 border-4 border-[#00FF88] rounded-full border-t-transparent animate-spin"></div>
            <Sparkles className="absolute inset-0 m-auto text-[#00FF88] w-10 h-10 animate-pulse" />
          </div>
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-black text-white tracking-tighter">Deconstructing Bio-Markers</h2>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">AI is identifying ingredients & calculating metabolic impact...</p>
          </div>
        </div>
      )}

      {mealImage && analysisComplete && !isAnalyzing && (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center justify-between">
            <button
              onClick={handleReset}
              className="flex items-center gap-2 text-gray-500 hover:text-white transition-all font-bold uppercase tracking-widest text-[10px]"
            >
              <ChevronLeft size={16} />
              <span>Back to Scanner</span>
            </button>
            <button
              onClick={handleReset}
              className="flex items-center gap-2 px-6 py-3 bg-white/5 text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-white/10 transition-all"
            >
              <RotateCcw size={16} />
              <span>New Analysis</span>
            </button>
          </div>

          <DetectedItemsOverlay
            mealImage={mealImage}
            detectedItems={detectedItems}
            onItemCorrection={handleItemCorrection}
          />

          {nutritionalData && <NutritionalBreakdown nutritionalData={nutritionalData} />}

          <CrossAnalysisResults
            compatibilityScores={compatibilityScores}
            foodCombinations={foodCombinations}
            overallScore={overallScore}
          />

          <AlternativeMealSuggestions
            alternatives={alternatives}
            onSelectAlternative={handleSelectAlternative}
          />

          <MealLoggingSection onSaveMeal={handleSaveMeal} isSaving={isSaving} />
        </div>
      )}
    </div>
  );
};

export default MealAnalysisInteractive;
