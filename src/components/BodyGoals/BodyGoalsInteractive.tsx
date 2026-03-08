import React, { useState, useEffect } from 'react';
import { Sparkles, Image, ClipboardList, ChartBarIcon } from 'lucide-react';
import ImageUploadZone from './ImageUploadZone';
import GoalSelectionPanel from './GoalSelectionPanel';
import VisualPreviewDisplay from './VisualPreviewDisplay';
import ActionPlanSection from './ActionPlanSection';
import ProgressTracker from './ProgressTracker';

interface UploadedImage {
  id: string;
  type: 'front' | 'side' | 'back';
  url: string;
  file: File;
}

interface Goal {
  id: string;
  type: 'weight_loss' | 'muscle_gain' | 'recomposition';
  label: string;
  description: string;
  icon: any;
  color: string;
  targetWeight?: number;
  targetBodyFat?: number;
  timeline: number;
}

interface PreviewImage {
  type: 'front' | 'side' | 'back';
  before: string;
  after: string;
}

const BodyGoalsInteractive = () => {
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [activeTab, setActiveTab] = useState<'preview' | 'plan' | 'progress'>('preview');

  const mockPreviews: PreviewImage[] = [
    {
      type: 'front',
      before: 'https://images.pexels.com/photos/6551070/pexels-photo-6551070.jpeg',
      after: 'https://images.pexels.com/photos/6551071/pexels-photo-6551071.jpeg',
    },
    {
      type: 'side',
      before: 'https://images.pexels.com/photos/6551072/pexels-photo-6551072.jpeg',
      after: 'https://images.pexels.com/photos/6551073/pexels-photo-6551073.jpeg',
    },
    {
      type: 'back',
      before: 'https://images.pexels.com/photos/6551074/pexels-photo-6551074.jpeg',
      after: 'https://images.pexels.com/photos/6551075/pexels-photo-6551075.jpeg',
    },
  ];

  const mockActionPlan: any[] = [
    {
      id: '1',
      category: 'nutrition',
      title: 'Caloric Deficit Protocol',
      description: 'Maintain 300-500 calorie deficit daily. Focus on high-protein foods (1.6g per kg body weight) to preserve muscle mass during fat loss.',
      priority: 'high',
      frequency: 'Daily',
    },
    {
      id: '2',
      category: 'nutrition',
      title: 'Meal Timing Strategy',
      description: 'Eat 4-5 smaller meals throughout the day. Include protein in every meal to maintain satiety and support muscle recovery.',
      priority: 'medium',
      frequency: 'Daily',
    },
    {
      id: '3',
      category: 'exercise',
      title: 'Resistance Training',
      description: 'Perform full-body strength training 3-4 times per week. Focus on compound movements: squats, deadlifts, bench press, rows.',
      priority: 'high',
      frequency: '3-4 times per week',
    },
    {
      id: '4',
      category: 'exercise',
      title: 'Cardiovascular Exercise',
      description: 'Include 20-30 minutes of moderate-intensity cardio 3 times per week. Options: brisk walking, cycling, swimming.',
      priority: 'medium',
      frequency: '3 times per week',
    },
    {
      id: '5',
      category: 'lifestyle',
      title: 'Sleep Optimization',
      description: 'Aim for 7-9 hours of quality sleep nightly. Maintain consistent sleep schedule to support recovery and hormone regulation.',
      priority: 'high',
      frequency: 'Daily',
    },
    {
      id: '6',
      category: 'lifestyle',
      title: 'Stress Management',
      description: 'Practice daily stress reduction techniques: meditation, deep breathing, or yoga. High cortisol can hinder fat loss progress.',
      priority: 'medium',
      frequency: 'Daily',
    },
    {
      id: '7',
      category: 'supplement',
      title: 'Protein Supplementation',
      description: 'Consider whey protein powder post-workout if struggling to meet daily protein targets through whole foods alone.',
      priority: 'low',
      frequency: 'As needed',
    },
    {
      id: '8',
      category: 'supplement',
      title: 'Vitamin D & Omega-3',
      description: 'Supplement with Vitamin D3 (2000-4000 IU) and Omega-3 fatty acids to support overall health and recovery.',
      priority: 'low',
      frequency: 'Daily',
    },
  ];

  const mockMilestones: any[] = [
    {
      id: '1',
      week: 2,
      title: 'Initial Adaptation',
      description: 'Body adjusts to new routine, initial water weight loss',
      completed: true,
      metrics: { weight: 78, bodyFat: 22, measurements: 'Waist: 88cm, Chest: 98cm' },
    },
    {
      id: '2',
      week: 4,
      title: 'Visible Changes',
      description: 'First noticeable changes in body composition',
      completed: true,
      metrics: { weight: 76, bodyFat: 20, measurements: 'Waist: 86cm, Chest: 99cm' },
    },
    {
      id: '3',
      week: 6,
      title: 'Strength Gains',
      description: 'Increased strength and endurance in workouts',
      completed: false,
      metrics: { weight: 74, bodyFat: 18, measurements: 'Waist: 84cm, Chest: 100cm' },
    },
    {
      id: '4',
      week: 8,
      title: 'Midpoint Check',
      description: 'Halfway to goal, reassess and adjust plan',
      completed: false,
      metrics: { weight: 72, bodyFat: 16, measurements: 'Waist: 82cm, Chest: 101cm' },
    },
    {
      id: '5',
      week: 12,
      title: 'Goal Achievement',
      description: 'Target body composition reached',
      completed: false,
      metrics: { weight: 70, bodyFat: 15, measurements: 'Waist: 80cm, Chest: 102cm' },
    },
  ];

  const handleImagesChange = (images: UploadedImage[]) => {
    setUploadedImages(images);
    setAnalysisComplete(false);
  };

  const handleGoalSelect = (goal: Goal) => {
    setSelectedGoal(goal);
  };

  const handleGeneratePreview = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
      setActiveTab('preview');
    }, 3000);
  };

  const canGeneratePreview = uploadedImages.length === 3 && selectedGoal !== null;

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-6">
          <ImageUploadZone onImagesChange={handleImagesChange} uploadedImages={uploadedImages} />
        </div>
        <div className="space-y-6">
          <GoalSelectionPanel
            onGoalSelect={handleGoalSelect}
            selectedGoal={selectedGoal}
            disabled={uploadedImages.length !== 3}
          />
          {canGeneratePreview && !analysisComplete && (
            <button
              onClick={handleGeneratePreview}
              disabled={isAnalyzing}
              className="w-full px-6 py-5 bg-[#2F6BFF] text-white rounded-2xl font-bold hover:bg-[#1E56E0] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 shadow-lg shadow-blue-500/20"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing Images...</span>
                </>
              ) : (
                <>
                  <Sparkles size={24} />
                  <span>Generate Visual Preview & Action Plan</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {analysisComplete && (
        <div className="space-y-8">
          <div className="flex items-center gap-2 p-1 bg-[#F5F9FF] rounded-2xl border border-[#E6F0FF]">
            <button
              onClick={() => setActiveTab('preview')}
              className={`flex-1 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'preview' ? 'bg-[#2F6BFF] text-white shadow-md' : 'text-[#6B7280] hover:text-[#2F6BFF]'
              }`}
            >
              Visual Preview
            </button>
            <button
              onClick={() => setActiveTab('plan')}
              className={`flex-1 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'plan' ? 'bg-[#2F6BFF] text-white shadow-md' : 'text-[#6B7280] hover:text-[#2F6BFF]'
              }`}
            >
              Action Plan
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`flex-1 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === 'progress' ? 'bg-[#2F6BFF] text-white shadow-md' : 'text-[#6B7280] hover:text-[#2F6BFF]'
              }`}
            >
              Progress Tracker
            </button>
          </div>

          <div className="max-w-3xl mx-auto">
            {activeTab === 'preview' && <VisualPreviewDisplay previews={mockPreviews} confidenceScore={78} />}
            {activeTab === 'plan' && (
              <ActionPlanSection actionPlan={mockActionPlan} goalType={selectedGoal?.label || 'fitness'} />
            )}
            {activeTab === 'progress' && (
              <ProgressTracker milestones={mockMilestones} currentWeek={4} totalWeeks={12} />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BodyGoalsInteractive;
