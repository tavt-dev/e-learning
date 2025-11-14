import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Layout, CourseCard } from '../components';

export default function CourseListPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [viewMode, setViewMode] = useState('grid');
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // 1 trang 8 khóa học
  const ITEMS_PER_PAGE = 8;

  const courses = [
    {
      id: 1,
      title: "English for Beginners - Complete Foundation Course",
      description: "Start your English journey with comprehensive lessons covering grammar, vocabulary, and conversation.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Sarah Johnson",
      rating: 4.8,
      studentsCount: 12500,
      lessons: 48,
      duration: "12 weeks",
      price: 490000,
      badge: "HOT",
      category: "general-english"
    },
    {
      id: 2,
      title: "IELTS Preparation - Speaking & Writing Mastery",
      description: "Achieve your target IELTS score with proven strategies and practice materials.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Dr. Michael Chen",
      rating: 4.9,
      studentsCount: 8900,
      lessons: 36,
      duration: "10 weeks",
      price: 890000,
      originalPrice: 129,
      badge: "BESTSELLER",
      category: "ielts-preparation"
    },
    {
      id: 3,
      title: "Business English for Professionals",
      description: "Master workplace communication, presentations, and professional correspondence.",
      level: "Advanced",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Emma Williams",
      rating: 4.7,
      studentsCount: 6200,
      lessons: 32,
      duration: "8 weeks",
      price: 790000,
      category: "business-english"
    },
    {
      id: 4,
      title: "Conversational English - Speak with Confidence",
      description: "Improve your speaking fluency through interactive lessons and real-life scenarios.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "James Brown",
      rating: 4.8,
      studentsCount: 10300,
      lessons: 40,
      duration: "10 weeks",
      price: 590000,
      badge: "NEW",
      category: "speaking-listening"
    },
    {
      id: 5,
      title: "TOEIC Complete Preparation Program",
      description: "Master all sections of the TOEIC exam with expert guidance and practice tests.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "David Kim",
      rating: 4.9,
      studentsCount: 7800,
      lessons: 42,
      duration: "10 weeks",
      price: 850000,
      category: "toeic-preparation"
    },
    {
      id: 6,
      title: "English Grammar Mastery - From Basics to Advanced",
      description: "Build a strong foundation in English grammar with clear explanations and practice.",
      level: "All Levels",
      image: "https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Lisa Anderson",
      rating: 4.6,
      studentsCount: 9500,
      lessons: 55,
      duration: "14 weeks",
      price: 450000,
      category: "general-english"
    },
    {
      id: 7,
      title: "English for Kids - Fun Learning Adventure",
      description: "Engaging and interactive English lessons designed specifically for young learners.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Maria Garcia",
      rating: 4.8,
      studentsCount: 11200,
      lessons: 30,
      duration: "8 weeks",
      price: 390000,
      badge: "NEW",
      category: "english-for-kids"
    },
    {
      id: 8,
      title: "Advanced Writing Skills - Academic & Professional",
      description: "Develop sophisticated writing skills for academic papers and professional documents.",
      level: "Advanced",
      image: "https://images.pexels.com/photos/5212329/pexels-photo-5212329.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Robert Taylor",
      rating: 4.7,
      studentsCount: 4300,
      lessons: 28,
      duration: "7 weeks",
      price: 690000,
      category: "business-english"
    },
    {
      id: 9,
      title: "Pronunciation Bootcamp - Neutral Accent Training",
      description: "Fix common pronunciation mistakes and develop a clear, confident accent.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Olivia Martinez",
      rating: 4.8,
      studentsCount: 5400,
      lessons: 24,
      duration: "6 weeks",
      price: 550000,
      category: "speaking-listening"
    },
    {
      id: 10,
      title: "English for Customer Service & Hospitality",
      description: "Essential English for hotels, restaurants, cafés and tourism workers.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/3769747/pexels-photo-3769747.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Thomas Green",
      rating: 4.5,
      studentsCount: 3100,
      lessons: 20,
      duration: "5 weeks",
      price: 350000,
      category: "business-english"
    },
    {
      id: 11,
      title: "Email Writing in English - Professional & Polite",
      description: "Write clear, polite and effective emails for international business.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/3746311/pexels-photo-3746311.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Emily Parker",
      rating: 4.7,
      studentsCount: 6800,
      lessons: 18,
      duration: "4 weeks",
      price: 420000,
      category: "business-english"
    },
    {
      id: 12,
      title: "IELTS Reading & Listening Intensive",
      description: "Boost your IELTS Reading and Listening bands with exam-style practice.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/4144294/pexels-photo-4144294.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Daniel Lee",
      rating: 4.9,
      studentsCount: 9200,
      lessons: 34,
      duration: "9 weeks",
      price: 920000,
      category: "ielts-preparation"
    },
    {
      id: 13,
      title: "Everyday English Conversation Topics",
      description: "Speak naturally about daily life. travel. work and hobbies.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/1181562/pexels-photo-1181562.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Jack Wilson",
      rating: 4.6,
      studentsCount: 7300,
      lessons: 26,
      duration: "7 weeks",
      price: 410000,
      category: "speaking-listening"
    },
    {
      id: 14,
      title: "English for IT & Software Engineers",
      description: "Technical English for developers. meetings. documentation and remote work.",
      level: "Advanced",
      image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Kevin Nguyen",
      rating: 4.8,
      studentsCount: 3900,
      lessons: 22,
      duration: "6 weeks",
      price: 790000,
      category: "business-english"
    },
    {
      id: 15,
      title: "English Vocabulary Builder - 3000+ Words",
      description: "Systematic vocabulary training with context. quizzes and flashcards.",
      level: "All Levels",
      image: "https://images.pexels.com/photos/4144165/pexels-photo-4144165.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Sophia Turner",
      rating: 4.7,
      studentsCount: 8100,
      lessons: 40,
      duration: "12 weeks",
      price: 540000,
      category: "general-english"
    },
    {
      id: 16,
      title: "TOEIC Listening Master Class",
      description: "Master TOEIC listening sections with strategies and timed practice.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/4144144/pexels-photo-4144144.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Hiro Tanaka",
      rating: 4.8,
      studentsCount: 5600,
      lessons: 25,
      duration: "6 weeks",
      price: 690000,
      category: "toeic-preparation"
    },
    {
      id: 17,
      title: "Kids English Phonics & Reading",
      description: "Fun phonics-based learning to help kids read and pronounce correctly.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/8618061/pexels-photo-8618061.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Anna Petrova",
      rating: 4.9,
      studentsCount: 4500,
      lessons: 24,
      duration: "6 weeks",
      price: 330000,
      category: "english-for-kids"
    },
    {
      id: 18,
      title: "Business Meetings in English",
      description: "Lead and join international meetings confidently using the right phrases.",
      level: "Advanced",
      image: "https://images.pexels.com/photos/3183172/pexels-photo-3183172.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Laura Schmidt",
      rating: 4.7,
      studentsCount: 5200,
      lessons: 21,
      duration: "5 weeks",
      price: 730000,
      category: "business-english"
    },
    {
      id: 19,
      title: "Intensive Grammar Review for Exams",
      description: "Fast-track grammar review for IELTS. TOEIC. TOEFL and other exams.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Mark Johnson",
      rating: 4.6,
      studentsCount: 6400,
      lessons: 30,
      duration: "8 weeks",
      price: 580000,
      category: "general-english"
    },
    {
      id: 20,
      title: "Listening Practice with Real English",
      description: "Train your ears with real-life dialogues and native-speaker audio.",
      level: "All Levels",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Rachel Adams",
      rating: 4.8,
      studentsCount: 7700,
      lessons: 27,
      duration: "7 weeks",
      price: 5200000,
      category: "speaking-listening"
    }
  ];

  const categories = [
    { value: 'all', label: 'Tất cả danh mục' },
    { value: 'general-english', label: 'Tiếng Anh tổng quát (General English)' },
    { value: 'speaking-listening', label: 'Nghe. Nói (Speaking & Listening)' },
    { value: 'ielts-preparation', label: 'Luyện thi IELTS' },
    { value: 'toeic-preparation', label: 'Luyện thi TOEIC' },
    { value: 'business-english', label: 'Tiếng Anh công việc (Business English)' },
    { value: 'english-for-kids', label: 'Tiếng Anh cho trẻ em' },
  ];

  const levels = [
    { value: 'all', label: 'Tất cả trình độ' },
    { value: 'beginner', label: 'Sơ cấp (Beginner)' },
    { value: 'intermediate', label: 'Trung cấp (Intermediate)' },
    { value: 'advanced', label: 'Nâng cao (Advanced)' },
  ];

  const priceRanges = [
    { value: 'all', label: 'Tất cả mức giá' },
    { value: 'free', label: 'Miễn phí' },
    { value: 'under50', label: 'Dưới $50' },
    { value: '50-100', label: 'Từ $50 đến $100' },
    { value: 'over100', label: 'Trên $100' },
  ];

  const filteredCourses = courses.filter(course => {
    if (selectedCategory !== 'all' && course.category !== selectedCategory) return false;
    if (selectedLevel !== 'all' && course.level.toLowerCase() !== selectedLevel) return false;

    if (priceRange !== 'all') {
      if (priceRange === 'free' && course.price > 0) return false;
      if (priceRange === 'under50' && course.price >= 50) return false;
      if (priceRange === '50-100' && (course.price < 50 || course.price >= 100)) return false;
      if (priceRange === 'over100' && course.price < 100) return false;
    }

    return true;
  });

  const sortedCourses = [...filteredCourses].sort((a, b) => {
    switch (sortBy) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'popular':
        return b.studentsCount - a.studentsCount;
      case 'name-asc':
        return a.title.localeCompare(b.title);
      case 'name-desc':
        return b.title.localeCompare(a.title);
      default:
        return 0;
    }
  });

  // pagination
  const totalPages = Math.max(1, Math.ceil(sortedCourses.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCourses = sortedCourses.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // đổi filter/sort là quay về trang 1
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, selectedLevel, priceRange, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedLevel('all');
    setPriceRange('all');
    setSortBy('default');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' || selectedLevel !== 'all' || priceRange !== 'all';

  return (
    <Layout>
      <div className="min-h-screen pb-16 bg-slate-50">
        {/* Breadcrumbs */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm">
              <Link
                to="/home"
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                Trang chủ
              </Link>
              <svg
                className="w-4 h-4 text-gray-400"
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
              <span className="text-gray-900 font-semibold">Khóa học</span>
            </div>
          </div>
        </div>

        {/* Hero header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
          <div className="w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <p className="text-sm font-semibold tracking-[0.2em] text-blue-100 uppercase mb-3">
                  Học tiếng Anh trực tuyến
                </p>
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white mb-3">
                  Tất cả khóa học tiếng Anh
                </h1>
                <p className="text-base sm:text-lg text-blue-100 max-w-2xl">
                  Khám phá các khóa học tiếng Anh được tuyển chọn cho mọi trình độ. từ cơ bản đến giao tiếp. công việc chuyên nghiệp.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="px-4 py-3 bg-white/10 rounded-2xl border border-white/20">
                  <p className="text-xs text-blue-100 font-semibold uppercase tracking-wide">
                    Tổng số khóa học
                  </p>
                  <p className="text-2xl font-black text-white">
                    {courses.length}
                  </p>
                </div>
                <div className="px-4 py-3 bg-white/10 rounded-2xl border border-white/20">
                  <p className="text-xs text-blue-100 font-semibold uppercase tracking-wide">
                    Kết quả phù hợp
                  </p>
                  <p className="text-2xl font-black text-white">
                    {sortedCourses.length}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="w-[90%] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Sidebar Filters - Desktop */}
            <aside className="hidden lg:block w-72 flex-shrink-0">
              <div className="card p-6 sticky top-32">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Bộ lọc</h2>
                  {hasActiveFilters && (
                    <button
                      onClick={resetFilters}
                      className="text-sm text-primary hover:text-primary-dark font-medium"
                    >
                      Xóa bộ lọc
                    </button>
                  )}
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Danh mục</h3>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <label
                        key={cat.value}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="category"
                          value={cat.value}
                          checked={selectedCategory === cat.value}
                          onChange={(e) => setSelectedCategory(e.target.value)}
                          className="w-4 h-4 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">
                          {cat.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Level Filter */}
                <div className="mb-6">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Trình độ</h3>
                  <div className="space-y-2">
                    {levels.map((level) => (
                      <label
                        key={level.value}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="level"
                          value={level.value}
                          checked={selectedLevel === level.value}
                          onChange={(e) => setSelectedLevel(e.target.value)}
                          className="w-4 h-4 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">
                          {level.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Filter */}
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Giá</h3>
                  <div className="space-y-2">
                    {priceRanges.map((range) => (
                      <label
                        key={range.value}
                        className="flex items-center gap-2 cursor-pointer group"
                      >
                        <input
                          type="radio"
                          name="price"
                          value={range.value}
                          checked={priceRange === range.value}
                          onChange={(e) => setPriceRange(e.target.value)}
                          className="w-4 h-4 text-primary focus:ring-primary"
                        />
                        <span className="text-sm text-gray-700 group-hover:text-gray-900">
                          {range.label}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 min-w-0">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className="lg:hidden btn btn-secondary"
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="3" y1="6" x2="21" y2="6"></line>
                      <line x1="3" y1="12" x2="21" y2="12"></line>
                      <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                    Bộ lọc
                  </button>
                  <span className="text-sm text-gray-600">
                    Đang hiển thị{' '}
                    <span className="font-semibold text-gray-900">
                      {sortedCourses.length}
                    </span>{' '}
                    khóa học
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {/* View Mode Toggle */}
                  <div className="flex items-center gap-1 p-1 bg-gray-100 rounded-lg">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded transition-colors ${
                        viewMode === 'grid'
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                      aria-label="Xem dạng lưới"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                      </svg>
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded transition-colors ${
                        viewMode === 'list'
                          ? 'bg-white text-primary shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                      aria-label="Xem dạng danh sách"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <line x1="8" y1="6" x2="21" y2="6"></line>
                        <line x1="8" y1="12" x2="21" y2="12"></line>
                        <line x1="8" y1="18" x2="21" y2="18"></line>
                        <line x1="3" y1="6" x2="3.01" y2="6"></line>
                        <line x1="3" y1="12" x2="3.01" y2="12"></line>
                        <line x1="3" y1="18" x2="3.01" y2="18"></line>
                      </svg>
                    </button>
                  </div>

                  {/* Sort Select */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="input text-sm"
                  >
                    <option value="default">Sắp xếp mặc định</option>
                    <option value="price-asc">Giá. Thấp đến cao</option>
                    <option value="price-desc">Giá. Cao đến thấp</option>
                    <option value="rating">Đánh giá cao nhất</option>
                    <option value="popular">Nhiều học viên nhất</option>
                    <option value="name-asc">Tên khóa học. A → Z</option>
                    <option value="name-desc">Tên khóa học. Z → A</option>
                  </select>
                </div>
              </div>

              {/* Results */}
              {sortedCourses.length === 0 ? (
                <div className="card p-12 text-center">
                  <div className="text-6xl mb-4">🔍</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Không tìm thấy khóa học nào
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Thử thay đổi bộ lọc để xem thêm kết quả phù hợp hơn nhé.
                  </p>
                  <button className="btn btn-primary" onClick={resetFilters}>
                    Xóa tất cả bộ lọc
                  </button>
                </div>
              ) : (
                <>
                  <div
                    className={`grid gap-6 ${
                      viewMode === 'grid'
                        ? 'md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4'
                        : 'grid-cols-1'
                    }`}
                  >
                    {paginatedCourses.map((course) => (
                      <CourseCard key={course.id} course={course} viewMode={viewMode} />
                    ))}
                  </div>

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-12">
                      <button
                        className="btn btn-ghost"
                        disabled={currentPage === 1}
                        onClick={() =>
                          setCurrentPage((prev) => Math.max(1, prev - 1))
                        }
                      >
                        Trước
                      </button>

                      {Array.from({ length: totalPages }, (_, i) => {
                        const page = i + 1;
                        const isActive = page === currentPage;
                        return (
                          <button
                            key={page}
                            className={isActive ? 'btn btn-primary' : 'btn btn-ghost'}
                            onClick={() => setCurrentPage(page)}
                          >
                            {page}
                          </button>
                        );
                      })}

                      <button
                        className="btn btn-ghost"
                        disabled={currentPage === totalPages}
                        onClick={() =>
                          setCurrentPage((prev) =>
                            Math.min(totalPages, prev + 1)
                          )
                        }
                      >
                        Sau
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Filters Overlay */}
        {isMobileFiltersOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-50 lg:hidden"
            onClick={() => setIsMobileFiltersOpen(false)}
          >
            <div
              className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-xl overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Bộ lọc</h2>
                  <button
                    onClick={() => setIsMobileFiltersOpen(false)}
                    className="p-2 text-gray-600 hover:text-gray-900"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Danh mục</h3>
                    <div className="space-y-2">
                      {categories.map((cat) => (
                        <label
                          key={cat.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="category-mobile"
                            value={cat.value}
                            checked={selectedCategory === cat.value}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="w-4 h-4 text-primary"
                          />
                          <span className="text-sm text-gray-700">{cat.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Trình độ</h3>
                    <div className="space-y-2">
                      {levels.map((level) => (
                        <label
                          key={level.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="level-mobile"
                            value={level.value}
                            checked={selectedLevel === level.value}
                            onChange={(e) => setSelectedLevel(e.target.value)}
                            className="w-4 h-4 text-primary"
                          />
                          <span className="text-sm text-gray-700">{level.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-900 mb-3">Giá</h3>
                    <div className="space-y-2">
                      {priceRanges.map((range) => (
                        <label
                          key={range.value}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name="price-mobile"
                            value={range.value}
                            checked={priceRange === range.value}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="w-4 h-4 text-primary"
                          />
                          <span className="text-sm text-gray-700">{range.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      resetFilters();
                      setIsMobileFiltersOpen(false);
                    }}
                    className="w-full btn btn-secondary"
                  >
                    Đặt lại bộ lọc
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
