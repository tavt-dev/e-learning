import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../contexts/CartContext";
import { MENU_ITEMS, ROUTES } from "../constants";

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();
  const { totalItems } = useCart();
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);
  const userInitial = user?.username?.charAt(0)?.toUpperCase() || "E";

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setIsUserMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsUserMenuOpen(false);
  }, [location.pathname]);

  const handleMouseEnter = (itemId) => {
    setActiveDropdown(itemId);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    setIsUserMenuOpen(false);
    navigate(ROUTES.HOME);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setIsUserMenuOpen(false);
  };

  const userMenuItems = [
    {
      id: "account",
      label: "Trang cá nhân",
      description: "Quản lý hồ sơ và bảo mật",
      action: () => handleNavigate(ROUTES.ACCOUNT),
    },
    {
      id: "learning",
      label: "Lộ trình học",
      description: "Khóa học của tôi",
      action: () => handleNavigate(ROUTES.MY_LEARNING),
    },
    {
      id: "wishlist",
      label: "Danh sách yêu thích",
      description: "Khóa học đã lưu",
      action: () => handleNavigate("/account/wishlist"),
    },
    {
      id: "cart",
      label: "Giỏ hàng",
      description: "Các khóa đang chọn",
      action: () => handleNavigate(ROUTES.CART),
    },
  ];

  const isActiveLink = (path) => {
    return location.pathname === path;
  };

  return (
    <>
      <header
        className="fixed left-0 right-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-gray-200/50 shadow-lg"
        style={{ top: 'var(--banner-offset, 0px)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 pointer-events-none"></div>
        
        <div className="w-full px-4 sm:px-6 lg:px-8 relative">
          <div className="flex items-center justify-between h-20 gap-6">
            {/* Logo with Enhanced Design */}
            <div 
              className="flex items-center gap-3 flex-shrink-0 group cursor-pointer relative"
              onClick={() => handleNavigate(ROUTES.HOME)}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" fillOpacity="0.9"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent tracking-tight">
                  E-Learning
                </span>
                <p className="text-xs font-medium text-gray-500 -mt-1 tracking-wide">Learn. Grow. Excel.</p>
              </div>
            </div>

            {/* Desktop Navigation with Glass Effect */}
            <nav className="hidden lg:flex items-center gap-1 flex-1 justify-center">
              {MENU_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => item.hasDropdown && handleMouseEnter(item.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    onClick={() => handleNavigate(item.link)}
                    className={`relative flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-2xl transition-all duration-300 hover:scale-105 group overflow-hidden ${
                      isActiveLink(item.link) 
                        ? 'text-white shadow-lg' 
                        : 'text-gray-700 hover:text-blue-600'
                    }`}
                  >
                    {isActiveLink(item.link) && (
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl"></div>
                    )}
                    <div className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                      isActiveLink(item.link) 
                        ? 'bg-transparent' 
                        : 'bg-gray-100/0 group-hover:bg-gradient-to-r group-hover:from-blue-50 group-hover:via-purple-50 group-hover:to-pink-50'
                    }`}></div>
                    <span className="relative z-10">{item.name}</span>
                    {item.hasDropdown && (
                      <svg
                        className={`relative z-10 w-4 h-4 transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                      </svg>
                    )}
                  </button>

                  {item.hasDropdown && activeDropdown === item.id && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[420px] animate-fadeIn">
                      <div className="bg-white/90 backdrop-blur-2xl rounded-3xl border border-gray-200/50 shadow-2xl p-8 relative overflow-hidden">
                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                        <div className="grid grid-cols-2 gap-8">
                          {item.dropdown.map((section, index) => (
                            <div key={index} className="space-y-4">
                              <h4 className="text-xs font-black text-gray-900 uppercase tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-5 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600 rounded-full shadow-lg"></div>
                                {section.title}
                              </h4>
                              <ul className="space-y-1">
                                {section.items.map((subItem, subIndex) => (
                                  <li key={subIndex}>
                                    <button
                                      onClick={() => handleNavigate(item.link)}
                                      className="block w-full text-left px-4 py-2.5 text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:via-purple-50 hover:to-pink-50 rounded-xl transition-all duration-200 hover:scale-105 hover:shadow-md"
                                    >
                                      {subItem}
                                    </button>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Premium Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-md">
              <div className="relative w-full group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                <input
                  type="text"
                  placeholder="Search courses..."
                  className="relative w-full px-5 py-3 pl-12 pr-5 text-sm font-medium bg-gray-50/50 backdrop-blur-xl border border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white/80 transition-all duration-300 placeholder:text-gray-400"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && e.target.value) {
                      handleNavigate(`/search?q=${encodeURIComponent(e.target.value)}`);
                    }
                  }}
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <svg 
                    className="w-4 h-4 text-white"
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </div>
              </div>
            </div>

            {/* Premium Action Buttons */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* Search - Mobile */}
              <button
                className="lg:hidden relative p-3 text-gray-600 hover:text-blue-600 rounded-2xl transition-all duration-300 hover:scale-110 group overflow-hidden"
                onClick={() => handleNavigate('/search')}
                aria-label="Search"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </button>

              {/* Auth Buttons / User Menu */}
              {!isAuthenticated ? (
                <>
                  <div className="hidden lg:flex items-center gap-2 mr-2">
                    <button
                      className="px-4 py-2 text-sm font-semibold text-blue-600 bg-white border border-blue-100 rounded-xl hover:border-blue-300 hover:text-blue-700 transition-all duration-200"
                      onClick={() => handleNavigate(ROUTES.LOGIN)}
                    >
                      Đăng nhập
                    </button>
                    <button
                      className="px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-transform duration-200"
                      onClick={() => handleNavigate(ROUTES.REGISTER)}
                    >
                      Đăng ký
                    </button>
                  </div>
                  <button
                    className="lg:hidden px-3 py-2 text-sm font-semibold text-blue-600 bg-white border border-blue-100 rounded-xl shadow-sm"
                    onClick={() => handleNavigate(ROUTES.LOGIN)}
                  >
                    Đăng nhập
                  </button>
                </>
              ) : (
                <>
                  <div className="relative hidden lg:flex items-center" ref={userMenuRef}>
                    <button
                      className="flex items-center gap-3 px-3 py-1.5 text-left rounded-2xl border border-gray-100 bg-white/70 hover:bg-white shadow-sm hover:shadow-md transition-all duration-200"
                      onClick={() => setIsUserMenuOpen((prev) => !prev)}
                      aria-haspopup="true"
                      aria-expanded={isUserMenuOpen}
                    >
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white font-black flex items-center justify-center shadow-lg">
                        {userInitial}
                      </div>
                      <div className="text-left">
                        <p className="text-xs text-gray-500 mb-0.5">Xin chào</p>
                        <p className="text-sm font-semibold text-gray-900 max-w-[140px] truncate">{user?.username}</p>
                      </div>
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isUserMenuOpen ? 'rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        strokeWidth="2"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>

                    {isUserMenuOpen && (
                      <div className="absolute right-0 top-full mt-3 w-64 bg-white/95 backdrop-blur-xl rounded-3xl border border-gray-100 shadow-2xl overflow-hidden">
                        <div className="px-5 py-4 border-b border-gray-100">
                          <p className="text-xs uppercase text-gray-400 tracking-wider">Đăng nhập bằng</p>
                          <p className="text-sm font-semibold text-gray-900 truncate">{user?.email}</p>
                        </div>
                        <div className="py-2">
                          {userMenuItems.map((item) => (
                            <button
                              key={item.id}
                              className="w-full px-5 py-3 text-left hover:bg-gradient-to-r hover:from-blue-50 hover:via-purple-50 hover:to-pink-50 transition-all duration-200"
                              onClick={item.action}
                            >
                              <p className="text-sm font-semibold text-gray-900">{item.label}</p>
                              <p className="text-xs text-gray-500">{item.description}</p>
                            </button>
                          ))}
                        </div>
                        <div className="px-5 py-3 border-t border-gray-100">
                          <button
                            className="w-full px-4 py-2 text-sm font-semibold text-red-600 bg-red-50 rounded-xl hover:bg-red-100 transition-colors duration-200"
                            onClick={handleLogout}
                          >
                            Đăng xuất
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    className="lg:hidden flex items-center justify-center w-10 h-10 rounded-2xl bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white font-black shadow-lg"
                    onClick={() => handleNavigate(ROUTES.ACCOUNT)}
                    aria-label="Tài khoản"
                  >
                    {userInitial}
                  </button>
                </>
              )}

              {/* Wishlist with Heartbeat */}
              <button
                className="relative p-3 text-gray-600 hover:text-red-500 rounded-2xl transition-all duration-300 hover:scale-110 group overflow-hidden"
                onClick={() => {
                  if (isAuthenticated) {
                    handleNavigate('/account/wishlist');
                  } else {
                    handleNavigate(ROUTES.LOGIN);
                  }
                }}
                aria-label="Wishlist"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10 group-hover:fill-red-500 transition-all duration-300 group-hover:animate-pulse">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </button>

              {/* Premium Cart */}
              <button
                className="relative p-3 text-gray-600 hover:text-blue-600 rounded-2xl transition-all duration-300 hover:scale-110 group overflow-hidden"
                onClick={() => handleNavigate(ROUTES.CART)}
                aria-label="Cart"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="relative z-10">
                  <circle cx="9" cy="21" r="1"></circle>
                  <circle cx="20" cy="21" r="1"></circle>
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] flex items-center justify-center bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-xs font-black rounded-full px-2 shadow-xl border-2 border-white animate-bounce">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden relative p-3 text-gray-600 hover:text-blue-600 rounded-2xl transition-all duration-300 hover:scale-110 group overflow-hidden"
                onClick={handleMobileMenuToggle}
                aria-label="Menu"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5"
                  className={`relative z-10 transition-all duration-300 ${isMobileMenuOpen ? 'hidden' : 'block'}`}
                >
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
                <svg 
                  width="24" 
                  height="24" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2.5"
                  className={`relative z-10 transition-all duration-300 ${isMobileMenuOpen ? 'block' : 'hidden'}`}
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Search Bar with Glass Effect */}
          <div className="lg:hidden pb-4">
            <div className="relative w-full group">
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full px-5 py-3 pl-12 pr-5 text-sm font-medium bg-gray-50/50 backdrop-blur-xl border border-gray-200/50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent focus:bg-white/80 transition-all duration-300 placeholder:text-gray-400"
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && e.target.value) {
                    handleNavigate(`/search?q=${encodeURIComponent(e.target.value)}`);
                  }
                }}
              />
              <div className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg 
                  className="w-4 h-4 text-white"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  strokeWidth="2.5"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Mobile Menu */}
        {isMobileMenuOpen && (
          <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-40 lg:hidden pt-20 animate-fadeIn"
            onClick={handleMobileMenuToggle}
          >
            <div
              className="bg-white/95 backdrop-blur-2xl w-full max-w-sm ml-auto h-full shadow-2xl animate-slideInRight relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
              
              <div className="flex flex-col h-full">
                {/* Mobile Menu Header */}
                <div className="p-6 border-b border-gray-200/50">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">Menu</h3>
                    <button
                      className="p-2.5 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-all duration-200 hover:scale-110"
                      onClick={handleMobileMenuToggle}
                      aria-label="Close"
                    >
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                      </svg>
                    </button>
                  </div>
                  {isAuthenticated && user && (
                    <div className="relative overflow-hidden p-5 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 rounded-2xl border border-gray-200/50 shadow-lg">
                      <div className="flex items-center gap-4">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full blur-md opacity-50"></div>
                          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 flex items-center justify-center shadow-xl">
                            <span className="text-white font-black text-xl">
                              {user?.username?.charAt(0).toUpperCase()}
                            </span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-gray-900 truncate">{user?.username}</p>
                          <p className="text-xs font-medium text-gray-600 truncate">{user?.email}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Mobile Navigation */}
                <nav className="flex-1 overflow-y-auto p-6">
                  <div className="space-y-2">
                    {MENU_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => handleNavigate(item.link)}
                        className={`relative flex items-center justify-between w-full px-5 py-4 text-sm font-bold rounded-2xl transition-all duration-300 group overflow-hidden ${
                          isActiveLink(item.link)
                            ? 'text-white shadow-xl scale-105'
                            : 'text-gray-700 hover:scale-105 hover:shadow-lg'
                        }`}
                      >
                        {isActiveLink(item.link) && (
                          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl"></div>
                        )}
                        <div className={`absolute inset-0 rounded-2xl transition-all duration-300 ${
                          isActiveLink(item.link) 
                            ? 'bg-transparent' 
                            : 'bg-gray-100/0 group-hover:bg-gradient-to-r group-hover:from-blue-50 group-hover:via-purple-50 group-hover:to-pink-50'
                        }`}></div>
                        <span className="relative z-10">{item.name}</span>
                        <svg 
                          className={`relative z-10 w-5 h-5 transition-transform duration-300 ${
                            isActiveLink(item.link) ? 'text-white' : 'text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1'
                          }`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                          strokeWidth="2.5"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    ))}
                  </div>
                </nav>

                {/* Premium Mobile Menu Footer */}
                <div className="p-6 border-t border-gray-200/50 space-y-3 bg-gradient-to-b from-transparent to-gray-50/50">
                  {isAuthenticated ? (
                    <>
                      <button
                        onClick={() => handleNavigate(ROUTES.ACCOUNT)}
                        className="block w-full px-5 py-3.5 text-sm font-bold text-center text-gray-700 bg-white/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl hover:bg-white hover:border-gray-300 hover:scale-105 transition-all duration-300 shadow-lg"
                      >
                        My Account
                      </button>
                      <button
                        className="relative block w-full px-5 py-3.5 text-sm font-black text-center text-white rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-2xl group"
                        onClick={handleLogout}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10">Sign Out</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => handleNavigate(ROUTES.LOGIN)}
                        className="block w-full px-5 py-3.5 text-sm font-bold text-center text-gray-700 bg-white/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl hover:bg-white hover:border-gray-300 hover:scale-105 transition-all duration-300 shadow-lg"
                      >
                        Sign In
                      </button>
                      <button
                        onClick={() => handleNavigate(ROUTES.REGISTER)}
                        className="relative block w-full px-5 py-3.5 text-sm font-black text-center text-white rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 shadow-2xl group"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"></div>
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <span className="relative z-10">Get Started</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Spacer for fixed header */}
      <div className="h-20"></div>
    </>
  );
};

export default Header;