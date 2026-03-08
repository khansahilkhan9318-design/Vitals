import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

interface HistorySearchProps {
  onSearch: (query: string) => void;
}

const HistorySearch = ({ onSearch }: HistorySearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (value: string) => {
    setSearchQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setSearchQuery('');
    onSearch('');
  };

  return (
    <div className="relative group">
      <div className="relative">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6B7280] group-focus-within:text-[#2F6BFF] transition-colors"
        />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search health history, reports, or meals..."
          className="w-full pl-12 pr-12 py-4 bg-white border border-[#E6F0FF] rounded-2xl text-[#1F2937] placeholder:text-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#2F6BFF]/20 focus:border-[#2F6BFF] transition-all shadow-sm"
        />
        {searchQuery && (
          <button
            onClick={clearSearch}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-[#F5F9FF] transition-all"
            aria-label="Clear search"
          >
            <X size={16} className="text-[#6B7280]" />
          </button>
        )}
      </div>
    </div>
  );
};

export default HistorySearch;
