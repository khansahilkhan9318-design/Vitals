import React, { useState } from 'react';
import { Download, FileText, Code, Table, CheckCircle2, Info, RefreshCw, Loader2 } from 'lucide-react';

interface DataExportSectionProps {
  onExport: (format: string) => void;
}

const DataExportSection = ({ onExport }: DataExportSectionProps) => {
  const [isExporting, setIsExporting] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState('pdf');

  const exportFormats = [
    {
      id: 'pdf',
      name: 'PDF Report',
      description: 'Comprehensive health report in PDF format',
      icon: FileText,
      color: 'text-red-500',
    },
    {
      id: 'json',
      name: 'JSON Data',
      description: 'Raw data in JSON format for developers',
      icon: Code,
      color: 'text-blue-500',
    },
    {
      id: 'csv',
      name: 'CSV Export',
      description: 'Spreadsheet-compatible CSV file',
      icon: Table,
      color: 'text-emerald-500',
    },
  ];

  const handleExport = () => {
    setIsExporting(true);
    setTimeout(() => {
      onExport(selectedFormat);
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6F0FF] p-8 shadow-sm">
      <div className="flex items-center gap-4 mb-8">
        <div className="p-3 bg-[#F0FDF4] rounded-2xl">
          <Download size={24} className="text-[#22C55E]" />
        </div>
        <div>
          <h2 className="text-xl font-black text-[#1F2937] tracking-tighter">Data Export</h2>
          <p className="text-sm text-[#6B7280] font-medium">Download your health data in various formats</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {exportFormats.map((format) => {
          const Icon = format.icon;
          return (
            <button
              key={format.id}
              onClick={() => setSelectedFormat(format.id)}
              className={`flex flex-col items-start gap-4 p-6 rounded-2xl border transition-all text-left ${
                selectedFormat === format.id
                  ? 'bg-[#F5F9FF] border-[#2F6BFF]'
                  : 'bg-white border-[#E6F0FF] hover:border-[#2F6BFF]/30'
              }`}
            >
              <div className={`p-3 rounded-xl ${selectedFormat === format.id ? 'bg-[#E6F0FF]' : 'bg-[#F5F9FF]'}`}>
                <Icon size={24} className={format.color} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-bold text-[#1F2937] tracking-tight">{format.name}</p>
                  {selectedFormat === format.id && (
                    <CheckCircle2 size={16} className="text-[#2F6BFF]" />
                  )}
                </div>
                <p className="text-[10px] font-medium text-[#6B7280] leading-relaxed">{format.description}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-[#F5F9FF] border border-[#2F6BFF]/20 rounded-2xl p-6 mb-8">
        <div className="flex items-start gap-4">
          <Info size={20} className="text-[#2F6BFF] flex-shrink-0 mt-1" />
          <div>
            <p className="text-sm font-black text-[#2F6BFF] tracking-tighter uppercase mb-2">Export Information</p>
            <ul className="text-xs font-medium text-[#6B7280] space-y-2">
              <li className="flex items-center gap-2">
                <div className="w-1 h-1 bg-[#2F6BFF] rounded-full" />
                <span>Exported data includes all profile information and medical history</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1 h-1 bg-[#2F6BFF] rounded-full" />
                <span>PDF reports include medical disclaimers and clinical timestamps</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1 h-1 bg-[#2F6BFF] rounded-full" />
                <span>Data is current as of the export date and time</span>
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1 h-1 bg-[#2F6BFF] rounded-full" />
                <span>Keep exported files secure and confidential</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <button
        onClick={handleExport}
        disabled={isExporting}
        className="w-full flex items-center justify-center gap-3 px-8 py-5 bg-[#2F6BFF] text-white rounded-2xl font-black uppercase tracking-widest text-sm hover:scale-[0.99] transition-all disabled:opacity-50 shadow-lg shadow-blue-500/20"
      >
        {isExporting ? (
          <>
            <Loader2 size={24} className="animate-spin" />
            <span>Exporting Bio-Data...</span>
          </>
        ) : (
          <>
            <Download size={24} />
            <span>Export {exportFormats.find((f) => f.id === selectedFormat)?.name}</span>
          </>
        )}
      </button>
    </div>
  );
};

export default DataExportSection;
