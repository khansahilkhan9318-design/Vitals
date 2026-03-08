import React, { useState } from 'react';
import { CheckCircle2, Pencil, X, AlertCircle } from 'lucide-react';

interface DetectedItem {
  id: string;
  name: string;
  confidence: number;
  position: { x: number; y: number };
  quantity: string;
  calories: number;
}

interface DetectedItemsOverlayProps {
  mealImage: string;
  detectedItems: DetectedItem[];
  onItemCorrection: (itemId: string, newName: string) => void;
}

const DetectedItemsOverlay = ({ mealImage, detectedItems, onItemCorrection }: DetectedItemsOverlayProps) => {
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleEditStart = (item: DetectedItem) => {
    setEditingItem(item.id);
    setEditValue(item.name);
  };

  const handleEditSave = (itemId: string) => {
    if (editValue.trim()) {
      onItemCorrection(itemId, editValue.trim());
    }
    setEditingItem(null);
    setEditValue('');
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 0.8) return 'text-[#00FF88]';
    if (confidence >= 0.6) return 'text-yellow-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-8">
      <div className="relative rounded-3xl overflow-hidden bg-black border border-[#222222] shadow-2xl">
        <img
          src={mealImage}
          alt="Uploaded meal photo with AI-detected food items and nutritional markers"
          className="w-full h-auto"
          referrerPolicy="no-referrer"
        />
        {detectedItems.map((item) => (
          <div
            key={item.id}
            className="absolute"
            style={{
              left: `${item.position.x}%`,
              top: `${item.position.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <button
              onClick={() => setSelectedItem(selectedItem === item.id ? null : item.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-2xl transition-all border ${
                selectedItem === item.id
                  ? 'bg-[#00FF88] text-black border-[#00FF88] scale-110 z-20'
                  : 'bg-black/80 text-white border-white/20 hover:scale-105 z-10'
              }`}
            >
              <CheckCircle2 size={16} className={getConfidenceColor(item.confidence)} />
              <span className="text-sm font-bold tracking-tight">{item.name}</span>
            </button>
            {selectedItem === item.id && (
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-72 bg-[#141414] rounded-2xl shadow-2xl border border-[#222222] p-6 z-30">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-black text-white tracking-tighter text-lg">{item.name}</h4>
                  <button
                    onClick={() => setSelectedItem(null)}
                    className="p-2 rounded-xl hover:bg-white/5 transition-all text-gray-500 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                </div>
                <div className="space-y-4 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Confidence</span>
                    <span className={`font-black tracking-tighter text-lg ${getConfidenceColor(item.confidence)}`}>
                      {(item.confidence * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Quantity</span>
                    <span className="font-bold text-white tracking-tight">{item.quantity}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Calories</span>
                    <span className="font-black text-white tracking-tighter text-lg">{item.calories} kcal</span>
                  </div>
                  <button
                    onClick={() => handleEditStart(item)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/5 text-white border border-white/10 rounded-xl font-bold hover:bg-white/10 transition-all mt-2"
                  >
                    <Pencil size={16} />
                    <span>Correct Intelligence</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
        <h3 className="text-xl font-black text-white tracking-tighter mb-6 uppercase tracking-widest text-xs text-gray-500">Detected Biological Items</h3>
        <div className="space-y-3">
          {detectedItems.map((item) => (
            <div key={item.id} className="flex items-center justify-between p-5 bg-black/40 border border-[#222222] rounded-2xl hover:border-[#00FF88]/30 transition-all group">
              {editingItem === item.id ? (
                <div className="flex items-center gap-3 flex-1">
                  <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    className="flex-1 px-4 py-3 bg-black border border-[#222222] rounded-xl text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#00FF88]/20 focus:border-[#00FF88] transition-all"
                    autoFocus
                  />
                  <button
                    onClick={() => handleEditSave(item.id)}
                    className="p-3 bg-[#00FF88] text-black rounded-xl hover:scale-[0.97] transition-all"
                  >
                    <CheckCircle2 size={20} />
                  </button>
                  <button
                    onClick={() => setEditingItem(null)}
                    className="p-3 bg-red-400/10 text-red-400 border border-red-400/20 rounded-xl hover:bg-red-400/20 transition-all"
                  >
                    <X size={20} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-5">
                    <div className={`p-3 rounded-xl bg-black border border-[#222222] ${getConfidenceColor(item.confidence)}`}>
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <p className="font-black text-white tracking-tighter text-lg">{item.name}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{item.quantity}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <p className="text-2xl font-black text-white tracking-tighter">{item.calories}</p>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">kcal</p>
                    </div>
                    <button
                      onClick={() => handleEditStart(item)}
                      className="p-3 bg-white/5 text-gray-500 border border-white/10 rounded-xl hover:bg-white/10 hover:text-white transition-all"
                    >
                      <Pencil size={18} />
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetectedItemsOverlay;
