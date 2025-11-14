import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Layout } from '../components';

export default function SearchPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [filters, setFilters] = useState({
    category: [],
    price: '',
    level: [],
    brand: []
  });
  const [sortBy, setSortBy] = useState('popular');
  const [viewMode, setViewMode] = useState('grid');

  const mockProducts = [
    {
      id: 1,
      name: 'Business English for Professionals - Complete Course',
      price: 790000,
      originalPrice: 1290000,
      discount: '39%',
      image:
        'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Business English',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'HOT'
    },
    {
      id: 2,
      name: 'IELTS Preparation - Speaking & Writing Mastery',
      price: 890000,
      originalPrice: 1290000,
      discount: '31%',
      image:
        'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'IELTS',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'BESTSELLER'
    },
    {
      id: 3,
      name: 'Advanced English Speaking Course - Fluency Mastery',
      price: 1290000,
      originalPrice: 1590000,
      discount: '19%',
      image:
        'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Speaking',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'NEW'
    },
    {
      id: 4,
      name: 'TOEIC Reading & Listening Intensive Course',
      price: 990000,
      originalPrice: 1290000,
      discount: '23%',
      image:
        'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'TOEIC',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'HOT'
    },
    {
      id: 5,
      name: 'Business English Communication Skills',
      price: 1190000,
      originalPrice: null,
      discount: null,
      image:
        'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Business English',
      brand: 'E-LEARNING',
      sizes: ['M', 'L', 'XL'],
      colors: ['Trắng', 'Đen'],
      badge: 'NEW'
    },
    {
      id: 6,
      name: 'English Writing Mastery',
      price: 990000,
      originalPrice: null,
      discount: null,
      image:
        'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Writing',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'NEW'
    }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters((prev) => {
      if (Array.isArray(prev[filterType])) {
        const currentValues = prev[filterType];
        if (currentValues.includes(value)) {
          return { ...prev, [filterType]: currentValues.filter((v) => v !== value) };
        }
        return { ...prev, [filterType]: [...currentValues, value] };
      }
      return { ...prev, [filterType]: value };
    });
  };

  const clearFilters = () => {
    setFilters({
      category: [],
      price: '',
      level: [],
      brand: []
    });
  };

  const filteredProducts = mockProducts.filter((product) => {
    if (query && !product.name.toLowerCase().includes(query.toLowerCase())) {
      return false;
    }

    if (filters.category.length > 0 && !filters.category.includes(product.category)) {
      return false;
    }

    if (filters.brand.length > 0 && !filters.brand.includes(product.brand)) {
      return false;
    }

    if (filters.price) {
      const [min, max] = filters.price.split('-').map(Number);
      if (product.price < min || (max && product.price > max)) {
        return false;
      }
    }

    // Level filter (mockProducts hiện chưa có level, nên tạm bỏ qua)
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'newest':
        return b.id - a.id;
      default:
        return 0;
    }
  });

  const formatPrice = (price) => `${price.toLocaleString('vi-VN')}₫`;

  const getBadgeStyle = (badge) => {
    if (!badge) return '';
    if (badge === 'BESTSELLER') {
      return 'bg-amber-500 text-white';
    }
    if (badge === 'HOT') {
      return 'bg-red-500 text-white';
    }
    return 'bg-emerald-500 text-white';
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50 pb-16">
        {/* Breadcrumbs sticky */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Link
                to="/home"
                className="font-medium hover:text-blue-600 transition-colors"
              >
                Trang chủ
              </Link>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-slate-900 font-semibold">Tìm kiếm</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          {/* Header */}
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                Kết quả tìm kiếm{' '}
                {query && (
                  <span className="text-blue-600">
                    cho “{query}”
                  </span>
                )}
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                {sortedProducts.length} khóa học tìm được
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[280px,1fr] gap-6 lg:gap-8">
            {/* Sidebar filters */}
            <aside className="space-y-4">
              <div className="bg-white/90 rounded-3xl border border-slate-100 shadow-xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-black text-slate-900">Bộ lọc</h3>
                  <button
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700"
                    onClick={clearFilters}
                  >
                    Xóa tất cả
                  </button>
                </div>

                {/* Category */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                    Danh mục
                  </h4>
                  <div className="space-y-1.5 text-sm">
                    {[
                      'Business English',
                      'IELTS',
                      'TOEIC',
                      'General English',
                      'Grammar',
                      'Speaking',
                      'Writing'
                    ].map((category) => (
                      <label
                        key={category}
                        className="flex items-center gap-2 cursor-pointer text-slate-700"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          checked={filters.category.includes(category)}
                          onChange={() => handleFilterChange('category', category)}
                        />
                        <span>{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                    Khoảng giá
                  </h4>
                  <div className="space-y-1.5 text-sm">
                    {[
                      { label: 'Dưới 500.000₫', value: '0-500000' },
                      { label: '500.000₫ - 1.000.000₫', value: '500000-1000000' },
                      { label: '1.000.000₫ - 2.000.000₫', value: '1000000-2000000' },
                      { label: 'Trên 2.000.000₫', value: '2000000-999999999' }
                    ].map((range) => (
                      <label
                        key={range.value}
                        className="flex items-center gap-2 cursor-pointer text-slate-700"
                      >
                        <input
                          type="radio"
                          name="price"
                          className="w-4 h-4 border-slate-300 text-blue-600 focus:ring-blue-500"
                          checked={filters.price === range.value}
                          onChange={() => handleFilterChange('price', range.value)}
                        />
                        <span>{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Level (hiện chỉ là UI, mock chưa dùng tới) */}
                <div className="mb-4">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                    Cấp độ
                  </h4>
                  <div className="space-y-1.5 text-sm">
                    {['Beginner', 'Intermediate', 'Advanced'].map((level) => (
                      <label
                        key={level}
                        className="flex items-center gap-2 cursor-pointer text-slate-700"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          checked={filters.level?.includes(level) || false}
                          onChange={() => handleFilterChange('level', level)}
                        />
                        <span>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Brand */}
                <div>
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">
                    Thương hiệu
                  </h4>
                  <div className="space-y-1.5 text-sm">
                    {['E-LEARNING'].map((brand) => (
                      <label
                        key={brand}
                        className="flex items-center gap-2 cursor-pointer text-slate-700"
                      >
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                          checked={filters.brand.includes(brand)}
                          onChange={() => handleFilterChange('brand', brand)}
                        />
                        <span>{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main results */}
            <main className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-slate-600">
                  Đang hiển thị{' '}
                  <span className="font-semibold text-slate-900">
                    {sortedProducts.length}
                  </span>{' '}
                  khóa học
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <label htmlFor="sort" className="text-slate-600">
                      Sắp xếp:
                    </label>
                    <select
                      id="sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="text-sm rounded-xl border border-slate-200 bg-white px-3 py-2 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="popular">Phổ biến</option>
                      <option value="newest">Mới nhất</option>
                      <option value="price-asc">Giá: Thấp đến cao</option>
                      <option value="price-desc">Giá: Cao đến thấp</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-1 bg-white/80 rounded-2xl border border-slate-200 p-1 shadow-sm">
                    <button
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                        viewMode === 'grid'
                          ? 'bg-slate-900 text-white shadow'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                      onClick={() => setViewMode('grid')}
                      title="Xem dạng lưới"
                    >
                      ⊞
                    </button>
                    <button
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold transition-all ${
                        viewMode === 'list'
                          ? 'bg-slate-900 text-white shadow'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                      onClick={() => setViewMode('list')}
                      title="Xem dạng danh sách"
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {/* Results */}
              {sortedProducts.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 bg-white/80 rounded-3xl border border-slate-100 shadow-xl">
                  <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mb-4">
                    <span className="text-2xl">🔍</span>
                  </div>
                  <p className="text-base font-semibold text-slate-800">
                    Không tìm thấy khóa học phù hợp
                  </p>
                  <p className="text-sm text-slate-500 mt-1">
                    Thử từ khóa khác hoặc bỏ bớt bộ lọc.
                  </p>
                </div>
              ) : (
                <>
                  {viewMode === 'grid' ? (
                    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                      {sortedProducts.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => navigate(`/course/${product.id}`)}
                          className="group text-left bg-white/90 rounded-3xl border border-slate-100 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                            {product.badge && (
                              <span
                                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md ${getBadgeStyle(
                                  product.badge
                                )}`}
                              >
                                {product.badge}
                              </span>
                            )}
                            <button
                              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-slate-500 hover:text-red-500 shadow-md flex items-center justify-center text-base"
                              onClick={(e) => {
                                e.stopPropagation();
                                // TODO: gắn logic wishlist nếu cần
                              }}
                            >
                              ♡
                            </button>
                          </div>
                          <div className="p-4">
                            <p className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide mb-1">
                              {product.category}
                            </p>
                            <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 mb-2">
                              {product.name}
                            </h3>
                            <div className="flex items-baseline gap-2">
                              <span className="text-base font-black text-blue-600">
                                {formatPrice(product.price)}
                              </span>
                              {product.originalPrice && (
                                <>
                                  <span className="text-xs text-slate-400 line-through font-medium">
                                    {formatPrice(product.originalPrice)}
                                  </span>
                                  {product.discount && (
                                    <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[11px] font-bold">
                                      -{product.discount}
                                    </span>
                                  )}
                                </>
                              )}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {sortedProducts.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => navigate(`/course/${product.id}`)}
                          className="group w-full text-left flex gap-4 bg-white/90 rounded-3xl border border-slate-100 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden"
                        >
                          <div className="relative w-40 flex-shrink-0">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover aspect-video sm:aspect-[4/3] transition-transform duration-500 group-hover:scale-110"
                            />
                            {product.badge && (
                              <span
                                className={`absolute top-3 left-3 px-2.5 py-1 rounded-full text-[11px] font-bold shadow-md ${getBadgeStyle(
                                  product.badge
                                )}`}
                              >
                                {product.badge}
                              </span>
                            )}
                          </div>
                          <div className="flex-1 p-4 pr-5 flex flex-col justify-between">
                            <div>
                              <p className="text-[11px] font-semibold text-blue-600 uppercase tracking-wide mb-1">
                                {product.category}
                              </p>
                              <h3 className="text-sm sm:text-base font-semibold text-slate-900 line-clamp-2 mb-2">
                                {product.name}
                              </h3>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-baseline gap-2">
                                <span className="text-base sm:text-lg font-black text-blue-600">
                                  {formatPrice(product.price)}
                                </span>
                                {product.originalPrice && (
                                  <>
                                    <span className="text-xs sm:text-sm text-slate-400 line-through font-medium">
                                      {formatPrice(product.originalPrice)}
                                    </span>
                                    {product.discount && (
                                      <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[11px] font-bold">
                                        -{product.discount}
                                      </span>
                                    )}
                                  </>
                                )}
                              </div>
                              <button
                                className="hidden sm:inline-flex items-center justify-center px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 text-slate-600 bg-white hover:border-blue-500 hover:text-blue-600 transition-colors"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // thêm logic khác nếu cần
                                }}
                              >
                                Xem chi tiết
                              </button>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Pagination giả lập */}
                  <div className="flex justify-center gap-2 mt-6">
                    <button className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 text-slate-400 bg-white cursor-not-allowed">
                      Trước
                    </button>
                    <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-900 bg-slate-900 text-white font-semibold shadow-md">
                      1
                    </button>
                    <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600">
                      2
                    </button>
                    <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600">
                      3
                    </button>
                    <button className="px-3 sm:px-4 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white text-slate-600 hover:border-blue-500 hover:text-blue-600">
                      Sau
                    </button>
                  </div>
                </>
              )}
            </main>
          </div>
        </div>
      </div>
    </Layout>
  );
}
