import React, { useState } from 'react';
import { Bookmark, Sun, Clock, Moon, Cake, CheckCircle2, X, Loader2 } from 'lucide-react';

interface MealLoggingData {
  mealType: string;
  notes: string;
  timestamp: string;
}

interface MealLoggingSectionProps {
  onSaveMeal: (data: MealLoggingData) => void;
  isSaving: boolean;
}

const MealLoggingSection = ({ onSaveMeal, isSaving }: MealLoggingSectionProps) => {
  const [mealType, setMealType] = useState('lunch');
  const [notes, setNotes] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  const mealTypes = [
    { value: 'breakfast', label: 'Breakfast', icon: Sun },
    { value: 'lunch', label: 'Lunch', icon: Clock },
    { value: 'dinner', label: 'Dinner', icon: Moon },
    { value: 'snack', label: 'Snack', icon: Cake },
  ];

  const handleSave = () => {
    const data: MealLoggingData = {
      mealType,
      notes,
      timestamp: new Date().toISOString(),
    };
    onSaveMeal(data);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      <div className="flex items-center gap-3 mb-8">
        <Bookmark size={24} className="text-[#00FF88]" />
        <h3 className="text-xl font-black text-white tracking-tighter uppercase tracking-widest text-xs text-gray-500">Biological Context Logging</h3>
      </div>
      <div className="space-y-8">
        <div className="space-y-4">
          <label className="text-[10px] font-bold uppercase tracking-widest text-gray-600">Meal Classification</label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {mealTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.value}
                  onClick={() => setMealType(type.value)}
                  className={`flex flex-col items-center gap-3 p-6 rounded-2xl border transition-all ${
                    mealType === type.value
                      ? 'border-[#00FF88] bg-[#00FF88]/10 text-[#00FF88]' : 'border-[#222222] bg-black/40 text-gray-500 hover:border-[#00FF88]/50'
                  }`}
                >
                  <Icon size={24} />
                  <span className="text-xs font-bold uppercase tracking-widest">{type.label}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div className="space-y-4">
          <label htmlFor="meal-notes" className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
            Clinical Observations (Optional)
          </label>
          <textarea
            id="meal-notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Document any biological responses or portion deviations..."
            rows={4}
            className="w-full px-6 py-4 bg-black border border-[#222222] rounded-2xl text-white placeholder:text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#00FF88]/20 focus:border-[#00FF88] transition-all resize-none font-medium"
          />
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 flex items-center justify-center gap-3 px-8 py-5 bg-[#00FF88] text-black rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-[0.99] transition-all shadow-[0_0_30px_rgba(0,255,136,0.2)] disabled:opacity-50"
          >
            {isSaving ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Syncing Bio-Data...</span>
              </>
            ) : (
              <>
                <CheckCircle2 size={20} />
                <span>Commit to History</span>
              </>
            )}
          </button>
          <button
            onClick={() => {
              setMealType('lunch');
              setNotes('');
            }}
            className="flex items-center justify-center gap-3 px-8 py-5 bg-white/5 text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-all"
          >
            <X size={20} />
            <span>Clear</span>
          </button>
        </div>
        {showSuccess && (
          <div className="flex items-center gap-4 p-6 bg-[#00FF88]/10 border border-[#00FF88]/20 rounded-2xl animate-pulse">
            <CheckCircle2 size={32} className="text-[#00FF88]" />
            <div>
              <p className="text-lg font-black text-[#00FF88] tracking-tighter">Bio-Data Synchronized</p>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Meal successfully logged to clinical history.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealLoggingSection;
