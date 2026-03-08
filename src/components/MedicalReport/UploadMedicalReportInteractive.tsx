import React, { useState, useEffect } from 'react';
import UploadZone from './UploadZone';
import DocumentPreview from './DocumentPreview';
import ProcessingLoader from './ProcessingLoader';
import MedicalValueCard from './MedicalValueCard';
import ManualEntryForm from './ManualEntryForm';
import HealthScoreUpdate from './HealthScoreUpdate';
import { RefreshCw, ShieldAlert, CheckCircle2, ChevronLeft, FileText } from 'lucide-react';
import { analyzeMedicalReport } from '../../services/geminiService';

interface MedicalValue {
  id: string;
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
  severity: 'Normal' | 'Borderline' | 'High' | 'Critical';
  explanation: string;
  isAbnormal: boolean;
}

interface ManualValue {
  name: string;
  value: string;
  unit: string;
  referenceRange: string;
}

const UploadMedicalReportInteractive = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedValues, setExtractedValues] = useState<MedicalValue[]>([]);
  const [approvedAbnormalities, setApprovedAbnormalities] = useState<Set<string>>(new Set());
  const [previousHealthScore, setPreviousHealthScore] = useState(78);
  const [newHealthScore, setNewHealthScore] = useState(78);
  const [showResults, setShowResults] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setShowResults(false);
    
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      setIsProcessing(true);
      try {
        const result = await analyzeMedicalReport(reader.result as string);
        setExtractedValues(result);
        
        // Calculate a mock score change based on abnormalities
        const abnormalCount = result.filter((v: any) => v.isAbnormal).length;
        setNewHealthScore(Math.max(40, 78 - (abnormalCount * 5)));
        
        setShowResults(true);
      } catch (error) {
        console.error("Analysis failed:", error);
        alert("Failed to analyze report. Please ensure it's a clear image of a laboratory report.");
      } finally {
        setIsProcessing(false);
      }
    };
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setExtractedValues([]);
    setShowResults(false);
    setApprovedAbnormalities(new Set());
  };

  const handleApproveAbnormality = (id: string, approved: boolean) => {
    const newApproved = new Set(approvedAbnormalities);
    if (approved) {
      newApproved.add(id);
    } else {
      newApproved.delete(id);
    }
    setApprovedAbnormalities(newApproved);
  };

  const handleAddManualValue = (value: ManualValue) => {
    const newValue: MedicalValue = {
      id: `manual-${Date.now()}`,
      name: value.name,
      value: value.value,
      unit: value.unit,
      referenceRange: value.referenceRange || 'Not specified',
      severity: 'Normal',
      explanation: 'Manually entered value. Please verify with healthcare provider.',
      isAbnormal: false,
    };
    setExtractedValues([...extractedValues, newValue]);
  };

  const handleSaveToProfile = async () => {
    const abnormalValues = extractedValues.filter(
      (v) => v.isAbnormal && approvedAbnormalities.has(v.id)
    );
    
    try {
      const markers = abnormalValues.map(v => ({
        marker_name: v.name,
        value: parseFloat(v.value),
        unit: v.unit
      }));
      
      const res = await fetch('/api/analyze-report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markers })
      });
      
      if (res.ok) {
        alert(`Successfully saved ${abnormalValues.length} bio-marker${abnormalValues.length === 1 ? '' : 's'} to your profile!`);
      } else {
        throw new Error("Failed to save");
      }
    } catch (error) {
      console.error(error);
      alert("Failed to save to profile.");
    }
  };

  const abnormalCount = extractedValues.filter((v) => v.isAbnormal).length;

  return (
    <div className="space-y-12 pb-20">
      {!selectedFile && !isProcessing && !showResults && (
        <div className="space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-[#1F2937] tracking-tight">Clinical Intelligence</h1>
            <p className="text-[#6B7280] font-medium max-w-2xl mx-auto leading-relaxed">
              Upload your medical reports for AI-powered extraction. Map clinical severity and synchronize bio-markers with your metabolic profile.
            </p>
          </div>
          <UploadZone onFileSelect={handleFileSelect} isProcessing={isProcessing} />
        </div>
      )}

      {selectedFile && !isProcessing && !showResults && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <DocumentPreview
            fileName={selectedFile.name}
            fileSize={selectedFile.size}
            onRemove={handleRemoveFile}
          />
        </div>
      )}

      {isProcessing && <ProcessingLoader />}

      {showResults && extractedValues.length > 0 && (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex items-center justify-between">
            <button
              onClick={handleRemoveFile}
              className="flex items-center gap-2 text-[#6B7280] hover:text-[#2F6BFF] transition-all font-bold uppercase tracking-widest text-[10px]"
            >
              <ChevronLeft size={16} />
              <span>Back to Scanner</span>
            </button>
            <button
              onClick={handleRemoveFile}
              className="flex items-center gap-2 px-6 py-3 bg-white text-[#1F2937] border border-[#E6F0FF] rounded-2xl font-bold uppercase tracking-widest text-[10px] hover:bg-gray-50 transition-all shadow-sm"
            >
              <RefreshCw size={16} />
              <span>New Analysis</span>
            </button>
          </div>

          <HealthScoreUpdate
            previousScore={previousHealthScore}
            newScore={newHealthScore}
            abnormalitiesCount={abnormalCount}
          />

          <div className="bg-[#FEF2F2] border border-[#FEE2E2] rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <ShieldAlert size={24} className="text-[#EF4444] flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-bold text-[#EF4444] tracking-tight mb-2">Clinical Disclaimer</h3>
                <p className="text-sm font-medium text-[#6B7280] leading-relaxed">
                  AI-extracted values are for informational purposes only. Always consult with your healthcare provider for proper medical interpretation and treatment decisions. Do not use this information for self-diagnosis or treatment.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-bold text-[#1F2937] tracking-tight">
                Clinical Bio-Markers ({extractedValues.length})
              </h3>
              <div className="flex items-center gap-2 px-4 py-2 bg-[#F5F9FF] border border-[#E6F0FF] rounded-full">
                <FileText size={14} className="text-[#2F6BFF]" />
                <span className="text-[10px] font-bold text-[#2F6BFF] uppercase tracking-widest">Extracted from PDF</span>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {extractedValues.map((value) => (
                <MedicalValueCard
                  key={value.id}
                  value={value}
                  onApprove={handleApproveAbnormality}
                />
              ))}
            </div>
          </div>

          <ManualEntryForm onAdd={handleAddManualValue} />

          {approvedAbnormalities.size > 0 && (
            <div className="sticky bottom-8 flex justify-end">
              <button
                onClick={handleSaveToProfile}
                className="flex items-center gap-4 px-10 py-5 bg-[#2F6BFF] text-white rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-[#1E56E0] transition-all shadow-lg shadow-blue-500/30"
              >
                <CheckCircle2 size={24} />
                <span>Synchronize {approvedAbnormalities.size} Bio-Marker{approvedAbnormalities.size === 1 ? '' : 's'}</span>
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadMedicalReportInteractive;
