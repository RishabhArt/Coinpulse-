'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { formatCurrency } from '@/lib/utils';

// Define the type inline to avoid import issues
interface SearchItemCoin {
  id: string;
  name: string;
  symbol: string;
  market_cap_rank: number | null;
  thumb: string;
  large: string;
  data?: {
    price: number;
    price_change_percentage_24h: number;
  };
}

// Declare global timeout type
declare global {
  interface Window {
    searchTimeout?: NodeJS.Timeout;
  }
}

const SearchDropdown = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItemCoin[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const searchCoins = async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error);
      }

      setResults(data.results || []);
    } catch (error) {
      console.error('Search error:', error);
      setError(error instanceof Error ? error.message : 'Search failed');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    
    // Clear previous timeout
    if (window.searchTimeout) {
      clearTimeout(window.searchTimeout);
    }
    
    // Set new timeout
    window.searchTimeout = setTimeout(() => {
      searchCoins(value);
    }, 300);
  };

  const handleCoinSelect = (coinId: string) => {
    router.push(`/coins/${coinId}`);
    setIsOpen(false);
    setQuery('');
    setResults([]);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-1.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
      >
        Search
      </button>

      {isOpen && (
        <div className="absolute top-full mt-1 right-0 bg-gray-900 rounded-lg shadow-lg border border-gray-700 w-64 max-h-80 overflow-hidden z-50">
          <div className="p-3 border-b border-gray-700">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={handleInputChange}
              placeholder="Search coins..."
              className="w-full px-3 py-2 text-sm border border-gray-600 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-800 text-white placeholder-gray-400"
              autoFocus
            />
          </div>

          <div className="max-h-60 overflow-y-auto">
            {loading && (
              <div className="text-center py-6">
                <div className="inline-block animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                <p className="mt-2 text-xs text-gray-300">Searching...</p>
              </div>
            )}

            {error && (
              <div className="text-center py-6 px-3">
                <p className="text-xs text-red-400">{error}</p>
                <button
                  onClick={() => searchCoins(query)}
                  className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                >
                  Retry
                </button>
              </div>
            )}

            {!loading && !error && results.length === 0 && query && (
              <div className="text-center py-6 px-3">
                <p className="text-xs text-gray-300">No results for "{query}"</p>
              </div>
            )}

            {!loading && !error && results.length > 0 && (
              <div className="py-1">
                {results.map((coin, index) => (
                  <div
                    key={`${coin.id}-${index}`}
                    onClick={() => handleCoinSelect(coin.id)}
                    className="flex items-center px-3 py-2 hover:bg-gray-700 cursor-pointer transition-colors border-b border-gray-700 last:border-b-0"
                  >
                    <img
                      src={coin.thumb || coin.large}
                      alt={coin.name}
                      className="w-5 h-5 rounded-full mr-2 flex-shrink-0"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjEyIiBoZWlnaHQ9IjEyIiB4PSI2IiB5PSI2IiByeD0iNiIgZmlsbD0iI0Y1RjVGNyIvPjwvc3ZnPg==';
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center min-w-0">
                          <p className="font-medium text-sm text-white truncate">{coin.name}</p>
                          <p className="ml-1.5 text-xs text-gray-400 font-medium">{coin.symbol.toUpperCase()}</p>
                        </div>
                        <div className="text-right ml-2 flex-shrink-0">
                          {coin.data?.price && (
                            <p className="text-sm font-medium text-white">
                              {formatCurrency(coin.data.price)}
                            </p>
                          )}
                          {coin.data?.price_change_percentage_24h && (
                            <p
                              className={`text-xs font-medium ${
                                coin.data.price_change_percentage_24h >= 0
                                  ? 'text-green-400'
                                  : 'text-red-400'
                              }`}
                            >
                              {coin.data.price_change_percentage_24h >= 0 ? '+' : ''}
                              {coin.data.price_change_percentage_24h.toFixed(2)}%
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchDropdown;
