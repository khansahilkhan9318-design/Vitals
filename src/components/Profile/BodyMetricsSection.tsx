import React, { useState } from 'react';
import { Scale, Pencil, Flag, Maximize, BarChart3, Flame, Zap, RefreshCw, Check, X, Loader2 } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface BodyMetrics {
  currentWeight: number;
  targetWeight: number;
  height: number;
  bmi: number;
  bodyFat: number;
  muscleMass: number;
  lastUpdated: string;
}

interface WeightHistory {
  date: string;
  weight: number;
}

interface BodyMetricsSectionProps {
  data: BodyMetrics;
  weightHistory: WeightHistory[];
  onUpdate: (data: BodyMetrics) => void;
}

const BodyMetricsSection = ({ data, weightHistory, onUpdate }: BodyMetricsSectionProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<BodyMetrics>(data);
  const [isSaving, setIsSaving] = useState(false);

  const getBMICategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'Underweight', color: 'text-yellow-500' };
    if (bmi < 25) return { label: 'Normal', color: 'text-[#00FF88]' };
    if (bmi < 30) return { label: 'Overweight', color: 'text-yellow-500' };
    return { label: 'Obese', color: 'text-red-500' };
  };

  const bmiCategory = getBMICategory(formData.bmi);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      onUpdate(formData);
      setIsEditing(false);
      setIsSaving(false);
    }, 800);
  };

  const handleCancel = () => {
    setFormData(data);
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#F5F9FF] rounded-2xl">
            <Scale size={24} className="text-[#2F6BFF]" />
          </div>
          <div>
            <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Body Metrics</h2>
            <p className="text-sm text-[#6B7280] font-medium">Track your physical measurements and progress</p>
          </div>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 px-6 py-3 bg-[#F5F9FF] text-[#2F6BFF] border border-[#E6F0FF] rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-[#E6F0FF] transition-all"
          >
            <Pencil size={14} />
            <span>Update Metrics</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <Scale size={18} className="text-[#2F6BFF]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Current Weight</span>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formData.currentWeight}
                onChange={(e) => setFormData({ ...formData, currentWeight: parseFloat(e.target.value) })}
                className="w-24 px-3 py-2 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF]"
              />
              <span className="text-sm font-bold text-[#6B7280]">kg</span>
            </div>
          ) : (
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{data.currentWeight} <span className="text-sm text-[#6B7280]">kg</span></p>
          )}
        </div>

        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <Flag size={18} className="text-[#22C55E]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Target Weight</span>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formData.targetWeight}
                onChange={(e) => setFormData({ ...formData, targetWeight: parseFloat(e.target.value) })}
                className="w-24 px-3 py-2 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF]"
              />
              <span className="text-sm font-bold text-[#6B7280]">kg</span>
            </div>
          ) : (
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{data.targetWeight} <span className="text-sm text-[#6B7280]">kg</span></p>
          )}
        </div>

        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <Maximize size={18} className="text-[#2F6BFF]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Height</span>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formData.height}
                onChange={(e) => setFormData({ ...formData, height: parseFloat(e.target.value) })}
                className="w-24 px-3 py-2 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF]"
              />
              <span className="text-sm font-bold text-[#6B7280]">cm</span>
            </div>
          ) : (
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{data.height} <span className="text-sm text-[#6B7280]">cm</span></p>
          )}
        </div>

        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <BarChart3 size={18} className="text-[#2F6BFF]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Metabolic BMI</span>
          </div>
          <div className="flex items-end gap-3">
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{formData.bmi}</p>
            <span className={`text-[10px] font-black uppercase tracking-widest mb-1 ${bmiCategory.color}`}>{bmiCategory.label}</span>
          </div>
        </div>

        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <Flame size={18} className="text-[#F59E0B]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Body Fat</span>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formData.bodyFat}
                onChange={(e) => setFormData({ ...formData, bodyFat: parseFloat(e.target.value) })}
                className="w-24 px-3 py-2 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF]"
              />
              <span className="text-sm font-bold text-[#6B7280]">%</span>
            </div>
          ) : (
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{data.bodyFat} <span className="text-sm text-[#6B7280]">%</span></p>
          )}
        </div>

        <div className="bg-[#F5F9FF] rounded-2xl p-6 border border-[#E6F0FF]">
          <div className="flex items-center gap-3 mb-4">
            <Zap size={18} className="text-[#F59E0B]" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#6B7280]">Muscle Mass</span>
          </div>
          {isEditing ? (
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={formData.muscleMass}
                onChange={(e) => setFormData({ ...formData, muscleMass: parseFloat(e.target.value) })}
                className="w-24 px-3 py-2 bg-white border border-[#E6F0FF] rounded-xl text-[#1F2937] focus:outline-none focus:border-[#2F6BFF]"
              />
              <span className="text-sm font-bold text-[#6B7280]">kg</span>
            </div>
          ) : (
            <p className="text-3xl font-black text-[#1F2937] tracking-tighter">{data.muscleMass} <span className="text-sm text-[#6B7280]">kg</span></p>
          )}
        </div>
      </div>

      {/* Weight Progress Chart */}
      <div className="bg-[#F5F9FF] rounded-3xl p-8 border border-[#E6F0FF]">
        <h3 className="text-lg font-black text-[#1F2937] tracking-tighter mb-8 flex items-center gap-3">
          <RefreshCw size={20} className="text-[#2F6BFF]" />
          Weight Trajectory
        </h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6F0FF" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#9CA3AF" 
                fontSize={10} 
                tickLine={false}
                axisLine={false}
                dy={10}
              />
              <YAxis 
                stroke="#9CA3AF" 
                fontSize={10} 
                tickLine={false}
                axisLine={false}
                dx={-10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E6F0FF',
                  borderRadius: '12px',
                  fontSize: '12px',
                  color: '#1F2937'
                }}
                itemStyle={{ color: '#2F6BFF' }}
              />
              <Line
                type="monotone"
                dataKey="weight"
                stroke="#2F6BFF"
                strokeWidth={3}
                dot={{ fill: '#2F6BFF', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {isEditing && (
        <div className="flex items-center gap-4 mt-10 pt-8 border-t border-[#E6F0FF]">
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-4 bg-[#2F6BFF] text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-[0.98] transition-all disabled:opacity-50 shadow-md shadow-blue-500/20"
          >
            {isSaving ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                <span>Saving...</span>
              </>
            ) : (
              <>
                <Check size={16} />
                <span>Save Changes</span>
              </>
            )}
          </button>
          <button
            onClick={handleCancel}
            disabled={isSaving}
            className="flex items-center gap-2 px-8 py-4 bg-[#F5F9FF] text-[#6B7280] rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#E6F0FF] transition-all disabled:opacity-50"
          >
            <X size={16} />
            <span>Cancel</span>
          </button>
        </div>
      )}
      <div className="mt-6 text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF]">
        Last updated: {new Date(data.lastUpdated).toLocaleString()}
      </div>
    </div>
  );
};

export default BodyMetricsSection;
