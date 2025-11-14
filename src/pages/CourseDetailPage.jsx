import React, { useState, useRef, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components';
import { useCart, useWishlist } from '../contexts';

// Mock courses data - should match with adminService mockProducts
const mockCourses = [
  {
    id: 1,
    name: 'Business English for Professionals - Complete Course',
    title: 'Business English for Professionals - Complete Course',
    price: 790000,
    originalPrice: 1290000,
    image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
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
    image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=400',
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
    image: 'https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=400',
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
    image: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=400',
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
    const foundCourse = mockCourses.find((c) => c.id === courseId);

    if (!foundCourse) {
      return mockCourses[0];
    }

    return {
      id: foundCourse.id,
      name: foundCourse.name,
      title: foundCourse.title,
      price: foundCourse.price,
      originalPrice: foundCourse.originalPrice,
      sku: `COURSE-${foundCourse.category.toUpperCase().replace(/\s+/g, '-')}-2024`,
      instructor: foundCourse.instructor,
      rating: foundCourse.rating,
      reviewCount: Math.floor(foundCourse.rating * 100),
      studentsCount: Math.floor(foundCourse.rating * 1000),
      level: foundCourse.level,
      category: foundCourse.category,
      duration: '8 weeks',
      lessons: 32,
      images: [
        foundCourse.image,
        'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800',
        'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800'
      ],
      description:
        foundCourse.description ||
        `Master professional workplace communication with this comprehensive ${foundCourse.category} course.`,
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
          title: 'Professional Email Communication',
          topics: [
            'Email structure and formatting',
            'Tone and register',
            'Common business phrases',
            'Response templates'
          ]
        },
        {
          week: 2,
          title: 'Business Presentations',
          topics: ['Presentation structure', 'Visual aids', 'Body language', 'Q&A handling']
        },
        {
          week: 3,
          title: 'Meeting Management',
          topics: ['Agenda setting', 'Participation techniques', 'Decision making', 'Action items']
        },
        {
          week: 4,
          title: 'Negotiation Skills',
          topics: ['Persuasion techniques', 'Compromise strategies', 'Win-win solutions', 'Closing deals']
        }
      ],
      specifications: {
        'Course ID': `COURSE-${foundCourse.id}`,
        Level: foundCourse.level,
        Duration: '8 weeks (self-paced)',
        'Total Lessons': '32 video lessons',
        'Estimated Time': '4-6 hours per week',
        Language: 'English',
        Certificate: 'Yes, upon completion',
        'Lifetime Access': 'Yes',
        'Mobile Access': 'Yes, iOS and Android',
        Support: 'Email and community forum'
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
      badge: foundCourse.rating >= 4.8 ? 'BESTSELLER' : 'NEW'
    };
  }, [id]);

  const course = courseData;

  const formatPrice = (price) => `${price.toLocaleString('vi-VN')}₫`;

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

  const handleMouseEnter = () => setIsZoomed(true);
  const handleMouseLeave = () => setIsZoomed(false);

  // Related courses (exclude current)
  const relatedCourses = useMemo(() => {
    const courseId = parseInt(id);
    return mockCourses
      .filter((c) => c.id !== courseId)
      .slice(0, 4)
      .map((c) => ({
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
      price: course.price,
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
      <div className="min-h-screen bg-slate-50 pb-16">
        {/* Breadcrumbs sticky dưới header */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <button
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => navigate('/home')}
              >
                Home
              </button>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <button
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => navigate('/courses')}
              >
                Courses
              </button>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span className="text-slate-900 font-semibold line-clamp-1">{course.name}</span>
            </div>
          </div>
        </div>

        {/* Main section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
            {/* Gallery */}
            <div className="space-y-4">
              <div
                ref={imageRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="relative aspect-[4/3] bg-slate-100 rounded-3xl overflow-hidden border border-slate-200 shadow-[0_18px_45px_rgba(15,23,42,0.15)]"
              >
                <img
                  src={course.images[selectedImage]}
                  alt={course.name}
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={
                    isZoomed
                      ? {
                          transform: 'scale(2)',
                          transformOrigin: `${zoomPosition.x}% ${zoomPosition.y}%`,
                          cursor: 'zoom-in'
                        }
                      : {}
                  }
                />
                {discount > 0 && (
                  <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
                    -{discount}%
                  </div>
                )}
                {course.badge && (
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-lg">
                    {course.badge}
                  </div>
                )}
                <div className="absolute bottom-0 inset-x-0 h-20 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
              </div>

              <div className="grid grid-cols-5 gap-2">
                {course.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative rounded-2xl overflow-hidden border transition-all ${
                      selectedImage === index
                        ? 'border-blue-500 ring-2 ring-blue-400/60'
                        : 'border-slate-200 hover:border-blue-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${course.name} ${index + 1}`}
                      className="w-full h-16 object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div className="space-y-6">
              {/* Header */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-[0.14em]">
                    {course.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    ID:{' '}
                    <span className="font-semibold text-slate-700">
                      {course.sku}
                    </span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
                  {course.name}
                </h1>

                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-lg ${
                            star <= Math.floor(course.rating)
                              ? 'text-yellow-400'
                              : 'text-slate-300'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {course.rating} ({course.reviewCount} reviews)
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-600">
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">👥</span>
                      <span>{course.studentsCount.toLocaleString()} students</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">📚</span>
                      <span>{course.lessons} lessons</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">⏱️</span>
                      <span>{course.duration}</span>
                    </div>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <div className="flex items-center gap-1.5">
                      <span className="text-base">📊</span>
                      <span>{course.level}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="text-lg">👨‍🏫</span>
                    <span>
                      Instructor:{' '}
                      <strong className="font-semibold">{course.instructor}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Price + CTA */}
              <div className="space-y-4 bg-white/90 rounded-3xl border border-slate-100 shadow-xl p-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex flex-col">
                    <div className="flex items-baseline gap-3">
                      <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        {formatPrice(course.price)}
                      </span>
                      {course.originalPrice > course.price && (
                        <>
                          <span className="text-base sm:text-lg text-slate-400 line-through font-semibold">
                            {formatPrice(course.originalPrice)}
                          </span>
                          <span className="inline-flex px-2.5 py-1 text-xs font-bold rounded-full bg-red-50 text-red-600 border border-red-200">
                            -{discount}%
                          </span>
                        </>
                      )}
                    </div>
                    <span className="mt-1 text-xs text-slate-500">
                      One-time payment · Lifetime access
                    </span>
                  </div>

                  <div className="text-right text-xs sm:text-sm">
                    <span className="inline-flex items-center text-emerald-600 font-semibold">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        className="mr-1"
                      >
                        <path
                          d="M13.3332 4L5.99984 11.3333L2.6665 8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Available now
                    </span>
                    <p className="text-xs text-slate-500">
                      Learn anywhere, anytime
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-700">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    className="group relative flex-1 min-w-[180px] px-5 py-3.5 rounded-2xl text-sm font-black text-white overflow-hidden shadow-2xl hover:shadow-3xl hover:scale-[1.02] transition-all bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
                    onClick={handleEnrollNow}
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      ENROLL NOW
                      <svg
                        className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </span>
                  </button>

                  <button
                    className="flex-1 min-w-[160px] px-5 py-3.5 rounded-2xl text-sm font-bold border-2 border-slate-200 text-slate-800 bg-white hover:border-blue-500 hover:text-blue-600 hover:shadow-xl hover:scale-[1.02] transition-all"
                    onClick={handleAddToCart}
                  >
                    ADD TO CART
                  </button>

                  <button
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-all ${
                      inWishlist
                        ? 'bg-red-500 text-white border-red-500'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-red-400 hover:text-red-500'
                    }`}
                    onClick={handleToggleWishlist}
                    aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill={inWishlist ? 'currentColor' : 'none'}
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 mt-2">
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 text-blue-600">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                        <polyline points="22 4 12 14.01 9 11.01"></polyline>
                      </svg>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-800">
                        Certificate of Completion
                      </div>
                      <div className="text-slate-500">
                        Earn a certificate after finishing the course
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 text-purple-600">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                      </svg>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-800">
                        Lifetime Access
                      </div>
                      <div className="text-slate-500">
                        Learn at your own pace, forever
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="mt-0.5 text-emerald-600">
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                    </div>
                    <div className="text-xs">
                      <div className="font-semibold text-slate-800">
                        Expert Support
                      </div>
                      <div className="text-slate-500">
                        Get help from instructors & community
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Tabs nav */}
            <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-200">
              {[
                { id: 'description', label: "What You'll Learn" },
                { id: 'syllabus', label: 'Course Syllabus' },
                { id: 'specifications', label: 'Course Details' },
                { id: 'lessons', label: 'Danh sách bài học' },
                { id: 'reviews', label: `Reviews (${course.reviewCount})` }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-md'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tabs content */}
            <div className="mt-6 bg-white/90 rounded-3xl border border-slate-100 shadow-xl p-5 sm:p-7">
              {activeTab === 'description' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    What You'll Learn
                  </h3>
                  <ul className="space-y-3">
                    {course.whatYouLearn.map((item, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-sm text-slate-700"
                      >
                        <span className="mt-0.5 text-emerald-500">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 20 20"
                            fill="none"
                          >
                            <path
                              d="M16.6667 5L7.50004 14.1667L3.33337 10"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-2">
                      Requirements
                    </h4>
                    <ul className="space-y-2">
                      {course.requirements.map((req, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 text-blue-500">
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 16 16"
                              fill="none"
                            >
                              <circle
                                cx="8"
                                cy="8"
                                r="7"
                                stroke="currentColor"
                                strokeWidth="1.5"
                              />
                              <circle cx="8" cy="8" r="3" fill="currentColor" />
                            </svg>
                          </span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'syllabus' && (
                <div className="space-y-5">
                  <h3 className="text-lg font-black text-slate-900 mb-2">
                    Course Syllabus
                  </h3>
                  {course.syllabus.map((week, index) => (
                    <div
                      key={index}
                      className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                    >
                      <h4 className="font-semibold text-slate-900 mb-2">
                        Week {week.week}: {week.title}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-slate-700">
                        {week.topics.map((topic, topicIndex) => (
                          <li
                            key={topicIndex}
                            className="flex items-start gap-2"
                          >
                            <span className="mt-0.5 text-emerald-500">
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 16 16"
                                fill="none"
                              >
                                <path
                                  d="M6 8L8 10L10 6"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                                <circle
                                  cx="8"
                                  cy="8"
                                  r="7"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                />
                              </svg>
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'specifications' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-black text-slate-900 mb-3">
                      Course Details
                    </h3>
                    <div className="overflow-hidden rounded-2xl border border-slate-100">
                      <table className="w-full text-sm">
                        <tbody>
                          {Object.entries(course.specifications).map(
                            ([key, value]) => (
                              <tr
                                key={key}
                                className="border-b border-slate-100 last:border-b-0"
                              >
                                <td className="w-1/3 bg-slate-50/70 px-4 py-2.5 font-semibold text-slate-700">
                                  {key}
                                </td>
                                <td className="px-4 py-2.5 text-slate-800">
                                  {value}
                                </td>
                              </tr>
                            )
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-base font-bold text-slate-900 mb-2">
                      What's Included
                    </h4>
                    <ul className="space-y-2">
                      {course.features.map((feature, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <span className="mt-0.5 text-emerald-500">
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 20 20"
                              fill="none"
                            >
                              <path
                                d="M16.6667 5L7.50004 14.1667L3.33337 10"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'lessons' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-slate-900">
                    Danh sách bài học
                  </h3>
                  <div className="space-y-2">
                    {[
                      {
                        id: 1,
                        title: 'Giới thiệu khóa học',
                        duration: '15:30',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 2,
                        title: 'Professional Email Communication - Phần 1',
                        duration: '22:45',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 3,
                        title: 'Professional Email Communication - Phần 2',
                        duration: '18:20',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 4,
                        title: 'Business Presentations - Cấu trúc bài thuyết trình',
                        duration: '25:10',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 5,
                        title: 'Business Presentations - Kỹ thuật thuyết trình',
                        duration: '20:30',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 6,
                        title: 'Bài tập thực hành - Email Writing',
                        duration: '30:00',
                        type: 'assignment',
                        completed: false
                      },
                      {
                        id: 7,
                        title: 'Meeting Management - Phần 1',
                        duration: '19:45',
                        type: 'video',
                        completed: false
                      },
                      {
                        id: 8,
                        title: 'Meeting Management - Phần 2',
                        duration: '21:15',
                        type: 'video',
                        completed: false
                      }
                    ].map((lesson, index) => (
                      <button
                        key={lesson.id}
                        onClick={() =>
                          navigate(`/course/${course.id}/lesson/${lesson.id}`)
                        }
                        className="w-full text-left rounded-2xl border border-slate-100 hover:border-blue-300 bg-slate-50/60 hover:bg-white transition-colors"
                      >
                        <div className="flex items-center gap-4 p-4">
                          <div
                            className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold ${
                              lesson.completed
                                ? 'bg-green-500 text-white'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {lesson.completed ? '✓' : index + 1}
                          </div>
                          <div className="flex-1">
                            <h4 className="text-sm font-semibold text-slate-900">
                              {lesson.title}
                            </h4>
                            <div className="flex items-center gap-3 mt-1 text-xs">
                              <span className="text-slate-500">
                                {lesson.duration}
                              </span>
                              {lesson.type === 'assignment' && (
                                <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-700">
                                  Bài tập
                                </span>
                              )}
                              {lesson.type === 'video' && (
                                <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                                  Video
                                </span>
                              )}
                            </div>
                          </div>
                          <svg
                            className="w-5 h-5 text-slate-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M9 5l7 7-7 7"
                            />
                          </svg>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-4 p-4 rounded-2xl bg-blue-50 border border-blue-100 text-sm text-blue-800">
                    💡 <strong>Lưu ý:</strong> Đăng ký khóa học để xem toàn bộ nội dung bài
                    học và bắt đầu học tập ngay.
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <h3 className="text-lg font-black text-slate-900">
                    Student Reviews
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl font-black text-slate-900">
                        {course.rating}
                      </span>
                      <div>
                        <div className="flex items-center gap-1 mb-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span
                              key={star}
                              className={`text-lg ${
                                star <= Math.floor(course.rating)
                                  ? 'text-yellow-400'
                                  : 'text-slate-300'
                              }`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-xs text-slate-500">
                          {course.reviewCount} reviews
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {[
                      {
                        avatar: 'JD',
                        name: 'John Davis',
                        stars: 5,
                        text: 'Excellent course! The instructor explains business concepts clearly and provides practical examples. I\'ve already applied what I learned in my job presentations.',
                        time: '2 days ago'
                      },
                      {
                        avatar: 'SM',
                        name: 'Sarah Martinez',
                        stars: 4,
                        text: 'Great content and well-structured. The email templates are especially useful. Would recommend to anyone looking to improve their business communication skills.',
                        time: '1 week ago'
                      },
                      {
                        avatar: 'MK',
                        name: 'Michael Kim',
                        stars: 5,
                        text: 'This course exceeded my expectations. The instructor is knowledgeable and the practical exercises really help reinforce the concepts. Highly recommended!',
                        time: '2 weeks ago'
                      }
                    ].map((review) => (
                      <div
                        key={review.name}
                        className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                      >
                        <div className="flex items-start gap-3 mb-2">
                          <div className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-900 text-white text-xs font-semibold">
                            {review.avatar}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <strong className="text-sm text-slate-900">
                                {review.name}
                              </strong>
                              <span className="text-xs text-slate-500">
                                {review.time}
                              </span>
                            </div>
                            <div className="flex items-center gap-0.5 mt-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <span
                                  key={star}
                                  className={`text-sm ${
                                    star <= review.stars
                                      ? 'text-yellow-400'
                                      : 'text-slate-300'
                                  }`}
                                >
                                  ★
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-slate-700">
                          {review.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related courses */}
        <div className="mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-4">
              Related Courses
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {relatedCourses.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    navigate(`/course/${item.id}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="text-left bg-white/90 rounded-3xl border border-slate-100 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent opacity-70" />
                  </div>
                  <div className="p-4">
                    <h3 className="text-sm font-semibold text-slate-900 line-clamp-2 mb-2">
                      {item.name}
                    </h3>
                    <div className="text-base font-black text-blue-600">
                      {formatPrice(item.price)}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
