import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts';

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const handleCardClick = () => {
    navigate(`/course/${course.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();
    
    addToCart({
      id: course.id,
      name: course.name || course.title,
      price: course.price,
      originalPrice: course.originalPrice,
      image: course.image || course.thumbnail,
      quantity: 1,
      type: 'course',
      level: course.level,
      instructor: course.instructor
    });

    alert('Đã thêm khóa học vào giỏ hàng!');
  };

  const getLevelBadgeClass = (level) => {
    const levelMap = {
      'beginner': 'bg-emerald-500 text-white',
      'intermediate': 'bg-amber-500 text-white',
      'advanced': 'bg-rose-500 text-white',
      'all-levels': 'bg-blue-500 text-white'
    };
    return levelMap[level?.toLowerCase()] || 'bg-blue-500 text-white';
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <svg key={`star-${i}`} className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
        </svg>
      );
    }

    if (hasHalfStar) {
      stars.push(
        <svg key="star-half" className="w-5 h-5 text-amber-400 fill-current" viewBox="0 0 20 20">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0v15z"/>
        </svg>
      );
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(
        <svg key={`empty-${i}`} className="w-5 h-5 text-gray-300" viewBox="0 0 20 20" fill="none" stroke="currentColor">
          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" strokeWidth="1.5"/>
        </svg>
      );
    }

    return stars;
  };

  return (
    <div
      className="group relative bg-white rounded-3xl overflow-hidden transition-all duration-700 cursor-pointer hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-3 shadow-lg"
      onClick={handleCardClick}
    >
      {/* Image Container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        <img
          src={course.image || course.thumbnail}
          alt={course.title || course.name}
          className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110 group-hover:rotate-1 brightness-100 group-hover:brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
        
        {/* Badges - Stacked on top left */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {course.level && (
            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide shadow-lg transform group-hover:scale-105 transition-all duration-300 ${getLevelBadgeClass(course.level)}`}>
              {course.level}
            </span>
          )}
          {course.badge && (
            <span className={`px-3 py-1.5 rounded-lg text-xs font-bold text-white uppercase tracking-wide shadow-lg transform group-hover:scale-105 transition-all duration-300 ${
              course.badge.toLowerCase() === 'hot' ? 'bg-gradient-to-r from-pink-500 to-rose-500' :
              course.badge.toLowerCase() === 'new' ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
              'bg-gradient-to-r from-amber-500 to-orange-500'
            }`}>
              {course.badge}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-tight group-hover:text-primary transition-colors duration-300">
          {course.title || course.name}
        </h3>
        
        {/* Description */}
        {course.description && (
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
            {course.description}
          </p>
        )}

        {/* Instructor */}
        {course.instructor && (
          <div className="flex items-center gap-2 text-sm text-gray-700 mb-4">
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-blue-600">
                <path d="M8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8ZM8 10C5.33 10 0 11.34 0 14V16H16V14C16 11.34 10.67 10 8 10Z" fill="currentColor"/>
              </svg>
            </div>
            <span className="truncate font-medium">{course.instructor}</span>
          </div>
        )}

        {/* Rating & Stats */}
        <div className="flex items-center gap-2 mb-5">
          <div className="flex gap-0.5">
            {renderStars(course.rating || 0)}
          </div>
          {course.rating && (
            <span className="text-base font-bold text-gray-900">{course.rating}</span>
          )}
          {course.studentsCount && (
            <span className="text-sm text-gray-500">({course.studentsCount.toLocaleString()})</span>
          )}
        </div>

        {/* Price */}
        <div className="mb-4">
          {course.price ? (
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-gray-900">{typeof course.price === 'number' ? course.price.toLocaleString('vi-VN') : course.price}₫</span>
              {course.originalPrice && (
                <span className="text-base text-gray-400 line-through">{typeof course.originalPrice === 'number' ? course.originalPrice.toLocaleString('vi-VN') : course.originalPrice}₫</span>
              )}
            </div>
          ) : (
            <span className="px-4 py-1.5 bg-emerald-100 text-emerald-700 text-base font-bold rounded-lg inline-block">Miễn phí</span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button 
            onClick={handleAddToCart}
            className="flex-1 px-4 py-3 bg-white border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 text-sm font-bold rounded-xl transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105 active:scale-95"
          >
            Thêm vào giỏ
          </button>
          <button className="flex-1 px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-all duration-300 shadow-md hover:shadow-xl transform hover:scale-105 active:scale-95">
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;