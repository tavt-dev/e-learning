import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { productService } from '../services';

const SearchBar = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const searchProducts = async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowResults(false);
      return;
    }

    setIsLoading(true);
    try {
      const results = await productService.searchProducts(query);
      setSearchResults(results || []);
      setShowResults(true);
    } catch (error) {
      console.error('Search error:', error);
      const mockCourses = [
        {
          id: 1,
          name: 'Business English for Professionals',
          price: 79,
          image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
          id: 2,
          name: 'IELTS Preparation - Speaking & Writing',
          price: 89,
          image: 'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=600'
        },
        {
          id: 3,
          name: 'English for Beginners - Complete Foundation',
          price: 49,
          image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=600'
        }
      ];
      const filtered = mockCourses.filter(c =>
        c.name.toLowerCase().includes(query.toLowerCase())
      );
      setSearchResults(filtered);
      setShowResults(true);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchProducts(searchTerm);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
      setShowResults(false);
      setSearchTerm('');
    }
  };

  const handleProductClick = (course) => {
    navigate(`/course/${course.id}`);
    setShowResults(false);
    setSearchTerm('');
  };

  const handleFocus = () => {
    if (searchTerm.trim() && searchResults.length > 0) {
      setShowResults(true);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative w-full" ref={searchRef}>
      <form onSubmit={handleSubmit} className="w-full">
        <div className="relative w-full">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" width="18" height="18" viewBox="0 0 20 20" fill="none">
            <path d="M19 19L13.8 13.8M16 8.5C16 12.6421 12.6421 16 8.5 16C4.35786 16 1 12.6421 1 8.5C1 4.35786 4.35786 1 8.5 1C12.6421 1 16 4.35786 16 8.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Search for courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onFocus={handleFocus}
            className="w-full h-11 pl-12 pr-10 py-2 border border-gray-200 rounded-lg text-sm transition-all duration-300 bg-white focus:outline-none focus:border-primary focus:shadow-[0_0_0_4px_rgba(37,99,235,0.1),0_4px_8px_rgba(0,0,0,0.08)] focus:-translate-y-px hover:border-gray-400 hover:shadow-sm"
          />
          {searchTerm && (
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center text-gray-400 text-xl font-bold leading-none transition-all duration-200 hover:text-gray-600 hover:bg-gray-100 rounded"
              onClick={() => {
                setSearchTerm('');
                setSearchResults([]);
                setShowResults(false);
              }}
            >
              ×
            </button>
          )}
        </div>
      </form>

      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl max-h-[400px] overflow-y-auto z-50">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-3 py-8">
              <div className="w-8 h-8 border-2 border-gray-200 border-t-primary rounded-full animate-spin"></div>
              <span className="text-sm text-gray-600">Searching...</span>
            </div>
          ) : searchResults.length > 0 ? (
            <div>
              {searchResults.slice(0, 5).map((course) => (
                <div
                  key={course.id}
                  className="flex items-center gap-4 p-4 cursor-pointer transition-all duration-200 hover:bg-gray-50"
                  onClick={() => handleProductClick(course)}
                >
                  <img
                    src={course.image || '/placeholder.jpg'}
                    alt={course.name}
                    className="w-16 h-16 object-cover rounded-md flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold text-gray-900 mb-1 line-clamp-2">{course.name}</h4>
                    <p className="text-sm font-bold text-primary">${course.price}</p>
                  </div>
                </div>
              ))}
              {searchResults.length > 5 && (
                <div className="border-t border-gray-200 p-3">
                  <button
                    className="w-full py-2 px-4 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary/5 rounded"
                    onClick={() => {
                      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
                      setShowResults(false);
                      setSearchTerm('');
                    }}
                  >
                    View all {searchResults.length} courses
                  </button>
                </div>
              )}
            </div>
          ) : searchTerm && (
            <div className="py-8 text-center">
              <p className="text-sm text-gray-600">No courses found</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
