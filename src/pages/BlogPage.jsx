import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components';

export default function BlogPage() {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 'news', name: 'Tin tức' },
    { id: 'promotion', name: 'Khuyến mãi' },
    { id: 'tips', name: 'Mẹo học tập' },
    { id: 'guide', name: 'Hướng dẫn' }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'E-LEARNING tặng code ưu đãi độc quyền sốc cho học viên',
      excerpt: 'Chương trình ưu đãi đặc biệt dành riêng cho học viên của E-LEARNING. Nhận ngay mã giảm giá lên đến 250.000đ cho các khóa học chất lượng cao...',
      image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'promotion',
      date: '2024-01-15',
      author: 'E-LEARNING',
      readTime: '3 phút đọc'
    },
    {
      id: 2,
      title: 'Bí quyết học tiếng Anh hiệu quả cho người mới bắt đầu',
      excerpt: 'Việc lựa chọn phương pháp học tiếng Anh phù hợp là vô cùng quan trọng đối với người mới bắt đầu. Hãy cùng E-LEARNING tìm hiểu những phương pháp học hiệu quả nhất...',
      image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'guide',
      date: '2024-01-12',
      author: 'Nguyễn Văn A',
      readTime: '5 phút đọc'
    },
    {
      id: 3,
      title: 'E-LEARNING ra mắt khóa học mới dành cho năm 2024',
      excerpt: 'Bộ khóa học mới năm 2024 của E-LEARNING mang đến những nội dung học tập hiện đại, phù hợp với nhu cầu học tiếng Anh của mọi đối tượng...',
      image: 'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'news',
      date: '2024-01-10',
      author: 'E-LEARNING',
      readTime: '4 phút đọc'
    },
    {
      id: 4,
      title: '5 phương pháp học tiếng Anh tại nhà hiệu quả',
      excerpt: 'Không cần đến trung tâm, bạn vẫn có thể nâng cao trình độ tiếng Anh với 5 phương pháp học đơn giản tại nhà cùng các khóa học online của E-LEARNING...',
      image: 'https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'tips',
      date: '2024-01-08',
      author: 'Trần Thị B',
      readTime: '6 phút đọc'
    },
    {
      id: 5,
      title: 'Mega Sale cuối năm - Giảm giá lên đến 50% toàn bộ khóa học',
      excerpt: 'Sự kiện Mega Sale lớn nhất trong năm đã quay trở lại! Hàng trăm khóa học tiếng Anh giảm giá sốc lên đến 50%. Đừng bỏ lỡ cơ hội nâng cao trình độ tiếng Anh với giá tốt nhất...',
      image: 'https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'promotion',
      date: '2024-01-05',
      author: 'E-LEARNING',
      readTime: '2 phút đọc'
    },
    {
      id: 6,
      title: 'Cách duy trì thói quen học tiếng Anh hàng ngày',
      excerpt: 'Những mẹo đơn giản nhưng hiệu quả giúp bạn duy trì thói quen học tiếng Anh hàng ngày. Tìm hiểu ngay để cải thiện trình độ tiếng Anh của bạn một cách bền vững...',
      image: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'guide',
      date: '2024-01-03',
      author: 'Lê Văn C',
      readTime: '4 phút đọc'
    },
    {
      id: 7,
      title: 'Top 10 xu hướng học tiếng Anh năm 2024',
      excerpt: 'Khám phá những xu hướng học tiếng Anh hot nhất trong năm 2024. Từ phương pháp học, công nghệ đến nội dung, tất cả đều được E-LEARNING cập nhật và giới thiệu đến bạn...',
      image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800',
      category: 'tips',
      date: '2024-01-01',
      author: 'Phạm Văn D',
      readTime: '7 phút đọc'
    }
  ];

  const featuredPost = blogPosts[0];

  const filteredPosts =
    selectedCategory === 'all'
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  // Không hiển thị lại bài nổi bật trong grid
  const visiblePosts = filteredPosts.filter((p) => p.id !== featuredPost.id);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getCategoryName = (categoryId) => {
    return categories.find((c) => c.id === categoryId)?.name || categoryId;
  };

  return (
    <Layout>
      <div className="min-h-screen bg-slate-50">
        {/* Breadcrumbs giống CartPage: Trang chủ > Tin tức */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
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
              <span className="text-gray-900 font-semibold">
                Tin tức & Sự kiện
              </span>
            </div>
          </div>
        </div>

        {/* Hero + nội dung chính */}
        <div className="border-b border-slate-200/60 bg-gradient-to-b from-slate-50 via-white to-slate-50/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-100 text-[11px] font-semibold uppercase tracking-[0.16em] text-blue-700 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                  Blog & Tin tức
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-slate-900 mb-2">
                  Tin tức & Sự kiện từ E-Learning
                </h1>
                <p className="text-sm sm:text-base text-slate-600 max-w-xl">
                  Cập nhật ưu đãi, mẹo học tập và xu hướng tiếng Anh mới nhất dành cho bạn.
                </p>
              </div>

              <div className="w-full md:w-80">
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Tìm bài viết, khuyến mãi..."
                    className="w-full px-4 py-2.5 pl-10 text-sm rounded-2xl border border-slate-200 bg-white/80 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-transparent placeholder:text-slate-400"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.target.value) {
                        navigate(`/search?q=${encodeURIComponent(e.target.value)}`);
                      }
                    }}
                  />
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="11" cy="11" r="7" />
                      <path d="m20 20-3.5-3.5" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          {/* Featured post */}
          {featuredPost && (
            <div
              className="relative overflow-hidden rounded-3xl bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] border border-slate-100 mb-8 md:mb-10 cursor-pointer group"
              onClick={() => navigate(`/blog/${featuredPost.id}`)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-purple-600/5 to-pink-600/5 pointer-events-none" />
              <div className="grid md:grid-cols-5 gap-0 relative">
                <div className="md:col-span-3 p-5 sm:p-7 lg:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 mb-3">
                      <span className="px-2 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                        Nổi bật
                      </span>
                      <span className="h-px w-8 bg-slate-200" />
                      <span>{getCategoryName(featuredPost.category)}</span>
                    </div>

                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                      {featuredPost.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-600 line-clamp-3 sm:line-clamp-4 mb-4">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500 mt-2">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="inline-flex w-7 h-7 rounded-full bg-blue-50 text-blue-600 items-center justify-center">
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 16 16"
                            fill="none"
                          >
                            <path
                              d="M8 8a3 3 0 100-6 3 3 0 000 6zM8 10c-3.866 0-7 2.015-7 4.5v.5h14v-.5c0-2.485-3.134-4.5-7-4.5z"
                              fill="currentColor"
                            />
                          </svg>
                        </span>
                        <span className="font-medium text-slate-700">
                          {featuredPost.author}
                        </span>
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span>{formatDate(featuredPost.date)}</span>
                      <span className="w-1 h-1 rounded-full bg-slate-300" />
                      <span className="inline-flex items-center gap-1">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <circle
                            cx="8"
                            cy="8"
                            r="6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M8 4v4l3 2"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        {featuredPost.readTime}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-blue-600 font-semibold text-xs sm:text-sm">
                      Đọc ngay
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          d="M9 5l7 7-7 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                </div>

                <div className="md:col-span-2 relative">
                  <div className="h-56 md:h-full overflow-hidden">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover md:rounded-l-none rounded-b-3xl md:rounded-r-3xl transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>
          )}

          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-6 md:mb-8">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-[0.18em]">
              Danh mục
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const isActive = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={[
                      'px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border',
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white border-transparent shadow-md shadow-blue-500/20'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200 hover:text-blue-600 hover:bg-blue-50/40'
                    ].join(' ')}
                  >
                    {category.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Posts grid */}
          {visiblePosts.length === 0 ? (
            <div className="py-14 flex flex-col items-center text-center text-slate-500">
              <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center mb-3">
                <span className="text-2xl">📰</span>
              </div>
              <p className="font-semibold mb-1">
                Chưa có bài viết trong danh mục này
              </p>
              <p className="text-sm text-slate-500 max-w-sm">
                Hãy quay lại sau để cập nhật thêm tin tức và bài viết mới nhất.
              </p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {visiblePosts.map((post) => (
                <article
                  key={post.id}
                  className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
                  onClick={() => navigate(`/blog/${post.id}`)}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/35 via-transparent to-transparent opacity-80" />
                    <span className="absolute top-3 left-3 inline-flex items-center px-2.5 py-1 text-[11px] font-semibold rounded-full bg-white/90 text-slate-800 shadow-sm">
                      {getCategoryName(post.category)}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col px-4 sm:px-5 pt-4 pb-4">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 mb-2">
                      <span>{formatDate(post.date)}</span>
                      <span className="inline-flex items-center gap-1 text-slate-500">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <circle
                            cx="8"
                            cy="8"
                            r="6"
                            stroke="currentColor"
                            strokeWidth="1.5"
                          />
                          <path
                            d="M8 4v4l3 2"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                          />
                        </svg>
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-semibold text-slate-900 mb-2 line-clamp-2 group-hover:text-blue-700 transition-colors">
                      {post.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-600 mb-3 line-clamp-3">
                      {post.excerpt}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                        >
                          <path
                            d="M8 8a3 3 0 100-6 3 3 0 000 6zM8 10c-3.866 0-7 2.015-7 4.5v.5h14v-.5c0-2.485-3.134-4.5-7-4.5z"
                            fill="currentColor"
                          />
                        </svg>
                        <span className="font-medium text-slate-700">
                          {post.author}
                        </span>
                      </span>
                      <button
                        type="button"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 group-hover:text-purple-600"
                      >
                        Đọc thêm
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path
                            d="M9 5l7 7-7 7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination demo */}
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 text-slate-500 bg-white hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M10 4l-4 4 4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Trước
            </button>

            <button className="px-3 py-2 text-xs sm:text-sm rounded-xl bg-slate-900 text-white font-semibold shadow-sm">
              1
            </button>
            <button className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              2
            </button>
            <button className="px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50">
              3
            </button>

            <button className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 text-slate-600 bg-white hover:bg-slate-50">
              Sau
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M6 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
