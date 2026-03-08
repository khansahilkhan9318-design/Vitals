import React, { useState } from 'react';
import { 
  QrCode, 
  PencilLine, 
  Camera, 
  HelpCircle, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle,
  History,
  ChevronRight,
  Utensils,
  FileText
} from 'lucide-react';

interface HistoryItem {
  id: string;
  productName: string;
  productImage: string;
  productImageAlt: string;
  scanDate: string;
  scanMethod: 'barcode' | 'manual' | 'image' | 'meal' | 'report';
  healthScore: number;
  compatibility: 'safe' | 'caution' | 'avoid';
}

interface ScanHistoryProps {
  onItemClick: (item: HistoryItem) => void;
}

const ScanHistory = ({ onItemClick }: ScanHistoryProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const mockHistory: HistoryItem[] = [
    {
      id: '1',
      productName: 'Whole Wheat Bread',
      productImage: "https://picsum.photos/seed/bread/200/200",
      productImageAlt: 'Whole wheat bread',
      scanDate: '2026-03-07',
      scanMethod: 'barcode',
      healthScore: 78,
      compatibility: 'safe'
    },
    {
      id: '2',
      productName: 'Almond Milk',
      productImage: "https://picsum.photos/seed/milk/200/200",
      productImageAlt: 'Almond milk',
      scanDate: '2026-03-06',
      scanMethod: 'manual',
      healthScore: 85,
      compatibility: 'safe'
    },
    {
      id: '3',
      productName: 'Dark Chocolate Bar',
      productImage: "https://picsum.photos/seed/chocolate/200/200",
      productImageAlt: 'Dark chocolate',
      scanDate: '2026-03-05',
      scanMethod: 'image',
      healthScore: 65,
      compatibility: 'caution'
    },
    {
      id: '4',
      productName: 'Peanut Butter',
      productImage: "https://picsum.photos/seed/peanut/200/200",
      productImageAlt: 'Peanut butter',
      scanDate: '2026-03-04',
      scanMethod: 'barcode',
      healthScore: 45,
      compatibility: 'avoid'
    }
  ];

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'barcode': return QrCode;
      case 'manual': return PencilLine;
      case 'image': return Camera;
      case 'meal': return Utensils;
      case 'report': return FileText;
      default: return HelpCircle;
    }
  };

  const getCompatibilityColor = (compatibility: string) => {
    switch (compatibility) {
      case 'safe': return 'text-emerald-400';
      case 'caution': return 'text-yellow-400';
      case 'avoid': return 'text-red-400';
      default: return 'text-gray-500';
    }
  };

  const getCompatibilityIcon = (compatibility: string) => {
    switch (compatibility) {
      case 'safe': return CheckCircle2;
      case 'caution': return AlertTriangle;
      case 'avoid': return XCircle;
      default: return HelpCircle;
    }
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <History size={24} className="text-[#00FF88]" />
          <h3 className="text-xl font-black text-white tracking-tighter">Recent Intelligence</h3>
        </div>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs font-bold uppercase tracking-widest text-[#00FF88] hover:underline"
        >
          {isExpanded ? 'Show Less' : 'View All'}
        </button>
      </div>
      <div className="space-y-3">
        {(isExpanded ? mockHistory : mockHistory.slice(0, 3)).map((item) => {
          const MethodIcon = getMethodIcon(item.scanMethod);
          const CompIcon = getCompatibilityIcon(item.compatibility);
          return (
            <button
              key={item.id}
              onClick={() => onItemClick(item)}
              className="w-full flex items-center gap-5 p-4 bg-black/40 hover:bg-white/5 rounded-2xl border border-[#222222] hover:border-[#00FF88]/30 transition-all text-left group"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#222222] flex-shrink-0 bg-black">
                <img
                  src={item.productImage}
                  alt={item.productImageAlt}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-white truncate tracking-tight text-lg">{item.productName}</p>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-1.5">
                    <MethodIcon size={12} className="text-gray-600" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{item.scanMethod}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
                    {new Date(item.scanDate).toLocaleDateString()}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="text-lg font-black text-[#00FF88] tracking-tighter">{item.healthScore}</span>
                  <CompIcon
                    size={16}
                    className={getCompatibilityColor(item.compatibility)}
                  />
                </div>
                <ChevronRight size={16} className="text-gray-800 group-hover:text-[#00FF88] transition-colors" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ScanHistory;
