import React, { useEffect, useState } from 'react';
import { BarChart3, ArrowRight, ArrowUp, ArrowDown, AlertTriangle } from 'lucide-react';

interface HealthScoreUpdateProps {
  previousScore: number;
  newScore: number;
  abnormalitiesCount: number;
}

const HealthScoreUpdate = ({ previousScore, newScore, abnormalitiesCount }: HealthScoreUpdateProps) => {
  const [displayScore, setDisplayScore] = useState(previousScore);
  const scoreDifference = newScore - previousScore;

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = (newScore - previousScore) / steps;
    let currentStep = 0;
    const timer = setInterval(() => {
      currentStep++;
      if (currentStep >= steps) {
        setDisplayScore(newScore);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.round(previousScore + increment * currentStep));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [previousScore, newScore]);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-[#22C55E]';
    if (score >= 60) return 'text-[#2F6BFF]';
    if (score >= 40) return 'text-[#F59E0B]';
    return 'text-[#EF4444]';
  };

  return (
    <div className="bg-white border border-[#E6F0FF] rounded-3xl p-8 shadow-sm">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-[10px] font-bold text-[#9CA3AF] uppercase tracking-widest">Health Score Update</h3>
        <BarChart3 size={24} className="text-[#2F6BFF]" />
      </div>
      <div className="flex items-center justify-center gap-12 mb-8">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">Previous</p>
          <p className="text-4xl font-bold text-[#E5E7EB] tracking-tight">{previousScore}</p>
        </div>
        <ArrowRight
          size={32}
          className={scoreDifference >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'}
        />
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#9CA3AF] mb-2">Updated</p>
          <p className={`text-6xl font-bold tracking-tight ${getScoreColor(displayScore)}`}>
            {displayScore}
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center gap-2 mb-8">
        {scoreDifference !== 0 && (
          <>
            {scoreDifference >= 0 ? (
              <ArrowUp size={20} className="text-[#22C55E]" />
            ) : (
              <ArrowDown size={20} className="text-[#EF4444]" />
            )}
            <span className={`text-lg font-bold tracking-tight ${scoreDifference >= 0 ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
              {Math.abs(scoreDifference)} points
            </span>
          </>
        )}
      </div>
      {abnormalitiesCount > 0 && (
        <div className="p-4 bg-[#FFFBEB] border border-[#FEF3C7] rounded-2xl">
          <div className="flex items-start gap-3">
            <AlertTriangle size={20} className="text-[#F59E0B] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-bold text-[#F59E0B] tracking-tight">
                {abnormalitiesCount} abnormalit{abnormalitiesCount === 1 ? 'y' : 'ies'} detected
              </p>
              <p className="text-[10px] font-bold text-[#6B7280] uppercase tracking-widest mt-1">
                Review and approve values to add to your bio-profile.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HealthScoreUpdate;
