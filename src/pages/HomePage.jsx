import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components";
import CourseCard from "../components/CourseCard";
import "./HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  // Sử dụng dữ liệu từ mockCourses (khớp với CourseDetailPage và adminService)
  const popularCourses = [
    {
      id: 1,
      title: "Business English for Professionals - Complete Course",
      description: "Khóa học tiếng Anh thương mại chuyên nghiệp toàn diện, phù hợp cho người đi làm",
      level: "Advanced",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Emma Williams",
      rating: 5,
      studentsCount: 6200,
      lessons: 32,
      duration: "8 tuần",
      price: 790000,
      originalPrice: 1290000,
      badge: "BESTSELLER"
    },
    {
      id: 2,
      title: "IELTS Preparation - Advanced Level",
      description: "Khóa học luyện thi IELTS trình độ nâng cao với chiến lược và bài tập thực hành",
      level: "Advanced",
      image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Dr. Michael Chen",
      rating: 5,
      studentsCount: 8900,
      lessons: 36,
      duration: "10 tuần",
      price: 1290000,
      originalPrice: 1790000,
      badge: "HOT"
    },
    {
      id: 3,
      title: "TOEIC Mastery - 900+ Points",
      description: "Khóa học luyện thi TOEIC đạt điểm 900+ với phương pháp học hiệu quả và bài test thực tế",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "David Kim",
      rating: 4,
      studentsCount: 7800,
      lessons: 42,
      duration: "10 tuần",
      price: 990000,
      originalPrice: 1490000
    },
    {
      id: 4,
      title: "Conversational English - Daily Life",
      description: "Khóa học tiếng Anh giao tiếp hàng ngày với các tình huống thực tế",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "James Brown",
      rating: 5,
      studentsCount: 10300,
      lessons: 40,
      duration: "10 tuần",
      price: 590000,
      originalPrice: 890000,
      badge: "NEW"
    },
    {
      id: 5,
      title: "English Grammar Masterclass",
      description: "Khóa học ngữ pháp tiếng Anh toàn diện từ cơ bản đến nâng cao",
      level: "All Levels",
      image: "https://images.pexels.com/photos/6238050/pexels-photo-6238050.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Lisa Anderson",
      rating: 4,
      studentsCount: 9500,
      lessons: 55,
      duration: "14 tuần",
      price: 690000,
      originalPrice: 990000
    }
  ];

  const courseCategories = [
    {
      id: 1,
      title: "Tiếng Anh Tổng Quát",
      subtitle: "Xây dựng nền tảng vững chắc",
      description: "Khóa học toàn diện cho mọi trình độ",
      icon: "📚",
      image: "https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=general-english",
      color: "#2563EB"
    },
    {
      id: 2,
      title: "Giao Tiếp & Nghe",
      subtitle: "Giao tiếp hiệu quả",
      description: "Luyện tập hội thoại với giáo viên bản ngữ",
      icon: "🎤",
      image: "https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=speaking-listening",
      color: "#8B5CF6"
    },
    {
      id: 3,
      title: "Luyện Thi IELTS",
      subtitle: "Đạt điểm số mơ ước",
      description: "Hướng dẫn chuyên sâu cho tất cả các kỹ năng IELTS",
      icon: "🎯",
      image: "https://images.pexels.com/photos/8532616/pexels-photo-8532616.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=ielts-preparation",
      color: "#10B981"
    },
    {
      id: 4,
      title: "Luyện Thi TOEIC",
      subtitle: "Xuất sắc trong kỳ thi",
      description: "Chương trình luyện thi TOEIC hoàn chỉnh",
      icon: "📝",
      image: "https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=toeic-preparation",
      color: "#F59E0B"
    },
    {
      id: 5,
      title: "Tiếng Anh Thương Mại",
      subtitle: "Thăng tiến sự nghiệp",
      description: "Kỹ năng giao tiếp chuyên nghiệp",
      icon: "💼",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=business-english",
      color: "#EF4444"
    },
    {
      id: 6,
      title: "Tiếng Anh Trẻ Em",
      subtitle: "Vui nhộn và tương tác",
      description: "Bài học hấp dẫn dành cho trẻ em",
      icon: "🧒",
      image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=english-for-kids",
      color: "#06B6D4"
    }
  ];

  const howItWorksSteps = [
    {
      id: 1,
      icon: "🎯",
      title: "Chọn Trình Độ Của Bạn",
      description: "Làm bài kiểm tra trình độ miễn phí để tìm điểm bắt đầu phù hợp cho hành trình học tập của bạn."
    },
    {
      id: 2,
      icon: "📚",
      title: "Chọn Khóa Học & Giáo Viên",
      description: "Duyệt danh mục khóa học phong phú và chọn các khóa học được giảng dạy bởi giáo viên bản ngữ có chứng chỉ."
    },
    {
      id: 3,
      icon: "💻",
      title: "Học Với Bài Học Tương Tác",
      description: "Truy cập các bài học video hấp dẫn, câu đố và bài tập thực hành mọi lúc, mọi nơi."
    },
    {
      id: 4,
      icon: "🏆",
      title: "Theo Dõi Tiến Độ & Nhận Chứng Chỉ",
      description: "Theo dõi sự tiến bộ của bạn và nhận chứng chỉ sau khi hoàn thành khóa học."
    }
  ];

  const benefits = [
    {
      id: 1,
      icon: "👨‍🏫",
      title: "Giáo Viên Bản Ngữ & Có Chứng Chỉ",
      description: "Học từ các nhà giáo dục giàu kinh nghiệm với chứng chỉ giảng dạy được chứng nhận"
    },
    {
      id: 2,
      icon: "⏰",
      title: "Lịch Học Linh Hoạt",
      description: "Học theo tốc độ của riêng bạn, bất cứ lúc nào và bất cứ nơi đâu bạn muốn"
    },
    {
      id: 3,
      icon: "📱",
      title: "Học Trên Mọi Thiết Bị",
      description: "Truy cập khóa học trên mọi thiết bị - máy tính, máy tính bảng hoặc điện thoại thông minh"
    },
    {
      id: 4,
      icon: "🎯",
      title: "Thực Hành Thực Tế, Không Chỉ Lý Thuyết",
      description: "Bài tập thực hành và luyện tập hội thoại trong thế giới thực"
    },
    {
      id: 5,
      icon: "♾️",
      title: "Truy Cập Trọn Đời",
      description: "Một khi đã đăng ký, truy cập khóa học của bạn mãi mãi với các cập nhật miễn phí"
    },
    {
      id: 6,
      icon: "💬",
      title: "Hỗ Trợ Cộng Đồng",
      description: "Kết nối với các học viên khác và nhận sự giúp đỡ từ đội ngũ của chúng tôi"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Nguyễn Thị Mai",
      level: "Trung cấp",
      avatar: "https://i.pravatar.cc/150?img=5",
      quote: "E-LEARNING đã thay đổi tiếng Anh của tôi! Tôi đã từ chỗ gặp khó khăn với các cuộc hội thoại cơ bản đến tự tin thuyết trình tại nơi làm việc.",
      rating: 5
    },
    {
      id: 2,
      name: "Trần Văn Nam",
      level: "Nâng cao",
      avatar: "https://i.pravatar.cc/150?img=12",
      quote: "Khóa học luyện thi IELTS thật tuyệt vời. Tôi đạt 8.0 tổng thể nhờ phương pháp có cấu trúc và các giảng viên chuyên nghiệp.",
      rating: 5
    },
    {
      id: 3,
      name: "Lê Thị Hoa",
      level: "Sơ cấp",
      avatar: "https://i.pravatar.cc/150?img=9",
      quote: "Là người mới bắt đầu hoàn toàn, tôi đánh giá cao sự kiên nhẫn và khuyến khích của các giáo viên. Bây giờ tôi có thể có những cuộc hội thoại đầy đủ!",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      id: 1,
      name: "Cơ Bản",
      price: 490000,
      interval: "tháng",
      description: "Hoàn hảo để bắt đầu",
      features: [
        "Truy cập 10 khóa học",
        "Tài liệu bài học cơ bản",
        "Truy cập diễn đàn cộng đồng",
        "Truy cập ứng dụng di động",
        "Hỗ trợ qua email"
      ]
    },
    {
      id: 2,
      name: "Chuyên Nghiệp",
      price: 990000,
      interval: "tháng",
      recommended: true,
      description: "Lựa chọn phổ biến nhất",
      features: [
        "Truy cập tất cả khóa học",
        "Tài liệu bài học nâng cao",
        "Buổi luyện tập trực tiếp (2/tháng)",
        "Chứng chỉ hoàn thành",
        "Hỗ trợ email ưu tiên",
        "Tài nguyên có thể tải xuống",
        "Theo dõi tiến độ"
      ]
    },
    {
      id: 3,
      name: "Không Giới Hạn",
      price: 1490000,
      interval: "tháng",
      description: "Dành cho người học nghiêm túc",
      features: [
        "Truy cập khóa học không giới hạn",
        "Tài liệu bài học cao cấp",
        "Buổi học trực tiếp không giới hạn",
        "Gia sư một kèm một (4 giờ/tháng)",
        "Tất cả chứng chỉ",
        "Hỗ trợ 24/7",
        "Hướng dẫn nghề nghiệp",
        "Cập nhật khóa học trọn đời"
      ]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen">
        <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary/5 pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          
          <div className="container-modern relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold animate-slideInRight backdrop-blur-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Được tin tưởng bởi 50.000+ Học viên
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight animate-fadeInUp">
                  Học Tiếng Anh với
                  <span className="text-gradient block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]"> Giảng Viên Chuyên Nghiệp</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-xl animate-fadeInUp" style={{animationDelay: '0.1s'}}>
                  Khóa học online tương tác cho người mới bắt đầu đến trình độ nâng cao.
                  Học mọi lúc, mọi nơi với các giảng viên chuyên nghiệp có chứng chỉ.
                </p>
                <div className="flex flex-wrap gap-4 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
                  <button 
                    className="btn btn-primary btn-lg group shadow-glow hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
                    onClick={() => navigate('/courses')}
                  >
                    Khám Phá Khóa Học
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                  <button 
                    className="btn btn-secondary btn-lg transform hover:scale-105 transition-all duration-300"
                    onClick={() => navigate('/free-placement-test')}
                  >
                    Kiểm Tra Trình Độ Miễn Phí
                  </button>
                </div>
                <div className="flex flex-wrap gap-8 pt-4 animate-fadeInUp" style={{animationDelay: '0.3s'}}>
                  {[
                    { value: "50K+", label: "Học viên", sublabel: "Đang học tập" },
                    { value: "500+", label: "Khóa học", sublabel: "Có sẵn ngay" },
                    { value: "98%", label: "Tỷ lệ thành công", sublabel: "Hài lòng học viên" }
                  ].map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-3 group">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-soft">
                        <span className="text-2xl font-bold text-primary">{stat.value}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{stat.label}</p>
                        <p className="text-xs text-gray-500">{stat.sublabel}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative lg:block hidden animate-fadeIn">
                <div className="relative rounded-3xl overflow-hidden shadow-soft-lg transform hover:scale-105 transition-all duration-500">
                  <img
                    src="https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Students learning online"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-3xl blur-3xl animate-pulse"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-3xl blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12 animate-fadeInUp">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Khám Phá Danh Mục Khóa Học</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Tìm khóa học hoàn hảo cho mục tiêu học tập của bạn</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courseCategories.map((category, idx) => (
                <div
                  key={category.id}
                  className="group card card-hover p-0 overflow-hidden cursor-pointer transform hover:scale-105 hover:-rotate-1 transition-all duration-500 shadow-soft hover:shadow-soft-lg"
                  onClick={() => navigate(category.link)}
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute top-4 left-4 text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                      {category.icon}
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white to-gray-50 group-hover:from-primary-50 group-hover:to-white transition-all duration-300">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">{category.title}</h3>
                    <p className="text-sm font-medium text-primary mb-2">{category.subtitle}</p>
                    <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>Khám phá khóa học</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover:translate-x-2 transition-transform">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-b from-gray-50 to-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Khóa Học Nổi Bật</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Tham gia cùng hàng nghìn học viên trong các khóa học được đánh giá cao nhất</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {popularCourses.map((course, idx) => (
                <div key={course.id} className="stagger-item" style={{animationDelay: `${idx * 0.1}s`}}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
            <div className="text-center">
              <button 
                className="btn btn-primary btn-lg shadow-glow hover:shadow-glow-lg transform hover:scale-105 transition-all duration-300"
                onClick={() => navigate('/courses')}
              >
                Xem Tất Cả Khóa Học
              </button>
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
          
          <div className="container-modern relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Cách Thức Hoạt Động</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Bắt đầu học tập trong 4 bước đơn giản</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorksSteps.map((step, index) => (
                <div key={step.id} className="relative stagger-item" style={{animationDelay: `${index * 0.15}s`}}>
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0"></div>
                  )}
                  <div className="card p-6 text-center h-full relative z-10 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-primary-50/30">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-3xl transform hover:rotate-12 transition-all duration-300 shadow-soft">
                      {step.icon}
                    </div>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center font-bold text-lg shadow-glow">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-br from-gray-50 via-white to-primary-50/30 fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Tại Sao Chọn E-LEARNING?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Học tập với nền tảng học online tốt nhất</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => (
                <div 
                  key={benefit.id} 
                  className="card p-6 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-gray-50 hover:from-primary-50 hover:to-white stagger-item"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="text-4xl mb-4 transform hover:scale-125 hover:rotate-12 transition-all duration-300 inline-block">{benefit.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Câu Chuyện Thành Công</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Xem những gì học viên của chúng tôi đã đạt được</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, idx) => (
                <div 
                  key={testimonial.id} 
                  className="card p-6 transform hover:scale-105 hover:-rotate-1 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-primary-50/20 stagger-item"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400 fill-current animate-pulse" viewBox="0 0 20 20" style={{animationDelay: `${i * 0.1}s`}}>
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      className="w-12 h-12 rounded-full object-cover ring-4 ring-primary/10 transform hover:scale-110 transition-transform duration-300"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">Học viên {testimonial.level}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
