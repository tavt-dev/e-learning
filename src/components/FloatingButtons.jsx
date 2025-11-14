import React, { useState, useEffect } from 'react';

const FloatingButtons = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handlePhoneClick = () => {
    window.location.href = 'tel:+1-800-ELEARN';
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:hello@elearning.com';
  };

  const handleChatClick = () => {
    window.open('https://tawk.to/chat', '_blank');
  };

  return (
    <div className="fixed right-6 bottom-6 z-[999] flex flex-col items-end gap-3">
      <div className={`flex flex-col items-end gap-3 transition-all duration-300`}>
        {isExpanded && (
          <div className="flex flex-col gap-2 animate-[slideUp_300ms_ease-out]">
            <button
              className="flex items-center gap-3 px-4 py-3 bg-green-500 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-green-600 hover:shadow-xl hover:-translate-y-1 group"
              onClick={handlePhoneClick}
              aria-label="Call us"
              title="Call: +1-800-ELEARN"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
              </svg>
              <span className="text-sm font-semibold whitespace-nowrap">Call Us</span>
            </button>

            <button
              className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-blue-700 hover:shadow-xl hover:-translate-y-1 group"
              onClick={handleEmailClick}
              aria-label="Email us"
              title="Email: hello@elearning.com"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <span className="text-sm font-semibold whitespace-nowrap">Email</span>
            </button>

            <button
              className="flex items-center gap-3 px-4 py-3 bg-purple-500 text-white rounded-full shadow-lg transition-all duration-300 hover:bg-purple-600 hover:shadow-xl hover:-translate-y-1 group"
              onClick={handleChatClick}
              aria-label="Live chat"
              title="Start live chat"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="flex-shrink-0">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
              <span className="text-sm font-semibold whitespace-nowrap">Live Chat</span>
            </button>
          </div>
        )}

        <button
          className={`w-14 h-14 flex items-center justify-center bg-primary text-white rounded-full shadow-lg transition-all duration-300 hover:bg-primary-dark hover:shadow-xl hover:scale-110 ${isExpanded ? 'rotate-45' : ''}`}
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? 'Close contact menu' : 'Open contact menu'}
        >
          {isExpanded ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
          )}
        </button>
      </div>

      {showScrollTop && (
        <button
          className="w-14 h-14 flex items-center justify-center bg-white text-gray-700 rounded-full shadow-lg border-2 border-gray-200 transition-all duration-300 hover:bg-gray-100 hover:border-primary hover:text-primary hover:shadow-xl hover:scale-110 animate-[fadeIn_300ms_ease-out]"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="18 15 12 9 6 15"></polyline>
          </svg>
        </button>
      )}

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
};

export default FloatingButtons;
