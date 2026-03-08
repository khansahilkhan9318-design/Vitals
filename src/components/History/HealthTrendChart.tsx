import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

interface TrendDataPoint {
  date: string;
  healthScore: number;
  activities: number;
}

interface HealthTrendChartProps {
  data: TrendDataPoint[];
}

const HealthTrendChart = ({ data }: HealthTrendChartProps) => {
  return (
    <div className="bg-white border border-[#E6F0FF] rounded-3xl p-6 shadow-sm">
      <h3 className="font-bold text-[#1F2937] text-lg mb-6 tracking-tight">Metabolic Trend Analysis</h3>
      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E6F0FF" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="#9CA3AF"
              fontSize={10}
              fontWeight="bold"
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="#9CA3AF"
              fontSize={10}
              fontWeight="bold"
              tickLine={false}
              axisLine={false}
              domain={[0, 100]}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E6F0FF',
                borderRadius: '16px',
                fontSize: '12px',
                color: '#1F2937',
                boxShadow: '0 10px 25px rgba(0,0,0,0.05)'
              }}
              itemStyle={{ color: '#2F6BFF' }}
              cursor={{ stroke: '#E6F0FF', strokeWidth: 2 }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', paddingBottom: '20px' }}
              iconType="circle"
            />
            <Line
              type="monotone"
              dataKey="healthScore"
              stroke="#2F6BFF"
              strokeWidth={4}
              dot={{ fill: '#2F6BFF', r: 4, strokeWidth: 2, stroke: '#FFFFFF' }}
              activeDot={{ r: 6, strokeWidth: 0 }}
              name="Health Score"
              animationDuration={2000}
            />
            <Line
              type="monotone"
              dataKey="activities"
              stroke="#22C55E"
              strokeWidth={2}
              dot={{ fill: '#22C55E', r: 3, strokeWidth: 2, stroke: '#FFFFFF' }}
              name="Activities"
              animationDuration={2000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HealthTrendChart;
