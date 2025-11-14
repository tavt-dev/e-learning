import React from 'react';
import { useAuth } from '../contexts';

export default function AdminSidebar({ activeTab, setActiveTab, unreadMessages = 0, unreadNotifications = 0 }) {
  const { user } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊', color: '#3B82F6' },
    { id: 'products', label: 'Courses', icon: '📚', color: '#D70010' },
    { id: 'students', label: 'Students', icon: '👥', color: '#10B981' },
    { id: 'messages', label: 'Messages', icon: '💬', badge: unreadMessages, color: '#1EA75A' },
    { id: 'notifications', label: 'Notifications', icon: '🔔', badge: unreadNotifications, color: '#8B5CF6' },
    { id: 'settings', label: 'Settings', icon: '⚙️', color: '#6B6B6B' }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-screen flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black text-gray-900">E-Learning</span>
            <span className="text-xs text-gray-500 font-semibold">ADMIN PANEL</span>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {menuItems.map((item) => (
          <button
            key={item.id}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 relative group ${
              activeTab === item.id
                ? 'bg-primary text-white shadow-lg'
                : 'text-gray-700 hover:bg-gray-100'
            }`}
            onClick={() => setActiveTab(item.id)}
            style={activeTab === item.id ? { backgroundColor: item.color } : {}}
          >
            <span className="text-xl">{item.icon}</span>
            <span className="font-medium text-sm flex-1 text-left">{item.label}</span>
            {item.badge > 0 && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full min-w-[20px] text-center">
                {item.badge}
              </span>
            )}
            {activeTab === item.id && (
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-l-full"></div>
            )}
          </button>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center text-white font-bold text-lg">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm text-gray-900 truncate">{user?.username || 'Admin'}</div>
            <div className="text-xs text-gray-500">Administrator</div>
          </div>
        </div>
      </div>
    </div>
  );
}
