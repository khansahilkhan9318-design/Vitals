import React from 'react';
import { Sparkles, CheckCircle2, Flame, Clock, ArrowRight } from 'lucide-react';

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

interface AlternativeMealSuggestionsProps {
  alternatives: AlternativeMeal[];
  onSelectAlternative: (mealId: string) => void;
}

const AlternativeMealSuggestions = ({ alternatives, onSelectAlternative }: AlternativeMealSuggestionsProps) => {
  const getMatchScoreColor = (score: number) => {
    if (score >= 80) return 'text-[#00FF88]';
    if (score >= 60) return 'text-emerald-400';
    return 'text-yellow-400';
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-8">
        <Sparkles size={24} className="text-[#00FF88]" />
        <h3 className="text-xl font-black text-white tracking-tighter uppercase tracking-widest text-xs text-gray-500">Biological Optimization Suggestions</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {alternatives.map((meal) => (
          <div key={meal.id} className="bg-black/40 rounded-3xl overflow-hidden border border-[#222222] hover:border-[#00FF88]/30 transition-all group">
            <div className="relative h-48 overflow-hidden">
              <img
                src={meal.image}
                alt={meal.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-full border border-white/10">
                <CheckCircle2 size={14} className={getMatchScoreColor(meal.matchScore)} />
                <span className={`text-xs font-black tracking-tighter ${getMatchScoreColor(meal.matchScore)}`}>
                  {meal.matchScore}% Match
                </span>
              </div>
            </div>
            <div className="p-6 space-y-4">
              <h4 className="text-lg font-black text-white tracking-tighter">{meal.name}</h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-gray-500">
                  <Flame size={14} className="text-[#00FF88]" />
                  <span className="text-xs font-bold">{meal.calories} kcal</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock size={14} className="text-purple-400" />
                  <span className="text-xs font-bold">{meal.prepTime}</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-black rounded-2xl border border-white/5">
                <div className="text-center">
                  <p className="text-[8px] font-bold uppercase tracking-widest text-gray-600">Protein</p>
                  <p className="text-xs font-black text-white tracking-tighter">{meal.protein}g</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] font-bold uppercase tracking-widest text-gray-600">Carbs</p>
                  <p className="text-xs font-black text-white tracking-tighter">{meal.carbs}g</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] font-bold uppercase tracking-widest text-gray-600">Fats</p>
                  <p className="text-xs font-black text-white tracking-tighter">{meal.fats}g</p>
                </div>
              </div>
              <div className="space-y-2">
                {meal.benefits.slice(0, 2).map((benefit, index) => (
                  <div key={index} className="flex items-start gap-2">
                    <CheckCircle2 size={12} className="text-[#00FF88] mt-0.5 flex-shrink-0" />
                    <span className="text-[10px] font-bold text-gray-500 leading-tight">{benefit}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onSelectAlternative(meal.id)}
                className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 text-white border border-white/10 rounded-xl font-bold hover:bg-[#00FF88] hover:text-black hover:border-[#00FF88] transition-all"
              >
                <span>View Protocol</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlternativeMealSuggestions;
