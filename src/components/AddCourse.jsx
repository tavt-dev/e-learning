import React, { useState, useEffect } from 'react';
import adminService from '../services/adminService';

const CATEGORY_OPTIONS = [
  { id: 'business-english', name: 'Business English' },
  { id: 'ielts', name: 'IELTS' },
  { id: 'toeic', name: 'TOEIC' },
  { id: 'general-english', name: 'General English' },
  { id: 'grammar', name: 'Grammar' },
  { id: 'conversation', name: 'Conversation' },
  { id: 'pronunciation', name: 'Pronunciation' },
  { id: 'writing', name: 'Writing' }
];

export default function AddCourse({ setActiveSubTab, editingCourse, onCourseSaved }) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    quantity: '',
    category: '',
    image: ''
  });
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState('');

  useEffect(() => {
    if (editingCourse) {
      setFormData({
        name: editingCourse.name || '',
        description: editingCourse.description || '',
        price: editingCourse.price || '',
        quantity: editingCourse.quantity || '',
        category: editingCourse.category || '',
        image: editingCourse.image || ''
      });
      setImagePreview(editingCourse.image || '');

      const category = CATEGORY_OPTIONS.find(cat => cat.name === editingCourse.category);
      if (category) {
        setSelectedCategory(category.id);
      }
    }
  }, [editingCourse]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Kích thước ảnh không được vượt quá 5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        alert('Vui lòng chọn file ảnh');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        setImagePreview(base64String);
        setFormData(prev => ({
          ...prev,
          image: base64String
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview('');
    setFormData(prev => ({
      ...prev,
      image: ''
    }));
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    const category = CATEGORY_OPTIONS.find(cat => cat.id === categoryId);
    setFormData(prev => ({
      ...prev,
      category: category?.name || ''
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name || !formData.price || !formData.quantity || !formData.category) {
      alert('Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }
    
    setLoading(true);
    
    const courseData = {
      name: formData.name,
      description: formData.description,
      price: parseInt(formData.price),
      quantity: parseInt(formData.quantity),
      category: formData.category,
      image: formData.image || 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400'
    };

    try {
      let result;
      if (editingCourse) {
        result = await adminService.products.updateProduct(editingCourse.id, courseData);
      } else {
        result = await adminService.products.createProduct(courseData);
      }

      if (result.success) {
        alert(result.message);
        if (onCourseSaved) {
          onCourseSaved();
        }
        setActiveSubTab('my-courses');
      } else {
        alert(result.error || 'Có lỗi xảy ra');
      }
    } catch (error) {
      alert('Có lỗi xảy ra khi lưu khóa học');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    if (window.confirm('Bạn có chắc muốn hủy? Tất cả thông tin sẽ bị mất.')) {
      if (setActiveSubTab) {
        setActiveSubTab('my-courses');
      }
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {editingCourse ? 'Chỉnh Sửa Khóa Học' : 'Thêm Khóa Học Mới'}
            </h1>
            <p className="text-gray-600 mt-2">
              {editingCourse ? 'Cập nhật thông tin khóa học' : 'Điền thông tin khóa học của bạn'}
            </p>
          </div>
          <button 
            className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            onClick={handleCancel}
          >
            <span>←</span>
            Quay lại
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-6">Thông Tin Cơ Bản</h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tên khóa học <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="Ví dụ: Business English for Professionals"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Mô tả khóa học</label>
                  <textarea
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition resize-none"
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Mô tả chi tiết về khóa học..."
                    rows="4"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Giá bán (VNĐ) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      value={formData.price}
                      onChange={(e) => handleInputChange('price', e.target.value)}
                      placeholder="Ví dụ: 2990000"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Số lượng <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange('quantity', e.target.value)}
                      placeholder="Ví dụ: 100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hình ảnh khóa học</label>
                  <div className="mt-2">
                    <input
                      type="file"
                      id="course-image-upload"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                    <label 
                      htmlFor="course-image-upload" 
                      className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                    >
                      <span className="text-4xl mb-2">📷</span>
                      <span className="text-sm font-medium text-gray-700">Chọn ảnh từ máy</span>
                      <span className="text-xs text-gray-500 mt-1">JPG, PNG, GIF (Max 5MB)</span>
                    </label>
                  </div>
                  {imagePreview && (
                    <div className="mt-4 relative inline-block">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-48 h-48 object-cover rounded-lg border border-gray-200"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                      <button
                        type="button"
                        className="absolute -top-2 -right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm hover:bg-red-600 transition-colors"
                        onClick={handleRemoveImage}
                      >
                        ✕ Xóa ảnh
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold mb-6">Danh Mục</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Chọn danh mục <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                  value={formData.category}
                  readOnly
                  placeholder="Chọn danh mục bên dưới..."
                />
              </div>
              
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {CATEGORY_OPTIONS.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg border-2 transition-all ${
                      selectedCategory === category.id
                        ? 'border-primary bg-primary bg-opacity-10 text-primary'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    }`}
                    onClick={() => handleCategorySelect(category.id)}
                  >
                    <span className="text-lg">
                      {selectedCategory === category.id ? '✓' : '○'}
                    </span>
                    <span className="font-medium">{category.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6 space-y-3">
              <button 
                className={`w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white transition-all ${
                  loading 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-primary hover:bg-primary-dark'
                }`}
                onClick={handleSubmit}
                disabled={loading}
              >
                <span>{loading ? '⏳' : '✓'}</span>
                {loading 
                  ? 'Đang lưu...' 
                  : (editingCourse ? 'Cập Nhật Khóa Học' : 'Thêm Khóa Học')
                }
              </button>
              <button 
                className="w-full flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors" 
                onClick={handleCancel} 
                disabled={loading}
              >
                <span>✕</span>
                Hủy Bỏ
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

