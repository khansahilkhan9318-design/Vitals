import React, { useState, useEffect } from 'react';
import { 
  BarChart3, 
  FileText, 
  Camera, 
  Heart,
  LayoutGrid
} from 'lucide-react';
import HistoryTimelineItem from './HistoryTimelineItem';
import HistoryFilters from './HistoryFilters';
import HealthTrendChart from './HealthTrendChart';
import HistorySearch from './HistorySearch';
import ExportHistoryButton from './ExportHistoryButton';
import HistoryStats from './HistoryStats';
import EmptyHistoryState from './EmptyHistoryState';

interface HistoryEntry {
  id: string;
  type: 'medical_report' | 'body_goal' | 'ingredient_scan' | 'meal_analysis' | 'health_score';
  title: string;
  timestamp: string;
  severity?: 'normal' | 'borderline' | 'high' | 'critical';
  summary: string;
  details: {
    label: string;
    value: string;
  }[];
  impact?: {
    scoreChange: number;
    description: string;
  };
  images?: {
    url: string;
    alt: string;
  }[];
}

interface TrendDataPoint {
  date: string;
  healthScore: number;
  activities: number;
}

interface StatItem {
  label: string;
  value: string;
  icon: any;
  color: string;
  bgColor: string;
}

interface HealthHistoryInteractiveProps {
  onNavigate: (tab: 'dashboard' | 'scan' | 'report' | 'history' | 'profile' | 'goals') => void;
}

