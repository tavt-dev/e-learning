import React, { useState, useEffect } from 'react';
import AddCourse from './AddCourse';
import adminService from '../services/adminService';

export default function CourseManagement({ activeSubTab, setActiveSubTab, onDataChange }) {
  const [filters, setFilters] = useState({
    name: '',
    quantityMin: '',
    quantityMax: '',
    category: '',
    priceMin: '',
    priceMax: ''
  });

  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingCourse, setEditingCourse] = useState(null);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    setLoading(true);
    const result = await adminService.products.getProducts();
    if (result.success) {
      setCourses(result.data);
      setFilteredCourses(result.data);
    } else {
      alert('Không thể tải danh sách khóa học');
    }
    setLoading(false);
  };

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = async () => {
    setLoading(true);
    const result = await adminService.products.getProducts(filters);
    if (result.success) {
      setFilteredCourses(result.data);
    }
    setLoading(false);
  };

  const handleReset = () => {
    setFilters({
      name: '',
      quantityMin: '',
      quantityMax: '',
      category: '',
      priceMin: '',
      priceMax: ''
    });
    setFilteredCourses(courses);
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('vi-VN').format(price);
  };

  const handleDeleteCourse = async (courseId) => {
    if (window.confirm('Bạn có chắc muốn xóa khóa học này?')) {
      const result = await adminService.products.deleteProduct(courseId);
      if (result.success) {
        alert(result.message);
        await loadCourses();
        if (onDataChange) onDataChange();
      } else {
        alert(result.error || 'Không thể xóa khóa học');
      }
    }
  };

  const handleEditCourse = async (courseId) => {
    const result = await adminService.products.getProduct(courseId);
    if (result.success) {
      setEditingCourse(result.data);
      setActiveSubTab('add-course');
    } else {
      alert('Không thể tải thông tin khóa học');
    }
  };

  const handleCourseSaved = async () => {
    setEditingCourse(null);
    await loadCourses();
    if (onDataChange) onDataChange();
  };

  if (activeSubTab === 'add-course') {
    return (
      <AddCourse 
        setActiveSubTab={setActiveSubTab} 
        editingCourse={editingCourse}
        onCourseSaved={handleCourseSaved}
      />
    );
  }

  if (activeSubTab === 'violations') {
    return (
      <div className="course-management">
        <div className="course-management-content">
          <div className="page-header-section">
            <h1 className="page-main-title">Quản Lý Khóa Học</h1>
            <p className="page-subtitle">Vi phạm và cảnh báo</p>
          </div>

          <div className="tabs-section">
            <button 
              className="tab-button"
              onClick={() => setActiveSubTab('my-courses')}
            >
              Khóa học của tôi
            </button>
            <button 
              className="tab-button"
              onClick={() => {
                setEditingCourse(null);
                setActiveSubTab('add-course');
              }}
            >
              Thêm khóa học
            </button>
            <button 
              className="tab-button active"
              onClick={() => setActiveSubTab('violations')}
            >
              Vi phạm
            </button>
          </div>

          <div className="empty-state-container">
            <span className="empty-icon">✓</span>
            <p className="empty-title">Không có vi phạm</p>
            <p className="empty-description">Tất cả khóa học đều tuân thủ chính sách của hệ thống</p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="course-management">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p className="loading-text">Đang tải khóa học...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="course-management">
      <div className="course-management-content">
        <div className="page-header-section">
          <h1 className="page-main-title">Quản Lý Khóa Học</h1>
          <p className="page-subtitle">Quản lý tất cả khóa học của bạn</p>
        </div>

        <div className="tabs-section">
          <button 
            className={`tab-button ${activeSubTab === 'my-courses' ? 'active' : ''}`}
            onClick={() => {
              setEditingCourse(null);
              setActiveSubTab('my-courses');
            }}
          >
            Khóa học của tôi
          </button>
          <button 
            className="tab-button"
            onClick={() => {
              setEditingCourse(null);
              setActiveSubTab('add-course');
            }}
          >
            Thêm khóa học
          </button>
          <button 
            className="tab-button"
            onClick={() => setActiveSubTab('violations')}
          >
            Vi phạm
          </button>
        </div>

        <div className="filters-card">
          <div className="filters-grid">
            <div className="filter-input-group">
              <label className="filter-label">Tên khóa học</label>
              <input
                type="text"
                className="filter-input"
                value={filters.name}
                onChange={(e) => handleFilterChange('name', e.target.value)}
                placeholder="Nhập tên khóa học..."
              />
            </div>

            <div className="filter-input-group">
              <label className="filter-label">Danh mục</label>
              <input
                type="text"
                className="filter-input"
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                placeholder="Nhập danh mục..."
              />
            </div>

            <div className="filter-input-group">
              <label className="filter-label">Số lượng</label>
              <div className="range-filter">
                <input
                  type="number"
                  className="filter-input small"
                  value={filters.quantityMin}
                  onChange={(e) => handleFilterChange('quantityMin', e.target.value)}
                  placeholder="Tối thiểu"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  className="filter-input small"
                  value={filters.quantityMax}
                  onChange={(e) => handleFilterChange('quantityMax', e.target.value)}
                  placeholder="Tối đa"
                />
              </div>
            </div>

            <div className="filter-input-group">
              <label className="filter-label">Giá (x1000 VNĐ)</label>
              <div className="range-filter">
                <input
                  type="number"
                  className="filter-input small"
                  value={filters.priceMin}
                  onChange={(e) => handleFilterChange('priceMin', e.target.value)}
                  placeholder="Tối thiểu"
                />
                <span className="range-separator">-</span>
                <input
                  type="number"
                  className="filter-input small"
                  value={filters.priceMax}
                  onChange={(e) => handleFilterChange('priceMax', e.target.value)}
                  placeholder="Tối đa"
                />
              </div>
            </div>
          </div>
          
          <div className="filter-actions-row">
            <button className="filter-search-btn" onClick={handleSearch}>
              <span className="btn-icon">🔍</span>
              Tìm kiếm
            </button>
            <button className="filter-reset-btn" onClick={handleReset}>
              <span className="btn-icon">↻</span>
              Đặt lại
            </button>
            <div className="total-results">
              <span className="result-count">{filteredCourses.length}</span> khóa học
            </div>
          </div>
        </div>

        {filteredCourses.length === 0 ? (
          <div className="empty-state-container">
            <span className="empty-icon">📦</span>
            <p className="empty-title">Không tìm thấy khóa học</p>
            <p className="empty-description">Thử thay đổi bộ lọc hoặc thêm khóa học mới</p>
          </div>
        ) : (
          <div className="courses-table-card">
            <table className="data-table">
              <thead>
                <tr>
                  <th className="col-course">Khóa học</th>
                  <th className="col-category">Danh mục</th>
                  <th className="col-price">Giá</th>
                  <th className="col-quantity">Số lượng</th>
                  <th className="col-sales">Đã bán</th>
                  <th className="col-rating">Đánh giá</th>
                  <th className="col-status">Trạng thái</th>
                  <th className="col-actions">Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredCourses.map((course) => (
                  <tr key={course.id} className="table-row">
                    <td className="course-cell">
                      <div className="course-info-cell">
                        <img src={course.image} alt={course.name} className="course-thumbnail" />
                        <span className="course-name">{course.name}</span>
                      </div>
                    </td>
                    <td className="category-cell">{course.category}</td>
                    <td className="price-cell">{formatPrice(course.price)} VNĐ</td>
                    <td className="quantity-cell">
                      <span className={course.status === 'low-stock' ? 'low-stock-badge' : ''}>
                        {course.quantity}
                      </span>
                    </td>
                    <td className="sales-cell">{course.sales}</td>
                    <td className="rating-cell">
                      <span className="star-rating">{renderStars(course.rating)}</span>
                    </td>
                    <td className="status-cell">
                      <span className={`status-indicator ${course.status}`}>
                        {course.status === 'active' ? 'Đang bán' : 'Sắp hết'}
                      </span>
                    </td>
                    <td className="actions-cell">
                      <div className="action-buttons-group">
                        <button 
                          className="action-edit-btn"
                          onClick={() => handleEditCourse(course.id)}
                          title="Chỉnh sửa"
                        >
                          ✏️
                        </button>
                        <button 
                          className="action-delete-btn"
                          onClick={() => handleDeleteCourse(course.id)}
                          title="Xóa"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
