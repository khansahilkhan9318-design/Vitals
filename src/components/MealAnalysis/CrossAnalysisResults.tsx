import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, HelpCircle, Lightbulb, Info } from 'lucide-react';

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

interface CrossAnalysisResultsProps {
  compatibilityScores: CompatibilityScore[];
  foodCombinations: FoodCombination[];
  overallScore: number;
}

const CrossAnalysisResults = ({ compatibilityScores, foodCombinations, overallScore }: CrossAnalysisResultsProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'excellent':
        return {
          color: 'text-[#00FF88]',
          bgColor: 'bg-[#00FF88]/10',
          borderColor: 'border-[#00FF88]/20',
          icon: CheckCircle2,
        };
      case 'good':
        return {
          color: 'text-emerald-400',
          bgColor: 'bg-emerald-400/10',
          borderColor: 'border-emerald-400/20',
          icon: CheckCircle2,
        };
      case 'caution':
        return {
          color: 'text-yellow-400',
          bgColor: 'bg-yellow-400/10',
          borderColor: 'border-yellow-400/20',
          icon: AlertTriangle,
        };
      case 'avoid':
        return {
          color: 'text-red-400',
          bgColor: 'bg-red-400/10',
          borderColor: 'border-red-400/20',
          icon: XCircle,
        };
      default:
        return {
          color: 'text-gray-500',
          bgColor: 'bg-white/5',
          borderColor: 'border-white/10',
          icon: HelpCircle,
        };
    }
  };

  const getOverallScoreColor = (score: number) => {
    if (score >= 80) return 'text-[#00FF88]';
    if (score >= 60) return 'text-emerald-400';
    if (score >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-8">
      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-white tracking-tighter uppercase tracking-widest text-xs text-gray-500">Biological Cross-Analysis</h3>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Overall Compatibility</span>
            <div className={`text-4xl font-black tracking-tighter ${getOverallScoreColor(overallScore)}`}>
              {overallScore}
              <span className="text-sm font-bold text-gray-600 ml-1">/100</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {compatibilityScores.map((item, index) => {
            const config = getStatusConfig(item.status);
            const Icon = config.icon;
            return (
              <div key={index} className={`p-6 rounded-2xl border ${config.borderColor} ${config.bgColor} transition-all hover:scale-[1.02]`}>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${config.bgColor} ${config.color}`}>
                      <Icon size={20} />
                    </div>
                    <h4 className="font-black text-white tracking-tighter text-lg">{item.category}</h4>
                  </div>
                  <span className={`text-xl font-black tracking-tighter ${config.color}`}>{item.score}%</span>
                </div>
                <p className="text-sm text-gray-400 font-medium leading-relaxed">{item.details}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <h3 className="text-xl font-black text-white tracking-tighter mb-8 uppercase tracking-widest text-xs text-gray-500">Food Combination Intelligence</h3>
        <div className="space-y-4">
          {foodCombinations.map((combo, index) => (
            <div
              key={index}
              className={`p-6 rounded-2xl border transition-all hover:scale-[1.01] ${
                combo.type === 'beneficial' ? 'border-[#00FF88]/20 bg-[#00FF88]/5' : 'border-red-400/20 bg-red-400/5'
              }`}
            >
              <div className="flex items-start gap-5">
                <div className={`p-3 rounded-xl ${combo.type === 'beneficial' ? 'bg-[#00FF88]/10 text-[#00FF88]' : 'bg-red-400/10 text-red-400'}`}>
                  {combo.type === 'beneficial' ? <CheckCircle2 size={24} /> : <AlertTriangle size={24} />}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {combo.items.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-1.5 bg-black/40 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-white"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <p className="text-lg font-black text-white tracking-tighter mb-3">{combo.explanation}</p>
                  <div className="flex items-start gap-3 p-4 bg-black/40 rounded-xl border border-white/5">
                    <Lightbulb size={18} className="text-[#00FF88] mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-gray-400 font-medium leading-relaxed">{combo.recommendation}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-yellow-400/5 border border-yellow-400/10 rounded-3xl p-8">
        <div className="flex items-start gap-5">
          <Info size={24} className="text-yellow-400 mt-1 flex-shrink-0" />
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-yellow-400 mb-2">Clinical Disclaimer</h4>
            <p className="text-xs text-gray-500 leading-relaxed italic">
              This biological analysis is based on general nutritional data and your metabolic profile. It is not a substitute for professional medical or dietary advice. Always consult with a healthcare provider or registered dietitian for personalized nutrition guidance, especially if you have specific health conditions or dietary restrictions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CrossAnalysisResults;
