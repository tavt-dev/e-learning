import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components';
import { useAuth } from '../contexts';

export default function MyLearningPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Helper to get user-specific storage key
    const getUserStorageKey = (baseKey, userEmail) => {
      if (!userEmail) {
        return baseKey;
      }
      const emailKey = userEmail.toLowerCase().replace(/[^a-z0-9]/g, '_');
      return `${baseKey}_${emailKey}`;
    };

    // Lấy khóa học đã đăng ký từ localStorage
    const loadEnrolledCourses = () => {
      try {
        const userEmail = user?.email || null;
        const baseKey = 'elearning_user_orders';
        const userOrdersKey = getUserStorageKey(baseKey, userEmail);
        const orders = JSON.parse(localStorage.getItem(userOrdersKey) || '[]');
        const courses = [];
        
        orders.forEach(order => {
          if (order.products && order.products.length > 0) {
            order.products.forEach(product => {
              if (product.type === 'course' || !product.type) {
                const existingCourse = courses.find(c => c.id === product.id);
                if (!existingCourse) {
                  courses.push({
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    instructor: product.instructor || 'Unknown',
                    level: product.level || 'All Levels',
                    progress: Math.floor(Math.random() * 100), // Tạm thời random
                    lastAccessed: new Date().toISOString(),
                    totalLessons: 32,
                    completedLessons: Math.floor(Math.random() * 32)
                  });
                }
              }
            });
          }
        });

        setEnrolledCourses(courses);
      } catch (error) {
        console.error('Error loading enrolled courses:', error);
      } finally {
        setLoading(false);
      }
    };

    loadEnrolledCourses();
  }, [isAuthenticated, navigate]);

  const handleContinueLearning = (courseId) => {
    navigate(`/course/${courseId}/learn`);
  };

  const handleViewCourse = (courseId) => {
    navigate(`/course/${courseId}`);
  };

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Đang tải khóa học...</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Khóa học của tôi
            </h1>
            <p className="text-gray-600">
              Tiếp tục học tập và theo dõi tiến độ của bạn
            </p>
          </div>

          {enrolledCourses.length === 0 ? (
            <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-12 text-center">
              <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">📚</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Bạn chưa có khóa học nào
              </h2>
              <p className="text-gray-600 mb-6">
                Hãy khám phá và đăng ký khóa học để bắt đầu học tập
              </p>
              <button
                onClick={() => navigate('/courses')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                Khám phá khóa học
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-105"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={course.image}
                      alt={course.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-sm text-gray-900">
                        {course.level}
                      </span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <div className="flex items-center justify-between text-white text-sm mb-2">
                        <span>{course.completedLessons}/{course.totalLessons} bài học</span>
                        <span>{course.progress}%</span>
                      </div>
                      <div className="w-full bg-white/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
                      {course.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      Giảng viên: <span className="font-semibold">{course.instructor}</span>
                    </p>

                    <div className="flex gap-3">
                      <button
                        onClick={() => handleContinueLearning(course.id)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold text-sm hover:shadow-lg hover:scale-105 transition-all"
                      >
                        Tiếp tục học
                      </button>
                      <button
                        onClick={() => handleViewCourse(course.id)}
                        className="px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-700 font-medium text-sm hover:bg-gray-50 transition-all"
                      >
                        Xem chi tiết
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

