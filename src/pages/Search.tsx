import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search as SearchIcon, MapPin, User, Calendar, Filter } from 'lucide-react';
import { searchCemetery } from '../data/mockData';
import { SearchResult } from '../types';

const Search: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [filterType, setFilterType] = useState<string>('all');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch();
  };

  const performSearch = () => {
    if (searchQuery.trim().length < 2) {
      setSearchResults([]);
      return;
    }
    
    setIsSearching(true);
    
    // Simulate loading state
    setTimeout(() => {
      const results = searchCemetery(searchQuery);
      setSearchResults(results);
      setIsSearching(false);
    }, 500);
  };

  // Filter results based on selected type
  const filteredResults = filterType === 'all' 
    ? searchResults 
    : searchResults.filter(result => result.type === filterType);

  // Trigger search when query changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim().length >= 2) {
        performSearch();
      }
    }, 300);
    
    return () => clearTimeout(timer);
  }, [searchQuery]);

  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-semibold mb-2">Search</h1>
        <p className="text-gray-600">
          Find graves, plots, or sections in Bolonsori Public Cemetery.
        </p>
      </div>
      
      <div className="card mb-6">
        <div className="flex items-center mb-6">
          <SearchIcon className="h-5 w-5 text-primary mr-2" />
          <h2 className="text-xl font-heading font-semibold">Advanced Search</h2>
        </div>
        
        <form onSubmit={handleSearch}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="md:col-span-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name, plot number, or section..."
                className="input-field w-full"
              />
            </div>
            
            <div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="input-field w-full"
              >
                <option value="all">All Categories</option>
                <option value="interment">Interments</option>
                <option value="plot">Plots</option>
                <option value="section">Sections</option>
              </select>
            </div>
          </div>
          
          <div className="flex justify-end">
            <button type="submit" className="btn btn-primary">
              <SearchIcon className="h-4 w-4 mr-2" />
              Search
            </button>
          </div>
        </form>
      </div>
      
      {/* Search Results */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Filter className="h-5 w-5 text-gray-600 mr-2" />
            <h2 className="text-xl font-heading font-semibold">Search Results</h2>
          </div>
          
          {searchResults.length > 0 && (
            <div className="text-sm text-gray-600">
              {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'} found
            </div>
          )}
        </div>
        
        {isSearching && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
            <p className="mt-2 text-gray-600">Searching cemetery records...</p>
          </div>
        )}
        
        {!isSearching && searchQuery.trim().length >= 2 && filteredResults.length === 0 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-4 inline-block mb-4">
              <SearchIcon className="h-10 w-10 text-gray-400" />
            </div>
            <p className="text-gray-600">No results found for "{searchQuery}"</p>
            <p className="text-gray-500 text-sm mt-2">Try using different keywords or search terms</p>
          </div>
        )}
        
        {!isSearching && filteredResults.length > 0 && (
          <div className="divide-y divide-gray-200">
            {filteredResults.map((result) => (
              <div key={result.id} className="py-4 animated-fade hover:bg-gray-50">
                <div className="flex items-start">
                  <div className="mr-3 mt-1">
                    {result.type === 'interment' ? (
                      <User className="h-6 w-6 text-primary-light" />
                    ) : result.type === 'plot' ? (
                      <MapPin className="h-6 w-6 text-secondary" />
                    ) : (
                      <MapPin className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex justify-between">
                      <h3 className="font-medium">
                        {result.name}
                        <span className="text-sm font-normal text-gray-500 ml-2">
                          ({result.type})
                        </span>
                      </h3>
                      
                      <Link 
                        to={`/map?id=${result.id}&type=${result.type}`}
                        className="text-primary hover:text-primary-light text-sm ml-4"
                      >
                        View on Map
                      </Link>
                    </div>
                    
                    <p className="text-gray-600 text-sm mt-1">{result.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {!isSearching && searchQuery.trim().length < 2 && (
          <div className="text-center py-12">
            <div className="bg-gray-100 rounded-full p-4 inline-block mb-4">
              <SearchIcon className="h-10 w-10 text-gray-400" />
            </div>
            <p className="text-gray-600">Enter at least 2 characters to search</p>
            <p className="text-gray-500 text-sm mt-2">You can search by name, plot number, or section</p>
          </div>
        )}
      </div>
      
      {/* Search Tips */}
      <div className="card bg-blue-50 border border-blue-100">
        <h3 className="font-heading font-semibold mb-3">Search Tips</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li>
            <span className="font-medium">Names:</span> Search by first name, last name, or full name
          </li>
          <li>
            <span className="font-medium">Plots:</span> Search by plot number (e.g., "1-001")
          </li>
          <li>
            <span className="font-medium">Sections:</span> Search by section name (e.g., "Memorial Garden")
          </li>
          <li>
            <span className="font-medium">Filters:</span> Use the dropdown to narrow results by category
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Search;