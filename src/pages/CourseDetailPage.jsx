import React, { useState, useRef, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components';
import { useCart, useWishlist } from '../contexts';
import './CourseDetailPage.css';

// Mock courses data - should match with adminService mockProducts
const mockCourses = [
  {
    id: 1,
    name: 'Business English for Professionals - Complete Course',
    title: 'Business English for Professionals - Complete Course',
    price: 790000,
    originalPrice: 1290000,
    image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Business English',
    instructor: 'Emma Williams',
    rating: 5,
    level: 'Advanced',
    description: 'Khóa học tiếng Anh thương mại chuyên nghiệp toàn diện, phù hợp cho người đi làm'
  },
  {
    id: 2,
    name: 'IELTS Preparation - Advanced Level',
    title: 'IELTS Preparation - Advanced Level',
    price: 1290000,
    originalPrice: 1790000,
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'IELTS',
    instructor: 'Dr. Michael Chen',
    rating: 5,
    level: 'Advanced',
    description: 'Khóa học luyện thi IELTS trình độ nâng cao với chiến lược và bài tập thực hành'
  },
  {
    id: 3,
    name: 'TOEIC Mastery - 900+ Points',
    title: 'TOEIC Mastery - 900+ Points',
    price: 990000,
    originalPrice: 1490000,
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'TOEIC',
    instructor: 'David Kim',
    rating: 4,
    level: 'Intermediate',
    description: 'Khóa học luyện thi TOEIC đạt điểm 900+ với phương pháp học hiệu quả và bài test thực tế'
  },
  {
    id: 4,
    name: 'Conversational English - Daily Life',
    title: 'Conversational English - Daily Life',
    price: 590000,
    originalPrice: 890000,
    image: 'https://images.pexels.com/photos/7432926/pexels-photo-7432926.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'General English',
    instructor: 'James Brown',
    rating: 5,
    level: 'Intermediate',
    description: 'Khóa học tiếng Anh giao tiếp hàng ngày với các tình huống thực tế'
  },
  {
    id: 5,
    name: 'English Grammar Masterclass',
    title: 'English Grammar Masterclass',
    price: 690000,
    originalPrice: 990000,
    image: 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Grammar',
    instructor: 'Lisa Anderson',
    rating: 4,
    level: 'All Levels',
    description: 'Khóa học ngữ pháp tiếng Anh toàn diện từ cơ bản đến nâng cao'
  }
];

export default function CourseDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { addToCart } = useCart();
  const { isInWishlist, addToWishlist, removeFromWishlist } = useWishlist();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 });
  const imageRef = useRef(null);

  // Get course by id from mockCourses
  const courseData = useMemo(() => {
    const courseId = parseInt(id);
    const foundCourse = mockCourses.find(c => c.id === courseId);
    
    if (!foundCourse) {
      // Return default course if not found
      return mockCourses[0];
    }

    // Return full course object with all details
    return {
      id: foundCourse.id,
      name: foundCourse.name,
      title: foundCourse.title,
      price: foundCourse.price, // Keep in VND
      originalPrice: foundCourse.originalPrice,
      sku: `COURSE-${foundCourse.category.toUpperCase().replace(/\s+/g, '-')}-2024`,
      instructor: foundCourse.instructor,
      rating: foundCourse.rating,
      reviewCount: Math.floor(foundCourse.rating * 100),
      studentsCount: Math.floor(foundCourse.rating * 1000),
      level: foundCourse.level,
      category: foundCourse.category,
      duration: "8 weeks",
      lessons: 32,
      images: [
        foundCourse.image,
        "https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=800",
        "https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800"
      ],
      description: foundCourse.description || `Master professional workplace communication with this comprehensive ${foundCourse.category} course.`,
      whatYouLearn: [
        'Write professional emails, reports, and business correspondence',
        'Deliver compelling presentations and pitches',
        'Master negotiation and persuasion techniques',
        'Lead and participate in effective business meetings',
        'Understand business vocabulary and industry-specific terminology',
        'Develop professional phone and video call etiquette',
        'Create persuasive proposals and business documents',
        'Navigate cross-cultural business communication'
      ],
      requirements: [
        'Intermediate English level (B1-B2)',
        'Basic understanding of business concepts',
        'Access to a computer or tablet',
        'Willingness to practice speaking and writing',
        'Microphone for speaking exercises'
      ],
      syllabus: [
        {
          week: 1,
          title: "Professional Email Communication",
          topics: ["Email structure and formatting", "Tone and register", "Common business phrases", "Response templates"]
        },
        {
          week: 2,
          title: "Business Presentations",
          topics: ["Presentation structure", "Visual aids", "Body language", "Q&A handling"]
        },
        {
          week: 3,
          title: "Meeting Management",
          topics: ["Agenda setting", "Participation techniques", "Decision making", "Action items"]
        },
        {
          week: 4,
          title: "Negotiation Skills",
          topics: ["Persuasion techniques", "Compromise strategies", "Win-win solutions", "Closing deals"]
        }
      ],
      specifications: {
        'Course ID': `COURSE-${foundCourse.id}`,
        'Level': foundCourse.level,
        'Duration': '8 weeks (self-paced)',
        'Total Lessons': '32 video lessons',
        'Estimated Time': '4-6 hours per week',
        'Language': 'English',
        'Certificate': 'Yes, upon completion',
        'Lifetime Access': 'Yes',
        'Mobile Access': 'Yes, iOS and Android',
        'Support': 'Email and community forum'
      },
      features: [
        'Lifetime access to all course materials',
        'Certificate of completion',
        'Access on mobile and desktop',
        'Downloadable resources and templates',
        'Interactive exercises and quizzes',
        'Real-world business scenarios',
        'Community forum support',
        '30-day money-back guarantee'
      ],
      inStock: true,
      badge: foundCourse.rating >= 4.8 ? "BESTSELLER" : "NEW"
    };
  }, [id]);

  const course = courseData;

  const formatPrice = (price) => {
    return `${price.toLocaleString('vi-VN')}₫`;
  };

  const calculateDiscount = () => {
    if (!course.originalPrice || course.originalPrice <= course.price) return 0;
    return Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100);
  };

  const handleMouseMove = (e) => {
    if (!imageRef.current) return;
    
    const rect = imageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    setZoomPosition({ x, y });
  };

  const handleMouseEnter = () => {
    setIsZoomed(true);
  };

  const handleMouseLeave = () => {
    setIsZoomed(false);
  };

  // Get related courses (exclude current course)
  const relatedCourses = useMemo(() => {
    const courseId = parseInt(id);
    return mockCourses
      .filter(c => c.id !== courseId)
      .slice(0, 4)
      .map(c => ({
        id: c.id,
        name: c.name,
        price: c.price,
        image: c.image
      }));
  }, [id]);

  const handleEnrollNow = () => {
    addToCart({
      id: course.id,
      name: course.name,
      price: course.price, // Already in VND
      originalPrice: course.originalPrice,
      image: course.images[0],
      quantity: 1,
      type: 'course',
      level: course.level,
      instructor: course.instructor
    });

    navigate('/cart');
  };

  const handleAddToCart = () => {
    addToCart({
      id: course.id,
      name: course.name,
      price: course.price,
      originalPrice: course.originalPrice,
      image: course.images[0],
      quantity: 1,
      type: 'course',
      level: course.level,
      instructor: course.instructor
    });

    alert('Course added to cart!');
  };

  const handleToggleWishlist = async () => {
    try {
      const courseIdNum = parseInt(id);
      if (isInWishlist(courseIdNum)) {
        await removeFromWishlist(courseIdNum);
        alert('Removed from wishlist');
      } else {
        await addToWishlist(courseIdNum);
        alert('Added to wishlist');
      }
    } catch (error) {
      alert('An error occurred: ' + error.message);
    }
  };

  const discount = calculateDiscount();
  const inWishlist = isInWishlist(parseInt(id));

  return (
    <Layout>
      <div className="pdp-page course-detail-page">
        <div className="pdp-breadcrumbs">
          <div className="container">
            <button className="breadcrumb-link" onClick={() => navigate('/home')}>Home</button>
            <span className="breadcrumb-separator">/</span>
            <button className="breadcrumb-link" onClick={() => navigate('/courses')}>Courses</button>
            <span className="breadcrumb-separator">/</span>
            <span className="breadcrumb-active">{course.name}</span>
          </div>
        </div>

        <div className="pdp-main">
          <div className="container">
            <div className="pdp-layout">
              <div className="pdp-gallery">
                <div 
                  className="gallery-main"
                  ref={imageRef}
                  onMouseMove={handleMouseMove}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <img 
                    src={course.images[selectedImage]} 
                    alt={course.name}
                    style={isZoomed ? {
                      transform: 'scale(2)',
                      transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                      cursor: 'zoom-in'
                    } : {}}
                  />
                  {discount > 0 && (
                    <div className="discount-badge">-{discount}%</div>
                  )}
                  {course.badge && (
                    <div className="course-badge-overlay">{course.badge}</div>
                  )}
                </div>
                <div className="gallery-thumbs">
                  {course.images.map((image, index) => (
                    <button
                      key={index}
                      className={`thumb-item ${selectedImage === index ? 'active' : ''}`}
                      onClick={() => setSelectedImage(index)}
                    >
                      <img src={image} alt={`${course.name} ${index + 1}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pdp-details course-details">
                <div className="product-header course-header">
                  <span className="brand-label category-label">{course.category}</span>
                  <span className="sku-label">ID: {course.sku}</span>
                </div>

                <h1 className="product-title course-title">{course.name}</h1>

                <div className="course-meta-info">
                  <div className="product-rating course-rating">
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`star ${star <= Math.floor(course.rating) ? 'filled' : ''}`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="rating-text">
                      {course.rating} ({course.reviewCount} reviews)
                    </span>
                  </div>

                  <div className="course-stats">
                    <div className="stat-item">
                      <span className="stat-icon">👥</span>
                      <span className="stat-value">{course.studentsCount.toLocaleString()} students</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">📚</span>
                      <span className="stat-value">{course.lessons} lessons</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">⏱️</span>
                      <span className="stat-value">{course.duration}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-icon">📊</span>
                      <span className="stat-value">{course.level}</span>
                    </div>
                  </div>

                  <div className="instructor-info">
                    <span className="instructor-icon">👨‍🏫</span>
                    <span className="instructor-text">Instructor: <strong>{course.instructor}</strong></span>
                  </div>
                </div>

                <div className="price-section">
                  <div className="price-main">
                    <span className="current-price">{formatPrice(course.price)}</span>
                    {course.originalPrice > course.price && (
                      <>
                        <span className="original-price">{formatPrice(course.originalPrice)}</span>
                        <span className="discount-label">-{discount}%</span>
                      </>
                    )}
                  </div>
                  <div className="stock-status">
                    <span className="in-stock">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M13.3332 4L5.99984 11.3333L2.6665 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Available now
                    </span>
                  </div>
                </div>

                <div className="product-description course-short-desc">
                  <p>{course.description}</p>
                </div>

                <div className="action-buttons course-actions">
                  <button className="btn-buy-now btn-enroll-now" onClick={handleEnrollNow}>
                    ENROLL NOW
                  </button>
                  <button className="btn-add-cart btn-add-to-cart" onClick={handleAddToCart}>
                    ADD TO CART
                  </button>
                  <button
                    className={`btn-wishlist ${inWishlist ? 'active' : ''}`}
                    onClick={handleToggleWishlist}
                    aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill={inWishlist ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                  </button>
                </div>

                <div className="benefits-list course-benefits">
                  <div className="benefit">
                    <div className="benefit-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    </div>
                    <div className="benefit-content">
                      <strong>Certificate of Completion</strong>
                      <span>Earn a certificate upon course completion</span>
                    </div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    </div>
                    <div className="benefit-content">
                      <strong>Lifetime Access</strong>
                      <span>Learn at your own pace, anytime</span>
                    </div>
                  </div>
                  <div className="benefit">
                    <div className="benefit-icon">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </div>
                    <div className="benefit-content">
                      <strong>Expert Support</strong>
                      <span>Get help from instructors and community</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pdp-tabs course-tabs">
          <div className="container">
            <div className="tabs-nav">
              <button
                className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                What You'll Learn
              </button>
              <button
                className={`tab-btn ${activeTab === 'syllabus' ? 'active' : ''}`}
                onClick={() => setActiveTab('syllabus')}
              >
                Course Syllabus
              </button>
              <button
                className={`tab-btn ${activeTab === 'specifications' ? 'active' : ''}`}
                onClick={() => setActiveTab('specifications')}
              >
                Course Details
              </button>
              <button
                className={`tab-btn ${activeTab === 'lessons' ? 'active' : ''}`}
                onClick={() => setActiveTab('lessons')}
              >
                Danh sách bài học
              </button>
              <button
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                Reviews ({course.reviewCount})
              </button>
            </div>

            <div className="tabs-content">
              {activeTab === 'description' && (
                <div className="tab-panel">
                  <h3 className="panel-heading">What You'll Learn</h3>
                  <ul className="features-list learning-objectives">
                    {course.whatYouLearn.map((item, index) => (
                      <li key={index}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <h4 className="panel-subheading">Requirements</h4>
                  <ul className="requirements-list">
                    {course.requirements.map((req, index) => (
                      <li key={index}>
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                          <circle cx="8" cy="8" r="3" fill="currentColor"/>
                        </svg>
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'syllabus' && (
                <div className="tab-panel">
                  <h3 className="panel-heading">Course Syllabus</h3>
                  <div className="syllabus-content">
                    {course.syllabus.map((week, index) => (
                      <div key={index} className="syllabus-week">
                        <h4 className="week-title">Week {week.week}: {week.title}</h4>
                        <ul className="week-topics">
                          {week.topics.map((topic, topicIndex) => (
                            <li key={topicIndex}>
                              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M6 8L8 10L10 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5"/>
                              </svg>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="tab-panel">
                  <h3 className="panel-heading">Course Details</h3>
                  <table className="specs-table">
                    <tbody>
                      {Object.entries(course.specifications).map(([key, value]) => (
                        <tr key={key}>
                          <td className="spec-label">{key}</td>
                          <td className="spec-value">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <h4 className="panel-subheading">What's Included</h4>
                  <ul className="features-list">
                    {course.features.map((feature, index) => (
                      <li key={index}>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'lessons' && (
                <div className="tab-panel">
                  <h3 className="panel-heading">Danh sách bài học</h3>
                  <div className="lessons-list">
                    {[
                      { id: 1, title: "Giới thiệu khóa học", duration: "15:30", type: "video", completed: false },
                      { id: 2, title: "Professional Email Communication - Phần 1", duration: "22:45", type: "video", completed: false },
                      { id: 3, title: "Professional Email Communication - Phần 2", duration: "18:20", type: "video", completed: false },
                      { id: 4, title: "Business Presentations - Cấu trúc bài thuyết trình", duration: "25:10", type: "video", completed: false },
                      { id: 5, title: "Business Presentations - Kỹ thuật thuyết trình", duration: "20:30", type: "video", completed: false },
                      { id: 6, title: "Bài tập thực hành - Email Writing", duration: "30:00", type: "assignment", completed: false },
                      { id: 7, title: "Meeting Management - Phần 1", duration: "19:45", type: "video", completed: false },
                      { id: 8, title: "Meeting Management - Phần 2", duration: "21:15", type: "video", completed: false }
                    ].map((lesson, index) => (
                      <div
                        key={lesson.id}
                        className="lesson-item"
                        onClick={() => navigate(`/course/${course.id}/lesson/${lesson.id}`)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                            lesson.completed
                              ? 'bg-green-500 text-white'
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {lesson.completed ? '✓' : index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{lesson.title}</h4>
                            <div className="flex items-center gap-3 mt-1">
                              <span className="text-sm text-gray-500">{lesson.duration}</span>
                              {lesson.type === 'assignment' && (
                                <span className="text-xs px-2 py-1 rounded bg-amber-100 text-amber-700">
                                  Bài tập
                                </span>
                              )}
                              {lesson.type === 'video' && (
                                <span className="text-xs px-2 py-1 rounded bg-blue-100 text-blue-700">
                                  Video
                                </span>
                              )}
                            </div>
                          </div>
                          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-800">
                      💡 <strong>Lưu ý:</strong> Đăng ký khóa học để xem toàn bộ nội dung bài học và bắt đầu học tập ngay!
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="tab-panel">
                  <h3 className="panel-heading">Student Reviews</h3>
                  <div className="reviews-summary">
                    <div className="summary-score">
                      <span className="score-number">{course.rating}</span>
                      <div className="score-stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <span
                            key={star}
                            className={`star ${star <= Math.floor(course.rating) ? 'filled' : ''}`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                      <span className="score-count">{course.reviewCount} reviews</span>
                    </div>
                  </div>
                  <div className="reviews-list">
                    <div className="review-item">
                      <div className="review-header">
                        <div className="reviewer-avatar">JD</div>
                        <div className="reviewer-details">
                          <strong className="reviewer-name">John Davis</strong>
                          <div className="review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className="star filled">★</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="review-text">Excellent course! The instructor explains business concepts clearly and provides practical examples. I've already applied what I learned in my job presentations.</p>
                      <span className="review-time">2 days ago</span>
                    </div>
                    <div className="review-item">
                      <div className="review-header">
                        <div className="reviewer-avatar">SM</div>
                        <div className="reviewer-details">
                          <strong className="reviewer-name">Sarah Martinez</strong>
                          <div className="review-stars">
                            {[1, 2, 3, 4].map((star) => (
                              <span key={star} className="star filled">★</span>
                            ))}
                            <span className="star">★</span>
                          </div>
                        </div>
                      </div>
                      <p className="review-text">Great content and well-structured. The email templates are especially useful. Would recommend to anyone looking to improve their business communication skills.</p>
                      <span className="review-time">1 week ago</span>
                    </div>
                    <div className="review-item">
                      <div className="review-header">
                        <div className="reviewer-avatar">MK</div>
                        <div className="reviewer-details">
                          <strong className="reviewer-name">Michael Kim</strong>
                          <div className="review-stars">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span key={star} className="star filled">★</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="review-text">This course exceeded my expectations. The instructor is knowledgeable and the practical exercises really help reinforce the concepts. Highly recommended!</p>
                      <span className="review-time">2 weeks ago</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="pdp-related related-courses">
          <div className="container">
            <h2 className="section-title">Related Courses</h2>
            <div className="related-grid">
              {relatedCourses.map((item) => (
                <div
                  key={item.id}
                  className="related-card"
                  onClick={() => {
                    navigate(`/course/${item.id}`);
                    window.scrollTo(0, 0);
                  }}
                >
                  <div className="related-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="related-info">
                    <h3 className="related-name">{item.name}</h3>
                    <div className="related-price">
                      <span>${item.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

