import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components';

// Mock blog posts data - should match with BlogPage blogPosts
const blogPosts = [
  {
    id: 1,
    title: 'E-LEARNING tặng code ưu đãi độc quyền sốc cho học viên',
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Khuyến mãi',
    date: '2024-01-15',
    author: 'E-LEARNING',
    readTime: '3 phút đọc',
    content: `
      <p>Chương trình ưu đãi đặc biệt dành riêng cho học viên của E-LEARNING đã chính thức được triển khai. Đây là cơ hội tuyệt vời để các khách hàng trung thành có thể sở hữu những khóa học chất lượng cao với mức giá ưu đãi nhất.</p>

      <h2>Các mã giảm giá độc quyền</h2>
      <p>E-LEARNING tự hào giới thiệu ba mức ưu đãi hấp dẫn dành cho học viên:</p>

      <ul>
        <li><strong>CAMP50</strong> - Giảm 50.000₫ cho đơn hàng từ 999.000₫</li>
        <li><strong>CAMP100</strong> - Giảm 100.000₫ cho đơn hàng từ 1.599.000₫</li>
        <li><strong>CAMP250</strong> - Giảm 250.000₫ cho đơn hàng từ 2.999.000₫</li>
      </ul>

      <h2>Cách thức áp dụng</h2>
      <p>Việc sử dụng mã giảm giá vô cùng đơn giản. Bạn chỉ cần:</p>

      <ol>
        <li>Chọn khóa học yêu thích và thêm vào giỏ hàng</li>
        <li>Tiến hành thanh toán</li>
        <li>Nhập mã giảm giá phù hợp vào ô "Mã giảm giá"</li>
        <li>Nhấn "Áp dụng" để hưởng ưu đãi</li>
      </ol>

      <h2>Thời gian áp dụng</h2>
      <p>Chương trình có hiệu lực từ ngày 15/01/2024 đến hết ngày 31/01/2024. Đừng bỏ lỡ cơ hội tuyệt vời này!</p>

      <h2>Điều khoản và điều kiện</h2>
      <ul>
        <li>Mỗi khách hàng chỉ được sử dụng mỗi mã giảm giá một lần</li>
        <li>Không áp dụng đồng thời với các chương trình khuyến mãi khác</li>
        <li>Mã giảm giá chỉ áp dụng cho khóa học không sale</li>
        <li>E-LEARNING có quyền thay đổi hoặc kết thúc chương trình mà không cần báo trước</li>
      </ul>

      <p>Hãy nhanh tay đăng ký và tận hưởng những ưu đãi độc quyền từ E-LEARNING. Trải nghiệm học tập tuyệt vời với những khóa học chất lượng cao đang chờ đón bạn!</p>
    `
  },
  {
    id: 2,
    title: 'Bí quyết học tiếng Anh hiệu quả cho người mới bắt đầu',
    image: 'https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Hướng dẫn',
    date: '2024-01-12',
    author: 'Nguyễn Văn A',
    readTime: '5 phút đọc',
    content: `
      <p>Việc lựa chọn phương pháp học tiếng Anh phù hợp là vô cùng quan trọng đối với người mới bắt đầu. Hãy cùng E-LEARNING tìm hiểu những phương pháp học hiệu quả nhất.</p>
      <h2>1. Xây dựng nền tảng vững chắc</h2>
      <p>Bắt đầu với ngữ pháp cơ bản và từ vựng thông dụng là bước đầu tiên quan trọng.</p>
      <h2>2. Luyện tập hàng ngày</h2>
      <p>Dành ít nhất 30 phút mỗi ngày để luyện tập sẽ giúp bạn cải thiện nhanh chóng.</p>
    `
  },
  {
    id: 3,
    title: 'E-LEARNING ra mắt khóa học mới dành cho năm 2024',
    image: 'https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Tin tức',
    date: '2024-01-10',
    author: 'E-LEARNING',
    readTime: '4 phút đọc',
    content: `
      <p>Bộ khóa học mới năm 2024 của E-LEARNING mang đến những nội dung học tập hiện đại, phù hợp với nhu cầu học tiếng Anh của mọi đối tượng.</p>
    `
  },
  {
    id: 4,
    title: '5 phương pháp học tiếng Anh tại nhà hiệu quả',
    image: 'https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Mẹo học tập',
    date: '2024-01-08',
    author: 'Trần Thị B',
    readTime: '6 phút đọc',
    content: `
      <p>Không cần đến trung tâm, bạn vẫn có thể nâng cao trình độ tiếng Anh với 5 phương pháp học đơn giản tại nhà cùng các khóa học online của E-LEARNING.</p>
    `
  },
  {
    id: 5,
    title: 'Mega Sale cuối năm - Giảm giá lên đến 50% toàn bộ khóa học',
    image: 'https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Khuyến mãi',
    date: '2024-01-05',
    author: 'E-LEARNING',
    readTime: '2 phút đọc',
    content: `
      <p>Sự kiện Mega Sale lớn nhất trong năm đã quay trở lại! Hàng trăm khóa học tiếng Anh giảm giá sốc lên đến 50%.</p>
    `
  },
  {
    id: 6,
    title: 'Cách duy trì thói quen học tiếng Anh hàng ngày',
    image: 'https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Hướng dẫn',
    date: '2024-01-03',
    author: 'Lê Văn C',
    readTime: '4 phút đọc',
    content: `
      <p>Những mẹo đơn giản nhưng hiệu quả giúp bạn duy trì thói quen học tiếng Anh hàng ngày.</p>
    `
  },
  {
    id: 7,
    title: 'Top 10 xu hướng học tiếng Anh năm 2024',
    image: 'https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=1200',
    category: 'Mẹo học tập',
    date: '2024-01-01',
    author: 'Phạm Văn D',
    readTime: '7 phút đọc',
    content: `
      <p>Khám phá những xu hướng học tiếng Anh hot nhất trong năm 2024.</p>
    `
  }
];