const HealthHistoryInteractive = ({ onNavigate }: HealthHistoryInteractiveProps) => {
  const [selectedType, setSelectedType] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const mockHistoryData: HistoryEntry[] = [
    {
      id: '1',
      type: 'medical_report',
      title: 'Complete Blood Count Analysis',
      timestamp: '2026-03-07 09:15 AM',
      severity: 'borderline',
      summary: 'Blood test results show borderline cholesterol levels requiring dietary attention.',
      details: [
        { label: 'Total Cholesterol', value: '210 mg/dL' },
        { label: 'LDL Cholesterol', value: '135 mg/dL' },
        { label: 'HDL Cholesterol', value: '45 mg/dL' },
        { label: 'Triglycerides', value: '165 mg/dL' }
      ],
      impact: {
        scoreChange: -3,
        description: 'Borderline cholesterol levels detected. Consider reducing saturated fat intake and increasing physical activity.'
      }
    },
    {
      id: '2',
      type: 'meal_analysis',
      title: 'Lunch Meal Analysis',
      timestamp: '2026-03-06 01:30 PM',
      summary: 'Analyzed meal containing grilled chicken salad with mixed vegetables and olive oil dressing.',
      details: [
        { label: 'Calories', value: '450 kcal' },
        { label: 'Protein', value: '35g' },
        { label: 'Carbohydrates', value: '25g' },
        { label: 'Fats', value: '22g' }
      ],
      impact: {
        scoreChange: 2,
        description: 'Balanced meal with good protein content and healthy fats. Aligns well with your fitness goals.'
      },
      images: [
        {
          url: "https://picsum.photos/seed/salad/800/600",
          alt: 'Grilled chicken salad'
        }
      ]
    },
    {
      id: '3',
      type: 'ingredient_scan',
      title: 'Protein Bar Ingredient Check',
      timestamp: '2026-03-05 04:45 PM',
      severity: 'normal',
      summary: 'Scanned protein bar ingredients - safe for consumption with no allergen conflicts.',
      details: [
        { label: 'Product', value: 'Premium Whey Protein Bar' },
        { label: 'Allergen Status', value: 'Safe' },
        { label: 'Dietary Match', value: 'Compatible' },
        { label: 'Health Score Impact', value: 'Positive' }
      ],
      impact: {
        scoreChange: 1,
        description: 'Clean ingredient profile with no artificial additives. Good protein source for post-workout recovery.'
      }
    },
    {
      id: '4',
      type: 'body_goal',
      title: 'Body Transformation Goal Set',
      timestamp: '2026-03-04 10:00 AM',
      summary: 'Created new body goal targeting 8% body fat reduction over 12 weeks.',
      details: [
        { label: 'Current Weight', value: '82 kg' },
        { label: 'Target Weight', value: '75 kg' },
        { label: 'Body Fat %', value: '22%' },
        { label: 'Target Body Fat %', value: '14%' }
      ],
      impact: {
        scoreChange: 0,
        description: 'Realistic goal set with achievable timeline. Action plan generated with nutrition and exercise recommendations.'
      },
      images: [
        {
          url: "https://picsum.photos/seed/fitness/800/600",
          alt: 'Fitness goal'
        }
      ]
    },
    {
      id: '5',
      type: 'health_score',
      title: 'Weekly Health Score Update',
      timestamp: '2026-03-01 08:00 AM',
      summary: 'Health score increased by 5 points due to consistent healthy eating and regular exercise.',
      details: [
        { label: 'Previous Score', value: '73' },
        { label: 'Current Score', value: '78' },
        { label: 'Change', value: '+5 points' },
        { label: 'Status', value: 'Good' }
      ],
      impact: {
        scoreChange: 5,
        description: 'Excellent progress! Your consistent healthy habits are showing positive results. Keep up the good work.'
      }
    }
  ];

  const mockTrendData: TrendDataPoint[] = [
    { date: 'Mar 1', healthScore: 73, activities: 2 },
    { date: 'Mar 2', healthScore: 74, activities: 3 },
    { date: 'Mar 3', healthScore: 78, activities: 1 },
    { date: 'Mar 4', healthScore: 78, activities: 4 },
    { date: 'Mar 5', healthScore: 79, activities: 3 },
    { date: 'Mar 6', healthScore: 81, activities: 2 },
    { date: 'Mar 7', healthScore: 78, activities: 5 }
  ];

  const mockStats: StatItem[] = [
    { label: 'Total Activities', value: '24', icon: BarChart3, color: 'text-[#2F6BFF]', bgColor: 'bg-[#F5F9FF]' },
    { label: 'Medical Reports', value: '6', icon: FileText, color: 'text-[#2F6BFF]', bgColor: 'bg-[#F5F9FF]' },
    { label: 'Meal Analyses', value: '12', icon: Camera, color: 'text-[#2F6BFF]', bgColor: 'bg-[#F5F9FF]' },
    { label: 'Avg Health Score', value: '76', icon: Heart, color: 'text-[#22C55E]', bgColor: 'bg-[#F0FDF4]' }
  ];

  const filterHistoryData = () => {
    let filtered = mockHistoryData;
    if (selectedType !== 'all') {
      filtered = filtered.filter((entry) => entry.type === selectedType);
    }
    if (selectedSeverity !== 'all') {
      filtered = filtered.filter((entry) => entry.severity === selectedSeverity);
    }
    if (searchQuery) {
      filtered = filtered.filter(
        (entry) =>
          entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          entry.summary.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  };

  const handleExport = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log('Exporting health history report...');
  };

  const filteredHistory = filterHistoryData();

  return (
    <div className="space-y-10 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 mb-8">
        <div>
          <h1 className="text-4xl font-black text-[#1F2937] tracking-tighter mb-2">Health History</h1>
          <p className="text-[#6B7280] font-medium">Track your biological journey and metabolic trends over time.</p>
        </div>
        <ExportHistoryButton onExport={handleExport} />
      </div>

      {/* Stats */}
      <HistoryStats stats={mockStats} />

      {/* Trend Chart */}
      <HealthTrendChart data={mockTrendData} />

      {/* Search & Filters */}
      <div className="space-y-6">
        <HistorySearch onSearch={setSearchQuery} />
        <HistoryFilters
          selectedType={selectedType}
          selectedSeverity={selectedSeverity}
          dateRange={dateRange}
          onTypeChange={setSelectedType}
          onSeverityChange={setSelectedSeverity}
          onDateRangeChange={setDateRange}
        />
      </div>

      {/* Timeline */}
      <div className="bg-white border border-[#E6F0FF] rounded-3xl p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-8">
          <LayoutGrid size={20} className="text-[#2F6BFF]" />
          <h2 className="text-xl font-bold text-[#1F2937] tracking-tight">Biological Activity Timeline</h2>
        </div>
        
        {filteredHistory.length > 0 ? (
          <div className="space-y-2">
            {filteredHistory.map((entry) => (
              <HistoryTimelineItem key={entry.id} entry={entry} />
            ))}
          </div>
        ) : (
          <EmptyHistoryState onNavigate={onNavigate} />
        )}
      </div>
    </div>
  );
};

export default HealthHistoryInteractive;
