import React, { useState } from 'react';
import { PencilLine, Search, ChevronRight } from 'lucide-react';

interface Suggestion {
  id: string;
  name: string;
  category: string;
}

interface ManualEntryProps {
  onSearch: (ingredient: string) => void;
}

const ManualEntry = ({ onSearch }: ManualEntryProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const mockSuggestions: Suggestion[] = [
    { id: '1', name: 'Wheat Flour', category: 'Grains' },
    { id: '2', name: 'Sugar', category: 'Sweeteners' },
    { id: '3', name: 'Palm Oil', category: 'Oils' },
    { id: '4', name: 'Milk Powder', category: 'Dairy' },
    { id: '5', name: 'Soy Lecithin', category: 'Additives' },
    { id: '6', name: 'Cocoa Powder', category: 'Flavoring' },
    { id: '7', name: 'Salt', category: 'Seasonings' },
    { id: '8', name: 'Baking Soda', category: 'Leavening Agents' },
  ];

  const filteredSuggestions = searchTerm.length > 0
    ? mockSuggestions.filter((s) => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    : [];

  const handleInputChange = (value: string) => {
    setSearchTerm(value);
    setShowSuggestions(value.length > 0);
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setSearchTerm(suggestion.name);
    setShowSuggestions(false);
    onSearch(suggestion.name);
  };

  const handleSearch = () => {
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      setShowSuggestions(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="bg-[#141414] rounded-3xl border border-[#222222] p-8 shadow-xl">
      <div className="flex flex-col items-center gap-8">
        <div className="p-8 bg-[#00FF88]/10 rounded-full border border-[#00FF88]/20">
          <PencilLine size={64} className="text-[#00FF88]" />
        </div>
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-black text-white tracking-tighter">Manual Intelligence</h3>
          <p className="text-gray-500 font-medium">Type the ingredient name for biological analysis</p>
        </div>
        <div className="w-full max-w-md relative">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter ingredient name..."
              className="w-full px-6 py-4 pr-16 bg-black border border-[#222222] rounded-2xl text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-[#00FF88]/20 focus:border-[#00FF88] transition-all"
            />
            <button
              onClick={handleSearch}
              disabled={!searchTerm.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-[#00FF88] text-black rounded-xl hover:scale-[0.97] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Search size={20} />
            </button>
          </div>
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-4 bg-[#141414] border border-[#222222] rounded-2xl shadow-2xl max-h-64 overflow-y-auto z-20 p-2">
              {filteredSuggestions.map((suggestion) => (
                <button
                  key={suggestion.id}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 rounded-xl transition-all text-left group"
                >
                  <div>
                    <p className="font-bold text-white tracking-tight">{suggestion.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{suggestion.category}</p>
                  </div>
                  <ChevronRight size={16} className="text-gray-600 group-hover:text-[#00FF88] transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-wrap gap-2 justify-center">
          {['Sugar', 'Salt', 'Wheat', 'Milk', 'Soy'].map((quick) => (
            <button
              key={quick}
              onClick={() => {
                setSearchTerm(quick);
                onSearch(quick);
              }}
              className="px-5 py-2 bg-white/5 text-gray-400 rounded-xl text-xs font-bold hover:bg-[#00FF88] hover:text-black transition-all border border-white/5"
            >
              {quick}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ManualEntry;
