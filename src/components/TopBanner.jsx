import React, { useState, useEffect, useRef } from 'react';

const TopBanner = () => {
  const [isVisible, setIsVisible] = useState(false);
  const bannerRef = useRef(null);

  useEffect(() => {
    // Kiểm tra xem banner đã được đóng chưa
    const bannerClosed = sessionStorage.getItem('topBannerClosed');
    
    // Chỉ hiện banner nếu chưa được đóng trong session này
    if (!bannerClosed) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    // Lưu trạng thái đã đóng vào sessionStorage (tồn tại trong suốt phiên làm việc)
    sessionStorage.setItem('topBannerClosed', 'true');
  };

  useEffect(() => {
    const updateOffset = () => {
      const height = bannerRef.current?.offsetHeight ?? 0;
      document.documentElement.style.setProperty('--banner-offset', `${height}px`);
    };

    if (!isVisible) {
      document.documentElement.style.setProperty('--banner-offset', '0px');
      return undefined;
    }

    updateOffset();
    window.addEventListener('resize', updateOffset);

    return () => {
      window.removeEventListener('resize', updateOffset);
      document.documentElement.style.setProperty('--banner-offset', '0px');
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      ref={bannerRef}
      className="fixed top-0 left-0 right-0 z-[1001] bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-2xl animate-slideDown"
    >
      <div className="relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-white/20 via-transparent to-white/20 animate-shimmer"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          {/* Content */}
          <div className="flex-1 flex items-center justify-center gap-3 min-w-0">
            {/* Icon with pulse animation */}
            <div className="hidden sm:flex items-center justify-center w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex-shrink-0 animate-pulse">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"/>
              </svg>
            </div>

            {/* Text content */}
            <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left min-w-0">
              <div className="flex items-center gap-2 flex-wrap justify-center sm:justify-start">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/25 backdrop-blur-sm rounded-full text-xs font-black tracking-wide shadow-lg">
                  <span className="w-2 h-2 bg-yellow-300 rounded-full animate-ping absolute"></span>
                  <span className="w-2 h-2 bg-yellow-300 rounded-full relative"></span>
                  NEW SPECIAL
                </span>
                <span className="text-sm sm:text-base font-bold tracking-wide">
                  Get <span className="text-yellow-300 text-lg font-black">20% OFF</span> your first course
                </span>
              </div>
              <div className="hidden md:flex items-center gap-2 text-xs sm:text-sm font-medium opacity-90">
                <span className="px-2 py-0.5 bg-white/20 rounded">Code: WELCOME20</span>
                <span>•</span>
                <span>Free placement test</span>
                <span>•</span>
                <span>Start learning today!</span>
              </div>
            </div>

            {/* CTA Button - Desktop */}
            <button className="hidden lg:flex items-center gap-2 px-5 py-2 bg-white text-blue-600 font-bold text-sm rounded-full hover:bg-yellow-300 hover:text-blue-700 hover:scale-105 transition-all duration-300 shadow-xl whitespace-nowrap">
              Claim Offer
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
              </svg>
            </button>
          </div>

          {/* Close button */}
          <button
            className="flex-shrink-0 flex items-center justify-center w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full text-white text-xl font-bold leading-none transition-all duration-300 hover:bg-white/30 hover:rotate-90 hover:scale-110 group"
            onClick={handleClose}
            aria-label="Close banner"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Mobile CTA */}
        <div className="lg:hidden px-4 pb-3">
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white text-blue-600 font-bold text-sm rounded-full hover:bg-yellow-300 hover:text-blue-700 transition-all duration-300 shadow-xl">
            Claim Your 20% OFF Now
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopBanner;