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
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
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
      image: 'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=600',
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
      image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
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
      image: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'TOEIC',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'HOT'
    },
    {
      id: 5,
      name: '��Business English Communication Skills',
      price: 1190000,
      originalPrice: null,
      discount: null,
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Business English',
      brand: 'E-LEARNING',
      sizes: ['M', 'L', 'XL'],
      colors: ['Tr���ng', 'Đen'],
      badge: 'NEW'
    },
    {
      id: 6,
      name: 'English Writing Mastery',
      price: 990000,
      originalPrice: null,
      discount: null,
      image: 'https://images.pexels.com/photos/1656684/pexels-photo-1656684.jpeg?auto=compress&cs=tinysrgb&w=600',
      category: 'Writing',
      brand: 'E-LEARNING',
      sizes: [],
      colors: [],
      badge: 'NEW'
    }
  ];

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (Array.isArray(prev[filterType])) {
        const currentValues = prev[filterType];
        if (currentValues.includes(value)) {
          return { ...prev, [filterType]: currentValues.filter(v => v !== value) };
        } else {
          return { ...prev, [filterType]: [...currentValues, value] };
        }
      } else {
        return { ...prev, [filterType]: value };
      }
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

  const filteredProducts = mockProducts.filter(product => {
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

  return (
    <Layout>
      <div className="search-page">
        <div className="breadcrumbs">
          <div className="container">
            <Link to="/home" className="breadcrumb-link">Trang chủ</Link>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-current">Tìm kiếm</span>
          </div>
        </div>

        <div className="search-container">
          <div className="search-header">
            <h1>Kết quả tìm kiếm {query && `cho "${query}"`}</h1>
            <p className="result-count">{sortedProducts.length} khóa học</p>
          </div>

          <div className="search-layout">
              <aside className="filters-sidebar">
                <div className="filters-header">
                  <h3>Bộ lọc</h3>
                  <button className="clear-filters-btn" onClick={clearFilters}>
                    Xóa tất cả
                  </button>
                </div>

                <div className="filter-section">
                  <h4 className="filter-title">Danh mục</h4>
                  <div className="filter-options">
                    {['Business English', 'IELTS', 'TOEIC', 'General English', 'Grammar', 'Speaking'].map(category => (
                      <label key={category} className="filter-checkbox">
                        <input
                          type="checkbox"
                          checked={filters.category.includes(category)}
                          onChange={() => handleFilterChange('category', category)}
                        />
                        <span>{category}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-section">
                  <h4 className="filter-title">Khoảng giá</h4>
                  <div className="filter-options">
                    {[
                      { label: 'Dưới 500.000₫', value: '0-500000' },
                      { label: '500.000₫ - 1.000.000₫', value: '500000-1000000' },
                      { label: '1.000.000₫ - 2.000.000₫', value: '1000000-2000000' },
                      { label: 'Trên 2.000.000₫', value: '2000000-999999999' }
                    ].map(range => (
                      <label key={range.value} className="filter-radio">
                        <input
                          type="radio"
                          name="price"
                          checked={filters.price === range.value}
                          onChange={() => handleFilterChange('price', range.value)}
                        />
                        <span>{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-section">
                  <h4 className="filter-title">Cấp độ</h4>
                  <div className="filter-options">
                    {['Beginner', 'Intermediate', 'Advanced'].map(level => (
                      <label key={level} className="filter-checkbox">
                        <input
                          type="checkbox"
                          checked={filters.level?.includes(level) || false}
                          onChange={() => handleFilterChange('level', level)}
                        />
                        <span>{level}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="filter-section">
                  <h4 className="filter-title">Thương hiệu</h4>
                  <div className="filter-options">
                    {['E-LEARNING'].map(brand => (
                      <label key={brand} className="filter-checkbox">
                        <input
                          type="checkbox"
                          checked={filters.brand.includes(brand)}
                          onChange={() => handleFilterChange('brand', brand)}
                        />
                        <span>{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </aside>

              <main className="results-main">
                <div className="results-toolbar">
                  <div className="sort-section">
                    <label htmlFor="sort">Sắp xếp:</label>
                    <select
                      id="sort"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="sort-select"
                    >
                      <option value="popular">Phổ biến</option>
                      <option value="newest">Mới nhất</option>
                      <option value="price-asc">Giá: Thấp đến cao</option>
                      <option value="price-desc">Giá: Cao đến thấp</option>
                    </select>
                  </div>

                  <div className="view-toggle">
                    <button
                      className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      title="Xem dạng lưới"
                    >
                      ⊞
                    </button>
                    <button
                      className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      title="Xem dạng danh sách"
                    >
                      ☰
                    </button>
                  </div>
                </div>

                {sortedProducts.length === 0 ? (
                  <div className="no-results">
                    <p>Không tìm thấy khóa học</p>
                  </div>
                ) : (
                  <div className={`products-${viewMode}`}>
                    {sortedProducts.map(product => (
                      <div
                        key={product.id}
                        className="product-card"
                        onClick={() => navigate(`/course/${product.id}`)}
                      >
                        <div className="product-image-wrapper">
                          {product.badge && (
                            <span className={`product-badge ${product.badge.toLowerCase()}`}>
                              {product.badge}
                            </span>
                          )}
                          <img src={product.image} alt={product.name} />
                          <button className="wishlist-btn">♡</button>
                        </div>
                        <div className="product-details">
                          <h3 className="product-name">{product.name}</h3>
                          <div className="product-price">
                            <span className="current-price">
                              {product.price.toLocaleString()}₫
                            </span>
                            {product.originalPrice && (
                              <>
                                <span className="original-price">
                                  {product.originalPrice.toLocaleString()}₫
                                </span>
                                <span className="discount-badge">-{product.discount}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {sortedProducts.length > 0 && (
                  <div className="pagination">
                    <button className="page-btn" disabled>Trước</button>
                    <button className="page-btn active">1</button>
                    <button className="page-btn">2</button>
                    <button className="page-btn">3</button>
                    <button className="page-btn">Sau</button>
                  </div>
                )}
              </main>
            </div>
        </div>
      </div>
    </Layout>
  );
}
