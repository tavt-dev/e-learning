import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../contexts';
import { Layout } from '../components';

export default function CartPage() {
  const navigate = useNavigate();
  const { items, totalItems, totalPrice, removeFromCart, clearCart } = useCart();
  
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState('');
  
  const VALID_COUPONS = {
    'WELCOME20': { discount: 20, type: 'percent', description: '20% off for new students' },
    'SAVE10': { discount: 10, type: 'percent', description: '10% discount' },
    'COURSE50': { discount: 50, type: 'fixed', description: '$50 off your purchase' },
    'EARLYBIRD': { discount: 15, type: 'percent', description: '15% early bird discount' }
  };
  
  const handleApplyCoupon = () => {
    setCouponError('');
    const trimmedCode = couponCode.trim().toUpperCase();
    
    if (!trimmedCode) {
      setCouponError('Please enter a coupon code');
      return;
    }
    
    if (VALID_COUPONS[trimmedCode]) {
      setAppliedCoupon({
        code: trimmedCode,
        ...VALID_COUPONS[trimmedCode]
      });
      setCouponError('');
    } else {
      setCouponError('Invalid coupon code');
      setAppliedCoupon(null);
    }
  };
  
  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
    setCouponError('');
  };
  
  const calculateDiscount = () => {
    if (!appliedCoupon) return 0;
    
    if (appliedCoupon.type === 'fixed') {
      return Math.min(appliedCoupon.discount, totalPrice);
    } else if (appliedCoupon.type === 'percent') {
      return Math.floor((totalPrice * appliedCoupon.discount) / 100);
    }
    return 0;
  };
  
  const discount = calculateDiscount();
  const finalTotal = Math.max(0, totalPrice - discount);
  
  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Your cart is empty');
      return;
    }
    
    const orderData = {
      items,
      coupon: appliedCoupon,
      totals: {
        subtotal: totalPrice,
        discount,
        total: finalTotal
      }
    };
    
    localStorage.setItem('checkout_data', JSON.stringify(orderData));
    navigate('/checkout');
  };
  
  const handleClearCart = () => {
    if (window.confirm(`Are you sure you want to remove all ${totalItems} course(s) from your cart?`)) {
      clearCart();
      setAppliedCoupon(null);
      setCouponCode('');
    }
  };

  return (
    <Layout>
      <div className="min-h-screen pb-16">
        {/* Breadcrumbs */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm">
              <Link to="/home" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">
                Home
              </Link>
              <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-gray-900 font-semibold">Shopping Cart</span>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative mb-8">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-purple-600/20 rounded-full blur-3xl"></div>
                <div className="relative w-48 h-48 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center shadow-2xl">
                  <svg className="w-24 h-24 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
              </div>
              
              <h2 className="text-3xl font-black text-gray-900 mb-3">Your cart is empty</h2>
              <p className="text-gray-600 mb-8 text-center max-w-md">
                Explore our courses and start your learning journey today!
              </p>
              
              <button 
                className="group relative px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 overflow-hidden"
                onClick={() => navigate('/courses')}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-2">
                  Browse Courses
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Cart Section */}
              <div className="lg:col-span-2 space-y-6">
                {/* Header */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-xl p-6">
                  <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </div>
                      <div>
                        <h1 className="text-2xl font-black text-gray-900">Your Cart</h1>
                        <p className="text-sm text-gray-600 font-medium">{totalItems} course{totalItems !== 1 ? 's' : ''} selected</p>
                      </div>
                    </div>
                    <button 
                      className="group flex items-center gap-2 px-5 py-3 bg-red-50 text-red-600 font-bold rounded-xl hover:bg-red-100 hover:scale-105 transition-all duration-300"
                      onClick={handleClearCart}
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Clear All
                    </button>
                  </div>
                </div>

                {/* Cart Items */}
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.id} className="group bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden">
                      <div className="p-6">
                        <div className="flex gap-6">
                          {/* Image */}
                          <div className="relative flex-shrink-0">
                            <div className="w-32 h-32 rounded-2xl overflow-hidden shadow-lg">
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                              />
                            </div>
                            <div className="absolute -top-2 -right-2 px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-black rounded-full shadow-lg">
                              ONLINE
                            </div>
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-4 mb-3">
                              <div className="flex-1 min-w-0">
                                <h3 className="text-lg font-black text-gray-900 mb-2 line-clamp-2">{item.name}</h3>
                                <div className="flex flex-wrap gap-3 text-sm">
                                  {item.level && (
                                    <span className="flex items-center gap-1.5 text-gray-600 font-medium">
                                      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                      </svg>
                                      {item.level}
                                    </span>
                                  )}
                                  {item.instructor && (
                                    <span className="flex items-center gap-1.5 text-gray-600 font-medium">
                                      <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                      </svg>
                                      {item.instructor}
                                    </span>
                                  )}
                                  {item.duration && (
                                    <span className="flex items-center gap-1.5 text-gray-600 font-medium">
                                      <svg className="w-4 h-4 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                      </svg>
                                      {item.duration}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {/* Remove Button */}
                              <button 
                                className="flex-shrink-0 w-10 h-10 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 hover:scale-110 hover:rotate-90 transition-all duration-300 flex items-center justify-center font-bold"
                                onClick={() => {
                                  if (window.confirm('Remove this course from cart?')) {
                                    removeFromCart(item.id);
                                  }
                                }}
                              >
                                ✕
                              </button>
                            </div>

                            {/* Price */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-baseline gap-3">
                                <span className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                  ${item.price}
                                </span>
                                {item.originalPrice && item.originalPrice > item.price && (
                                  <span className="text-lg text-gray-400 line-through font-semibold">
                                    ${item.originalPrice}
                                  </span>
                                )}
                              </div>
                              {item.originalPrice && item.originalPrice > item.price && (
                                <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-black rounded-full">
                                  Save ${item.originalPrice - item.price}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Continue Shopping */}
                <button 
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-xl border-2 border-gray-200 text-gray-700 font-bold rounded-2xl hover:border-blue-600 hover:text-blue-600 hover:scale-105 transition-all duration-300 shadow-lg"
                  onClick={() => navigate('/courses')}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Continue Browsing
                </button>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1 space-y-6">
                {/* Coupon Section */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-xl p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center">
                      <span className="text-lg">🎟️</span>
                    </div>
                    <h3 className="text-lg font-black text-gray-900">Coupon Code</h3>
                  </div>
                  
                  {appliedCoupon ? (
                    <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-2xl mb-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">✓</span>
                          <div>
                            <div className="font-black text-green-700">{appliedCoupon.code}</div>
                            <div className="text-sm text-green-600 font-medium">{appliedCoupon.description}</div>
                          </div>
                        </div>
                        <button 
                          className="w-8 h-8 bg-white text-red-600 rounded-lg hover:bg-red-50 hover:scale-110 transition-all duration-300 font-bold"
                          onClick={handleRemoveCoupon}
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3 mb-4">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          className="flex-1 px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-semibold uppercase placeholder:normal-case transition-all"
                          placeholder="Enter code"
                          value={couponCode}
                          onChange={(e) => {
                            setCouponCode(e.target.value.toUpperCase());
                            setCouponError('');
                          }}
                          onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleApplyCoupon();
                            }
                          }}
                        />
                        <button 
                          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
                          onClick={handleApplyCoupon}
                        >
                          Apply
                        </button>
                      </div>
                      
                      {couponError && (
                        <p className="text-red-600 text-sm font-semibold flex items-center gap-2">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" />
                          </svg>
                          {couponError}
                        </p>
                      )}
                    </div>
                  )}
                  
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Available Coupons</p>
                    {Object.entries(VALID_COUPONS).map(([code, data]) => (
                      <button
                        key={code}
                        className="w-full p-3 bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200 rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 text-left group"
                        onClick={() => {
                          setCouponCode(code);
                          setAppliedCoupon({ code, ...data });
                          setCouponError('');
                        }}
                      >
                        <div className="font-black text-blue-600 mb-1">{code}</div>
                        <div className="text-sm text-gray-600 font-medium">{data.description}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-xl p-6 sticky top-32">
                  <h3 className="text-lg font-black text-gray-900 mb-4 flex items-center gap-2">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Order Summary
                  </h3>
                  
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center text-gray-700">
                      <span className="font-medium">Subtotal ({totalItems} course{totalItems !== 1 ? 's' : ''}):</span>
                      <span className="font-bold">${totalPrice}</span>
                    </div>
                    
                    {discount > 0 && (
                      <div className="flex justify-between items-center text-green-600">
                        <span className="font-medium">Discount:</span>
                        <span className="font-bold">-${discount}</span>
                      </div>
                    )}
                    
                    <div className="border-t-2 border-dashed border-gray-200 pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-black text-gray-900">Total:</span>
                        <span className="text-3xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                          ${finalTotal}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-xs text-gray-500 font-medium text-center mt-2">
                      💻 Digital course access - No shipping required
                    </p>
                  </div>
                  
                  <button 
                    className="group relative w-full px-6 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-black rounded-2xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300 overflow-hidden mb-6"
                    onClick={handleCheckout}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      Proceed to Checkout
                      <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </button>
                  
                  <div className="mb-6">
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 text-center">We Accept</p>
                    <div className="flex items-center justify-center gap-3 flex-wrap">
                      <span className="px-3 py-1.5 bg-blue-600 text-white text-xs font-black rounded-lg">VISA</span>
                      <span className="px-3 py-1.5 bg-red-600 text-white text-xs font-black rounded-lg">MC</span>
                      <span className="px-3 py-1.5 bg-blue-400 text-white text-xs font-black rounded-lg">PayPal</span>
                      <span className="px-3 py-1.5 bg-purple-600 text-white text-xs font-black rounded-lg">Stripe</span>
                    </div>
                  </div>

                
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}