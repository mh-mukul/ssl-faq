
import React, { useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  placeholder?: string;
  className?: string;
}

const SearchBar = ({ placeholder = "Search for answers...", className }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);
  
  const handleClear = () => {
    setQuery('');
  };

  return (
    <div 
      className={`search-bar-container ${focused ? 'ring-2 ring-ssl-blue/20' : ''} ${className}`}
    >
      <div className="flex items-center w-full bg-white rounded-full px-4 py-3">
        <Search className="w-5 h-5 text-ssl-gray/60 mr-3" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-none outline-none text-sm text-ssl-dark placeholder-ssl-gray/60"
        />
        {query && (
          <button 
            onClick={handleClear}
            className="p-1 text-ssl-gray/60 hover:text-ssl-dark transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
