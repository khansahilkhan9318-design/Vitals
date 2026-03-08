import React from 'react';
import { Flame, Beaker, Sparkles, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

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

interface NutritionalBreakdownProps {
  nutritionalData: NutritionalData;
}

const NutritionalBreakdown = ({ nutritionalData }: NutritionalBreakdownProps) => {
  const macroChartData = nutritionalData.macroNutrients.map((macro) => ({
    name: macro.name,
    value: macro.value,
    dailyValue: macro.dailyValue,
  }));

  const pieChartData = nutritionalData.macroNutrients.map((macro) => ({
    name: macro.name,
    value: macro.value,
  }));

  const COLORS = nutritionalData.macroNutrients.map((macro) => macro.color);

  return (
    <div className="space-y-8">
      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-black text-white tracking-tighter uppercase tracking-widest text-xs text-gray-500">Nutritional Intelligence</h3>
          <div className="flex items-center gap-3 px-6 py-3 bg-[#00FF88]/10 border border-[#00FF88]/20 rounded-2xl shadow-[0_0_15px_rgba(0,255,136,0.1)]">
            <Flame size={20} className="text-[#00FF88]" />
            <span className="text-3xl font-black text-[#00FF88] tracking-tighter">{nutritionalData.totalCalories}</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#00FF88]/50">kcal</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Macronutrient Distribution</h4>
            <div className="w-full h-72 bg-black/20 rounded-3xl p-4 border border-[#222222]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#141414', border: '1px solid #222222', borderRadius: '12px', color: '#fff' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-sm font-bold uppercase tracking-widest text-gray-400">Metabolic Progress (% DV)</h4>
            <div className="w-full h-72 bg-black/20 rounded-3xl p-4 border border-[#222222]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={macroChartData} layout="vertical" margin={{ left: -20, right: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#222222" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" stroke="#888888" fontSize={10} fontWeight="bold" />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: '#141414', border: '1px solid #222222', borderRadius: '12px', color: '#fff' }}
                  />
                  <Bar dataKey="dailyValue" radius={[0, 4, 4, 0]}>
                    {macroChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          {nutritionalData.macroNutrients.map((macro, index) => (
            <div key={index} className="p-6 bg-black/40 border border-[#222222] rounded-2xl hover:border-[#00FF88]/30 transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600 group-hover:text-[#00FF88] transition-colors">{macro.name}</span>
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: macro.color }} />
              </div>
              <p className="text-3xl font-black text-white tracking-tighter">
                {macro.value}
                <span className="text-xs font-bold text-gray-600 ml-1">{macro.unit}</span>
              </p>
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-gray-600">
                  <span>Daily Value</span>
                  <span>{macro.dailyValue}%</span>
                </div>
                <div className="w-full bg-black rounded-full h-1.5 overflow-hidden">
                  <div
                    className="h-full transition-all duration-1000"
                    style={{
                      width: `${Math.min(macro.dailyValue, 100)}%`,
                      backgroundColor: macro.color,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
            <Beaker size={16} className="text-[#00FF88]" />
            Micronutrient Profile: Vitamins
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {nutritionalData.vitamins.map((vitamin, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-black/40 border border-[#222222] rounded-2xl hover:bg-white/5 transition-all">
                <div>
                  <p className="font-bold text-white tracking-tight">{vitamin.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{vitamin.dailyValue}% DV</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-[#00FF88] tracking-tighter text-lg">
                    {vitamin.value} <span className="text-[10px] uppercase font-bold text-gray-600">{vitamin.unit}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-6 flex items-center gap-2">
            <Sparkles size={16} className="text-purple-400" />
            Micronutrient Profile: Minerals
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {nutritionalData.minerals.map((mineral, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-black/40 border border-[#222222] rounded-2xl hover:bg-white/5 transition-all">
                <div>
                  <p className="font-bold text-white tracking-tight">{mineral.name}</p>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{mineral.dailyValue}% DV</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-purple-400 tracking-tighter text-lg">
                    {mineral.value} <span className="text-[10px] uppercase font-bold text-gray-600">{mineral.unit}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NutritionalBreakdown;
