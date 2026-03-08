import React from 'react';
import { 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  HelpCircle, 
  Star, 
  Info, 
  Lightbulb, 
  RotateCcw,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface NutritionalInfo {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
}

interface Allergen {
  name: string;
  severity: 'high' | 'medium' | 'low';
}

interface Alternative {
  name: string;
  reason: string;
}

interface AnalysisData {
  productName: string;
  productImage: string;
  productImageAlt: string;
  brand: string;
  category: string;
  ingredients: string[];
  nutritionalInfo: NutritionalInfo;
  allergens: Allergen[];
  healthScore: number;
  compatibility: 'safe' | 'caution' | 'avoid';
  compatibilityReason: string;
  alternatives: Alternative[];
  dietaryFlags: string[];
}

interface AnalysisResultsProps {
  data: AnalysisData;
  onNewScan: () => void;
}

const AnalysisResults = ({ data, onNewScan }: AnalysisResultsProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-400';
      case 'medium': return 'text-yellow-400';
      case 'low': return 'text-emerald-400';
      default: return 'text-gray-500';
    }
  };

  const getSeverityBg = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-400/10 border-red-400/20';
      case 'medium': return 'bg-yellow-400/10 border-yellow-400/20';
      case 'low': return 'bg-emerald-400/10 border-emerald-400/20';
      default: return 'bg-white/5 border-white/10';
    }
  };

  const getCompatibilityConfig = (compatibility: string) => {
    switch (compatibility) {
      case 'safe':
        return {
          color: 'text-emerald-400',
          bg: 'bg-emerald-400/10 border-emerald-400/20',
          icon: CheckCircle2,
          label: 'Safe to Consume',
        };
      case 'caution':
        return {
          color: 'text-yellow-400',
          bg: 'bg-yellow-400/10 border-yellow-400/20',
          icon: AlertTriangle,
          label: 'Consume with Caution',
        };
      case 'avoid':
        return {
          color: 'text-red-400',
          bg: 'bg-red-400/10 border-red-400/20',
          icon: XCircle,
          label: 'Avoid',
        };
      default:
        return {
          color: 'text-gray-500',
          bg: 'bg-white/5 border-white/10',
          icon: HelpCircle,
          label: 'Unknown',
        };
    }
  };

  const compatibilityConfig = getCompatibilityConfig(data.compatibility);
  const StatusIcon = compatibilityConfig.icon;

  return (
    <div className="space-y-8 pb-12">
      {/* Product Header */}
      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-56 h-56 rounded-3xl overflow-hidden border border-[#222222] flex-shrink-0 bg-black shadow-2xl">
            <img
              src={data.productImage}
              alt={data.productImageAlt}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="flex-1 space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-3xl font-black text-white tracking-tighter mb-1">{data.productName}</h2>
                <p className="text-gray-500 font-bold uppercase tracking-widest text-xs">{data.brand}</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mt-2">{data.category}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-2 px-4 py-2 bg-[#00FF88]/10 border border-[#00FF88]/20 rounded-2xl shadow-[0_0_15px_rgba(0,255,136,0.1)]">
                  <Star size={18} className="text-[#00FF88] fill-[#00FF88]" />
                  <span className="text-xl font-black text-[#00FF88] tracking-tighter">{data.healthScore}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#00FF88]/50">/100</span>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {data.dietaryFlags.map((flag, index) => (
                <span
                  key={index}
                  className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-gray-400"
                >
                  {flag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Compatibility Status */}
      <div className={`rounded-3xl border p-8 shadow-xl ${compatibilityConfig.bg}`}>
        <div className="flex items-start gap-6">
          <div className={`p-4 rounded-2xl ${compatibilityConfig.bg} ${compatibilityConfig.color}`}>
            <StatusIcon size={40} />
          </div>
          <div className="flex-1 space-y-2">
            <h3 className={`text-2xl font-black tracking-tighter ${compatibilityConfig.color}`}>
              {compatibilityConfig.label}
            </h3>
            <p className="text-white font-medium leading-relaxed">{data.compatibilityReason}</p>
          </div>
        </div>
      </div>

      {/* Nutritional Information */}
      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <h3 className="text-xl font-black text-white tracking-tighter mb-6 uppercase tracking-widest text-xs text-gray-500">Nutritional Profile</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(data.nutritionalInfo).map(([key, value]) => (
            <div key={key} className="bg-black/40 border border-[#222222] rounded-2xl p-5 hover:border-[#00FF88]/30 transition-all group">
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600 mb-2 group-hover:text-[#00FF88] transition-colors">{key}</p>
              <p className="text-3xl font-black text-white tracking-tighter">
                {value}
                <span className="text-xs font-bold text-gray-600 ml-1">{key === 'calories' ? 'kcal' : 'g'}</span>
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Allergens */}
      {data.allergens.length > 0 && (
        <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
          <h3 className="text-xl font-black text-white tracking-tighter mb-6 uppercase tracking-widest text-xs text-gray-500">Biological Risk Factors</h3>
          <div className="space-y-3">
            {data.allergens.map((allergen, index) => (
              <div key={index} className={`rounded-2xl border p-5 ${getSeverityBg(allergen.severity)}`}>
                <div className="flex items-center gap-4">
                  <AlertTriangle
                    size={24}
                    className={getSeverityColor(allergen.severity)}
                  />
                  <div className="flex-1">
                    <p className="font-bold text-white tracking-tight">{allergen.name}</p>
                    <p className={`text-[10px] font-bold uppercase tracking-widest ${getSeverityColor(allergen.severity)}`}>{allergen.severity} Risk Detected</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Ingredients List */}
      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <h3 className="text-xl font-black text-white tracking-tighter mb-6 uppercase tracking-widest text-xs text-gray-500">Ingredient Intelligence</h3>
        <div className="flex flex-wrap gap-2">
          {data.ingredients.map((ingredient, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-black border border-[#222222] rounded-xl text-xs font-bold text-gray-400 hover:border-[#00FF88]/30 hover:text-white transition-all cursor-default"
            >
              {ingredient}
            </span>
          ))}
        </div>
      </div>

      {/* Alternatives */}
      {data.alternatives.length > 0 && (
        <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
          <h3 className="text-xl font-black text-white tracking-tighter mb-6 uppercase tracking-widest text-xs text-gray-500">Biological Optimization</h3>
          <div className="space-y-4">
            {data.alternatives.map((alt, index) => (
              <div key={index} className="flex items-start gap-5 p-5 bg-black/40 border border-[#222222] rounded-2xl hover:border-[#00FF88]/30 transition-all group">
                <div className="p-3 bg-[#00FF88]/10 rounded-xl text-[#00FF88] group-hover:bg-[#00FF88] group-hover:text-black transition-all">
                  <Lightbulb size={24} />
                </div>
                <div className="flex-1">
                  <p className="font-bold text-white tracking-tight text-lg">{alt.name}</p>
                  <p className="text-sm text-gray-500 mt-1 leading-relaxed">{alt.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Medical Disclaimer */}
      <div className="bg-yellow-400/5 border border-yellow-400/10 rounded-3xl p-6">
        <div className="flex items-start gap-4">
          <Info size={24} className="text-yellow-400 mt-1 flex-shrink-0" />
          <p className="text-xs text-gray-400 leading-relaxed italic">
            <strong className="text-yellow-400 uppercase tracking-widest text-[10px] block mb-1">Clinical Disclaimer</strong> 
            This biological analysis is for informational purposes only and should not replace professional medical advice. Always consult with a healthcare provider regarding clinical dietary restrictions and severe allergies.
          </p>
        </div>
      </div>

      {/* Action Button */}
      <button
        onClick={onNewScan}
        className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-[#00FF88] text-black rounded-3xl font-black uppercase tracking-widest text-sm hover:scale-[0.99] transition-all shadow-[0_0_30px_rgba(0,255,136,0.2)]"
      >
        <RotateCcw size={20} />
        <span>Initialize New Scan</span>
      </button>
    </div>
  );
};

export default AnalysisResults;
