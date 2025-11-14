import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components';
import { useAuth } from '../contexts';

export default function LessonPage() {
  const navigate = useNavigate();
  const { courseId, lessonId } = useParams();
  const { isAuthenticated } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [currentLesson, setCurrentLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Load course và lessons data
    const loadCourseData = () => {
      // Tạm thời dùng data mẫu
      const courseData = {
        id: parseInt(courseId),
        name: "Business English for Professionals - Complete Course",
        instructor: "Emma Williams",
        image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
      };

      const lessonsData = [
        {
          id: 1,
          title: "Giới thiệu khóa học",
          duration: "15:30",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Tổng quan về khóa học và những gì bạn sẽ học được",
          completed: true
        },
        {
          id: 2,
          title: "Professional Email Communication - Phần 1",
          duration: "22:45",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Học cách viết email chuyên nghiệp với cấu trúc và tone phù hợp",
          completed: true
        },
        {
          id: 3,
          title: "Professional Email Communication - Phần 2",
          duration: "18:20",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Thực hành viết email với các tình huống thực tế",
          completed: false
        },
        {
          id: 4,
          title: "Business Presentations - Cấu trúc bài thuyết trình",
          duration: "25:10",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Học cách tạo cấu trúc bài thuyết trình hiệu quả",
          completed: false
        },
        {
          id: 5,
          title: "Business Presentations - Kỹ thuật thuyết trình",
          duration: "20:30",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Các kỹ thuật để thuyết trình tự tin và thuyết phục",
          completed: false
        },
        {
          id: 6,
          title: "Bài tập thực hành - Email Writing",
          duration: "30:00",
          type: "assignment",
          description: "Viết 3 email chuyên nghiệp cho các tình huống khác nhau",
          completed: false
        },
        {
          id: 7,
          title: "Meeting Management - Phần 1",
          duration: "19:45",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Cách tổ chức và điều hành cuộc họp hiệu quả",
          completed: false
        },
        {
          id: 8,
          title: "Meeting Management - Phần 2",
          duration: "21:15",
          type: "video",
          videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
          description: "Kỹ năng tham gia và đóng góp trong cuộc họp",
          completed: false
        }
      ];

      setCourse(courseData);
      setLessons(lessonsData);

      // Set current lesson
      const lesson = lessonId 
        ? lessonsData.find(l => l.id === parseInt(lessonId))
        : lessonsData[0];
      
      if (lesson) {
        setCurrentLesson(lesson);
      } else {
        setCurrentLesson(lessonsData[0]);
      }

      setLoading(false);
    };

    loadCourseData();
  }, [courseId, lessonId, isAuthenticated, navigate]);

  const handleLessonClick = (lesson) => {
    setCurrentLesson(lesson);
    navigate(`/course/${courseId}/lesson/${lesson.id}`);
    window.scrollTo(0, 0);
  };

  const handleMarkComplete = () => {
    if (currentLesson) {
      setLessons(prev => prev.map(lesson => 
        lesson.id === currentLesson.id 
          ? { ...lesson, completed: true }
          : lesson
      ));
      setCurrentLesson(prev => prev ? { ...prev, completed: true } : null);
    }
  };

  const handleNextLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === currentLesson?.id);
    if (currentIndex < lessons.length - 1) {
      handleLessonClick(lessons[currentIndex + 1]);
    }
  };

  const handlePrevLesson = () => {
    const currentIndex = lessons.findIndex(l => l.id === currentLesson?.id);
    if (currentIndex > 0) {
      handleLessonClick(lessons[currentIndex - 1]);
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Đang tải bài học...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const completedCount = lessons.filter(l => l.completed).length;
  const progress = Math.round((completedCount / lessons.length) * 100);

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
                <div>
                  <h1 className="text-lg font-semibold text-gray-900">{course?.name}</h1>
                  <p className="text-sm text-gray-600">Giảng viên: {course?.instructor}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-sm font-semibold text-gray-900">{progress}% hoàn thành</p>
                  <p className="text-xs text-gray-600">{completedCount}/{lessons.length} bài học</p>
                </div>
                <button
                  onClick={() => navigate(`/course/${courseId}`)}
                  className="px-4 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Về khóa học
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex max-w-7xl mx-auto">
          {/* Sidebar - Danh sách bài học */}
          <div
            className={`${
              sidebarOpen ? 'w-80' : 'w-0'
            } transition-all duration-300 bg-white border-r border-gray-200 overflow-hidden`}
          >
            <div className="h-[calc(100vh-4rem)] overflow-y-auto p-4">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Nội dung khóa học</h2>
              <div className="space-y-2">
                {lessons.map((lesson, index) => (
                  <button
                    key={lesson.id}
                    onClick={() => handleLessonClick(lesson)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      currentLesson?.id === lesson.id
                        ? 'bg-blue-50 border-2 border-blue-500'
                        : 'hover:bg-gray-50 border-2 border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
                        lesson.completed
                          ? 'bg-green-500 text-white'
                          : currentLesson?.id === lesson.id
                          ? 'bg-blue-500 text-white'
                          : 'bg-gray-200 text-gray-600'
                      }`}>
                        {lesson.completed ? '✓' : index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium ${
                          currentLesson?.id === lesson.id ? 'text-blue-900' : 'text-gray-900'
                        }`}>
                          {lesson.title}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-500">{lesson.duration}</span>
                          {lesson.type === 'assignment' && (
                            <span className="text-xs px-2 py-0.5 rounded bg-amber-100 text-amber-700">
                              Bài tập
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content - Bài học */}
          <div className="flex-1">
            {currentLesson ? (
              <div className="p-6 lg:p-8">
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <button
                      onClick={() => navigate(`/course/${courseId}`)}
                      className="hover:text-blue-600"
                    >
                      Khóa học
                    </button>
                    <span>/</span>
                    <span>{currentLesson.title}</span>
                  </div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                    {currentLesson.title}
                  </h2>
                  <p className="text-gray-600">{currentLesson.description}</p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-6">
                  {currentLesson.type === 'video' && currentLesson.videoUrl ? (
                    <div className="aspect-video bg-black">
                      <iframe
                        src={currentLesson.videoUrl}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    </div>
                  ) : (
                    <div className="aspect-video bg-gray-100 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-6xl mb-4">📝</div>
                        <p className="text-xl font-semibold text-gray-700">Bài tập thực hành</p>
                        <p className="text-gray-600 mt-2">{currentLesson.description}</p>
                        <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                          Bắt đầu làm bài
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={handlePrevLesson}
                    disabled={lessons.findIndex(l => l.id === currentLesson.id) === 0}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Bài trước
                  </button>

                  <button
                    onClick={handleMarkComplete}
                    className={`px-6 py-3 rounded-xl font-semibold transition-colors ${
                      currentLesson.completed
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-600 text-white hover:bg-blue-700'
                    }`}
                  >
                    {currentLesson.completed ? '✓ Đã hoàn thành' : 'Đánh dấu đã học'}
                  </button>

                  <button
                    onClick={handleNextLesson}
                    disabled={lessons.findIndex(l => l.id === currentLesson.id) === lessons.length - 1}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Bài tiếp theo
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-gray-600">Không tìm thấy bài học</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}

