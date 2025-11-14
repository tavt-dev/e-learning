import React, { useEffect } from 'react';

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ'
  };

  const typeStyles = {
    success: 'bg-green-500 border-green-600',
    error: 'bg-red-500 border-red-600',
    warning: 'bg-yellow-500 border-yellow-600',
    info: 'bg-blue-500 border-blue-600'
  };

  return (
    <div className={`flex items-center gap-3 min-w-[300px] px-4 py-3 ${typeStyles[type]} text-white rounded-lg shadow-lg border-l-4 animate-[slideInRight_300ms_ease-out]`}>
      <div className="flex items-center justify-center w-8 h-8 bg-white/20 rounded-full text-lg font-bold flex-shrink-0">
        {icons[type]}
      </div>
      <div className="flex-1 text-sm font-medium">{message}</div>
      <button 
        className="flex items-center justify-center w-6 h-6 text-white text-xl font-bold leading-none transition-all duration-200 hover:bg-white/20 rounded" 
        onClick={onClose}
      >
        ×
      </button>
      
      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(100px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}