export default function BlogDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const post = useMemo(() => {
    const postId = parseInt(id);
    const foundPost = blogPosts.find((p) => p.id === postId);
    return foundPost || blogPosts[0];
  }, [id]);

  const relatedPosts = useMemo(() => {
    const postId = parseInt(id);
    return blogPosts
      .filter((p) => p.id !== postId)
      .slice(0, 3)
      .map((p) => ({
        id: p.id,
        title: p.title,
        image: p.image,
        date: p.date
      }));
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <Layout>
      <div className="detail-page min-h-screen bg-slate-50">
        {/* Breadcrumb premium, dính dưới header */}
        <div className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 shadow-sm sticky top-20 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <button
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => navigate('/home')}
              >
                Trang chủ
              </button>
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
              <button
                className="font-medium hover:text-blue-600 transition-colors"
                onClick={() => navigate('/blog')}
              >
                Tin tức
              </button>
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
              <span className="text-slate-900 font-semibold line-clamp-1">
                {post.title}
              </span>
            </div>
          </div>
        </div>

        {/* Main content */}
        <div className="detail-content max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(260px,0.9fr)] gap-8 lg:gap-10">
            {/* Article */}
            <article className="article bg-white/90 rounded-3xl border border-slate-100 shadow-[0_18px_45px_rgba(15,23,42,0.12)] overflow-hidden">
              {/* Header */}
              <header className="article-head px-5 sm:px-7 lg:px-10 pt-6 sm:pt-8 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  <span className="article-category inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700 border border-blue-100 uppercase tracking-[0.16em]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="font-medium">E-LEARNING Blog</span>
                  </span>
                </div>

                <h1 className="article-headline text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 tracking-tight mb-5">
                  {post.title}
                </h1>

                <div className="article-info flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-500">
                  <span className="info-item inline-flex items-center gap-1.5">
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
                      {post.author}
                    </span>
                  </span>

                  <span className="w-1 h-1 rounded-full bg-slate-300" />

                  <span className="info-item inline-flex items-center gap-1.5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M13.5 2h-11A1.5 1.5 0 001 3.5v9A1.5 1.5 0 002.5 14h11a1.5 1.5 0 001.5-1.5v-9A1.5 1.5 0 0013.5 2z"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M11 1v2M5 1v2M1 6h14"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      />
                    </svg>
                    {formatDate(post.date)}
                  </span>

                  <span className="w-1 h-1 rounded-full bg-slate-300" />

                  <span className="info-item inline-flex items-center gap-1.5">
                    <svg
                      width="16"
                      height="16"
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
              </header>

              {/* Cover image */}
              <div className="article-image relative overflow-hidden max-h-[420px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-transparent" />
              </div>

              {/* Body */}
              <div className="article-body px-5 sm:px-7 lg:px-10 py-6 sm:py-8 text-[15px] leading-relaxed text-slate-700 space-y-4">
                <div
                  className="prose prose-slate max-w-none prose-headings:mt-6 prose-headings:mb-3 prose-h2:text-xl prose-h2:font-bold prose-ul:list-disc prose-ol:list-decimal prose-li:marker:text-slate-400 prose-a:text-blue-600"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>

              {/* Footer: tags + share */}
              <footer className="article-foot px-5 sm:px-7 lg:px-10 py-6 border-t border-slate-100 bg-slate-50/80">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="article-tags flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-[0.16em] mr-2">
                      Từ khóa
                    </span>
                    {['E-LEARNING', 'Khuyến mãi', 'Ưu đãi', 'Thành viên'].map(
                      (tag) => (
                        <span
                          key={tag}
                          className="tag-item px-3 py-1 text-xs font-medium rounded-full bg-white border border-slate-200 text-slate-700"
                        >
                          {tag}
                        </span>
                      )
                    )}
                  </div>

                  <div className="article-share flex flex-wrap items-center gap-3">
                    <span className="share-text text-xs font-semibold text-slate-500 uppercase tracking-[0.16em]">
                      Chia sẻ
                    </span>
                    <div className="flex gap-2">
                      <button className="share-btn facebook inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition-colors">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        Facebook
                      </button>
                      <button className="share-btn twitter inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-sky-500 text-white hover:bg-sky-600 transition-colors">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                        </svg>
                        Twitter
                      </button>
                      <button className="share-btn zalo inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-blue-500 text-white hover:bg-blue-600 transition-colors">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                        >
                          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 16.97c-.558.663-2.122 1.546-3.894 1.546-3.037 0-5.5-2.463-5.5-5.5S10.963 7.516 14 7.516c3.037 0 5.5 2.463 5.5 5.5 0 1.002-.27 1.94-.75 2.748l1.25 1.25-.106.956z" />
                        </svg>
                        Zalo
                      </button>
                    </div>
                  </div>
                </div>
              </footer>
            </article>

            {/* Sidebar: related + comments */}
            <div className="space-y-6 lg:space-y-8">
              {/* Related posts */}
              <section className="related-section bg-white/90 rounded-3xl border border-slate-100 shadow-xl p-5 sm:p-6">
                <h2 className="related-title text-lg sm:text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                  <span className="inline-flex w-8 h-8 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 text-white items-center justify-center shadow-md">
                    📰
                  </span>
                  Bài viết liên quan
                </h2>
                <div className="related-grid space-y-4">
                  {relatedPosts.map((relatedPost) => (
                    <button
                      key={relatedPost.id}
                      className="related-item w-full flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 hover:bg-white hover:border-blue-200 hover:shadow-md transition-all overflow-hidden text-left"
                      onClick={() => {
                        navigate(`/blog/${relatedPost.id}`);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    >
                      <div className="related-thumb w-20 h-20 flex-shrink-0 overflow-hidden">
                        <img
                          src={relatedPost.image}
                          alt={relatedPost.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="related-text flex-1 py-2 pr-3">
                        <span className="related-date block text-xs text-slate-500 mb-1">
                          {formatDate(relatedPost.date)}
                        </span>
                        <h3 className="related-heading text-sm font-semibold text-slate-900 line-clamp-2">
                          {relatedPost.title}
                        </h3>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Comments */}
              <section className="comments-area bg-white/90 rounded-3xl border border-slate-100 shadow-xl p-5 sm:p-6">
                <h2 className="comments-title text-lg sm:text-xl font-black text-slate-900 mb-4 flex items-center gap-2">
                  <span className="inline-flex w-8 h-8 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-500 text-white items-center justify-center shadow-md">
                    💬
                  </span>
                  Bình luận
                </h2>

                <div className="comment-form mb-5 space-y-3">
                  <textarea
                    placeholder="Để lại bình luận của bạn..."
                    rows={4}
                    className="comment-textarea w-full px-4 py-3 rounded-2xl border border-slate-200 bg-slate-50/70 focus:outline-none focus:ring-2 focus:ring-blue-500/70 focus:border-transparent text-sm text-slate-800 resize-none"
                  ></textarea>
                  <button className="comment-submit inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-2xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-md hover:shadow-lg hover:scale-[1.02] transition-all">
                    Gửi bình luận
                  </button>
                </div>

                <div className="comments-list space-y-4">
                  <div className="comment flex gap-3">
                    <div className="comment-avatar w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center text-sm font-bold">
                      N
                    </div>
                    <div className="comment-body flex-1">
                      <div className="comment-header flex items-center justify-between mb-1">
                        <strong className="comment-author text-sm text-slate-900">
                          Nguyễn Văn A
                        </strong>
                        <span className="comment-date text-xs text-slate-500">
                          2 ngày trước
                        </span>
                      </div>
                      <p className="comment-text text-sm text-slate-700">
                        Chương trình rất hấp dẫn. Cảm ơn E-LEARNING đã mang đến những ưu đãi tuyệt vời cho học viên.
                      </p>
                    </div>
                  </div>

                  <div className="comment flex gap-3">
                    <div className="comment-avatar w-9 h-9 rounded-full bg-purple-600 text-white flex items-center justify-center text-sm font-bold">
                      T
                    </div>
                    <div className="comment-body flex-1">
                      <div className="comment-header flex items-center justify-between mb-1">
                        <strong className="comment-author text-sm text-slate-900">
                          Trần Thị B
                        </strong>
                        <span className="comment-date text-xs text-slate-500">
                          3 ngày trước
                        </span>
                      </div>
                      <p className="comment-text text-sm text-slate-700">
                        Mình đã sử dụng mã ELEARNING2024 và rất hài lòng. Khóa học chất lượng, nội dung phong phú.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
