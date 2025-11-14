import React, { useEffect, useState, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Layout } from '../components';
import { useOrders } from '../contexts';
import { useToast } from '../components/ToastContainer';
import { STORAGE_KEYS } from '../constants';

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { refreshOrders } = useOrders();
  const { showSuccess } = useToast();

  const [showAnimation, setShowAnimation] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const hasShownToast = useRef(false);

  useEffect(() => {
    // Ưu tiên lấy data từ location.state (sau khi checkout)
    let data = location.state?.orderData;

    // Nếu không có thì lấy đơn gần nhất trong localStorage
    if (!data) {
      try {
        // Helper to get user-specific storage key
        const getUserStorageKey = (baseKey, userEmail) => {
          if (!userEmail) {
            return baseKey;
          }
          const emailKey = userEmail.toLowerCase().replace(/[^a-z0-9]/g, '_');
          return `${baseKey}_${emailKey}`;
        };

        // Try to get user from localStorage
        const userStr = localStorage.getItem(STORAGE_KEYS.USER);
        let userEmail = null;
        if (userStr) {
          try {
            const user = JSON.parse(userStr);
            userEmail = user.email || null;
          } catch (e) {
            console.error('Error parsing user:', e);
          }
        }

        const baseKey = STORAGE_KEYS.USER_ORDERS;
        const userOrdersKey = getUserStorageKey(baseKey, userEmail);
        const userOrders = JSON.parse(
          localStorage.getItem(userOrdersKey) || '[]'
        );
        if (userOrders.length > 0) {
          let latest = userOrders[userOrders.length - 1];

          // Map format cũ sang format orderData
          if (!latest.customer && latest.orderNumber) {
            data = {
              orderNumber: latest.orderNumber,
              orderDate: latest.date || latest.createdAt,
              items: latest.products || [],
              total: latest.total || latest.totalAmount || 0,
              subtotal: latest.subtotal || latest.total || 0,
              discount: latest.discount || 0,
              shipping: latest.shipping || 0,
              promoCode: latest.promoCode || '',
              customer: {
                fullName: latest.customer || 'Học viên',
                phone: latest.phone || '',
                email: latest.email || '',
                paymentMethod: latest.paymentMethod || 'cod'
              }
            };
          } else {
            data = latest;
          }
        }
      } catch (error) {
        console.error('Error loading order from localStorage:', error);
      }
    }

    if (data) {
      setOrderData(data);
      setPaymentConfirmed(location.state?.paymentConfirmed || false);
      refreshOrders();
      setShowAnimation(true);

      if (!hasShownToast.current) {
        showSuccess('Thanh toán thành công. Khóa học đã được kích hoạt!');
        hasShownToast.current = true;
      }
    }
  }, [location.state, refreshOrders, showSuccess]);

  if (!orderData) {
    return (
      <Layout>
        <div className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/60 shadow-xl p-10 text-center">
              <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">📦</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Không tìm thấy thông tin đơn hàng
              </h2>
              <p className="text-gray-600 mb-6">
                Vui lòng kiểm tra lại . hoặc quay về trang chủ để tiếp tục chọn khóa học.
              </p>
              <button
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                onClick={() => navigate('/home')}
              >
                ← Về trang chủ
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  const orderNumber =
    orderData.orderNumber || `EL${Date.now().toString().slice(-8)}`;

  const orderDate = new Date(
    orderData.orderDate || Date.now()
  ).toLocaleString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  const getPaymentMethodName = (method) => {
    const methods = {
      cod: 'Thanh toán khi nhận hàng (COD)',
      bank: 'Chuyển khoản ngân hàng',
      momo: 'Ví điện tử MoMo',
      vnpay: 'Cổng thanh toán VNPAY',
      zalopay: 'Ví điện tử ZaloPay',
      card: 'Thẻ ngân hàng / quốc tế'
    };
    return methods[method] || 'Thanh toán trực tuyến';
  };

  const getPaymentMethodIcon = (method) => {
    const icons = {
      cod: '💵',
      bank: '🏦',
      momo: '📱',
      vnpay: '💳',
      zalopay: '💳',
      card: '💳'
    };
    return icons[method] || '💰';
  };

  const subtotal = orderData.subtotal || orderData.total || 0;
  const discount = orderData.discount || 0;
  const total = orderData.total || subtotal - discount || 0;

  const customerName =
    orderData.customer?.fullName ||
    orderData.customer?.name ||
    orderData.customer?.username ||
    'Học viên';

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 text-sm px-4 py-2 bg-white/70 backdrop-blur-xl rounded-full border border-gray-200/70 shadow-sm">
              <Link
                to="/home"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Home
              </Link>
              <svg
                className="w-4 h-4 text-gray-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
              <span className="text-gray-900 font-semibold">
                Hoàn tất thanh toán
              </span>
            </div>
          </div>

          {/* Hero Success */}
          <div
            className={`relative mb-10 lg:mb-12 bg-white/80 backdrop-blur-2xl rounded-3xl border border-gray-200/60 shadow-xl overflow-hidden transition-all duration-500 ${
              showAnimation
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-4'
            }`}
          >
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -top-24 -left-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            </div>

            <div className="relative px-6 sm:px-8 lg:px-10 py-8 lg:py-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-600 flex items-center justify-center shadow-xl">
                  <svg
                    viewBox="0 0 52 52"
                    className="w-10 h-10 text-white"
                  >
                    <circle
                      cx="26"
                      cy="26"
                      r="25"
                      fill="none"
                      className="stroke-current opacity-30"
                      strokeWidth="2"
                    />
                    <path
                      fill="none"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="stroke-current"
                      d="M14.1 27.2l7.1 7.2 16.7-16.8"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-emerald-600 mb-1">
                    Thanh toán thành công
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
                    Cảm ơn {customerName} đã đăng ký khóa học
                  </h1>
                  <p className="text-gray-600 max-w-xl">
                    Tài khoản của bạn đã được kích hoạt quyền truy cập khóa học . 
                    Bạn có thể bắt đầu học ngay trong mục{' '}
                    <span className="font-semibold text-blue-600">
                      My Courses / Khóa học của tôi
                    </span>.
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 font-medium">
                      <span>Mã đơn hàng:</span>
                      <span className="font-bold">{orderNumber}</span>
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" />
                      <span>{orderDate}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:text-right space-y-3">
                <div className="text-sm text-gray-500">Tổng thanh toán</div>
                <div className="text-3xl font-black text-gray-900">
                  {total.toLocaleString('vi-VN')}₫
                </div>
                <div className="flex lg:justify-end gap-3 flex-wrap">
                  <button
                    onClick={() => navigate('/courses')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl border-2 border-gray-200 text-gray-700 font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
                  >
                    ← Xem thêm khóa học
                  </button>
                  <button
                    onClick={() => navigate('/account/courses')}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
                  >
                    Vào học ngay
                    <svg
                      className="w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Nội dung chính */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Cột trái: Thông tin đơn & khóa học */}
            <div className="lg:col-span-2 space-y-6">
              {/* Thông tin người mua */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/60 shadow-lg overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </svg>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900">
                      Thông tin học viên
                    </h2>
                  </div>
                </div>
                <div className="px-6 py-5 space-y-3">
                  <div className="flex justify-between gap-4 text-sm">
                    <span className="text-gray-500">Họ tên</span>
                    <span className="font-semibold text-gray-900">
                      {customerName}
                    </span>
                  </div>
                  {orderData.customer?.email && (
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-gray-500">Email</span>
                      <span className="font-medium text-gray-900">
                        {orderData.customer.email}
                      </span>
                    </div>
                  )}
                  {orderData.customer?.phone && (
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="text-gray-500">Số điện thoại</span>
                      <span className="font-medium text-gray-900">
                        {orderData.customer.phone}
                      </span>
                    </div>
                  )}
                  <p className="mt-3 text-xs text-gray-500">
                    Thông tin đăng nhập và hướng dẫn học chi tiết đã được gửi
                    về email của bạn . vui lòng kiểm tra cả hộp thư{' '}
                    <span className="font-semibold">Spam / Quảng cáo</span> nếu
                    không thấy trong Inbox.
                  </p>
                </div>
              </div>


              {/* Phương thức thanh toán */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/60 shadow-lg overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <span className="text-lg">
                        {getPaymentMethodIcon(
                          orderData.customer?.paymentMethod
                        )}
                      </span>
                    </div>
                    <h2 className="text-base sm:text-lg font-bold text-gray-900">
                      Phương thức thanh toán
                    </h2>
                  </div>
                </div>
                <div className="px-6 py-5 space-y-2 text-sm">
                  <p className="font-semibold text-gray-900">
                    {getPaymentMethodName(orderData.customer?.paymentMethod)}
                  </p>
                  {orderData.customer?.paymentMethod === 'cod' ? (
                    <p className="text-gray-600">
                      Đơn là hàng online . bạn sẽ thanh toán trực tiếp theo hướng dẫn từ đội ngũ
                      hỗ trợ.
                    </p>
                  ) : paymentConfirmed ? (
                    <p className="text-emerald-600 font-medium inline-flex items-center gap-2">
                      <span className="text-lg">✓</span>
                      Thanh toán đã được xác nhận . khóa học đã mở cho tài khoản
                      của bạn.
                    </p>
                  ) : (
                    <p className="text-amber-600 font-medium inline-flex items-center gap-2">
                      <span className="text-lg">⏳</span>
                      Đang chờ xác nhận thanh toán . nếu đã trừ tiền nhưng chưa
                      vào học được . vui lòng liên hệ hỗ trợ.
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Cột phải: Tóm tắt + bước tiếp theo + hỗ trợ */}
            <div className="space-y-6">
              {/* Tóm tắt đơn hàng */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/60 shadow-lg p-6 sticky top-28">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-4">
                  Tóm tắt thanh toán
                </h2>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Tạm tính</span>
                    <span className="font-semibold text-gray-900">
                      {subtotal.toLocaleString('vi-VN')}₫
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">
                        Giảm giá{' '}
                        {orderData.promoCode && `(${orderData.promoCode})`}
                      </span>
                      <span className="font-semibold text-emerald-600">
                        -{discount.toLocaleString('vi-VN')}₫
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Phí giao hàng</span>
                    <span className="font-semibold text-emerald-600">
                      Miễn phí (khóa học online)
                    </span>
                  </div>
                  <div className="border-t border-dashed border-gray-200 pt-3 mt-2 flex justify-between items-baseline">
                    <span className="text-gray-700 font-semibold">
                      Tổng cộng
                    </span>
                    <div className="text-right">
                      <div className="text-2xl font-black text-gray-900">
                        {total.toLocaleString('vi-VN')}₫
                      </div>
                      <div className="text-[11px] text-gray-500">
                        Đã bao gồm tất cả phí . không phát sinh thêm
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bước tiếp theo */}
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/60 shadow-lg p-5">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  Sau khi thanh toán
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-blue-50 flex items-center justify-center text-xs font-bold text-blue-700">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Kiểm tra email xác nhận
                      </p>
                      <p className="text-gray-600">
                        Hệ thống gửi thông tin đơn hàng và hướng dẫn truy cập
                        khóa học về email bạn đã đăng ký.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-purple-50 flex items-center justify-center text-xs font-bold text-purple-700">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Vào mục “Khóa học của tôi”
                      </p>
                      <p className="text-gray-600">
                        Đăng nhập tài khoản . vào trang{' '}
                        <span className="font-semibold">My Courses</span> để bắt
                        đầu học.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-full bg-emerald-50 flex items-center justify-center text-xs font-bold text-emerald-700">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        Tham gia cộng đồng học viên
                      </p>
                      <p className="text-gray-600">
                        Nhận lịch học . tài liệu bổ sung và các buổi live qua
                        nhóm cộng đồng (nếu có).
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hỗ trợ */}
              <div className="bg-gray-900 text-white rounded-3xl p-5 space-y-4 shadow-lg">
                <h3 className="text-sm font-semibold">
                  Cần hỗ trợ về thanh toán / khóa học?
                </h3>
                <p className="text-xs text-gray-300">
                  Đội ngũ hỗ trợ luôn sẵn sàng giải đáp nếu bạn gặp vấn đề khi
                  đăng nhập hoặc không thấy khóa học sau khi thanh toán.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-white/10 flex items-center justify-center">
                      <span>📞</span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-xs">Hotline</p>
                      <a
                        href="tel:0974945488"
                        className="font-semibold hover:underline"
                      >
                        0974 945 488
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-2xl bg-white/10 flex items-center justify-center">
                      <span>✉️</span>
                    </div>
                    <div>
                      <p className="text-gray-300 text-xs">Email hỗ trợ</p>
                      <a
                        href="mailto:support@elearning.vn"
                        className="font-semibold hover:underline break-all"
                      >
                        support@elearning.vn
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pt-1 border-t border-white/10 mt-2 text-[11px] text-gray-400">
                  Thời gian hỗ trợ: 8h00 – 22h00 (kể cả cuối tuần)
                </div>
              </div>
            </div>
          </div>

          {/* Badge cam kết */}
          <div className="flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-gray-600">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-gray-200/70">
              <span className="text-emerald-500 text-lg">✓</span>
              <span>Truy cập trọn đời các bài học</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-gray-200/70">
              <span className="text-emerald-500 text-lg">✓</span>
              <span>Cập nhật nội dung miễn phí</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-gray-200/70">
              <span className="text-emerald-500 text-lg">✓</span>
              <span>Hỗ trợ kỹ thuật trong suốt quá trình học</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
