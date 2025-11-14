import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Layout } from '../components';
import { useAuth, useCart, useOrders, useWishlist, useUserData } from '../contexts';

export default function AccountPage() {
  const navigate = useNavigate();
  const { section } = useParams();
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { addToCart } = useCart();
  const { orders, getOrder, getOrdersByStatus, totalOrders, cancelOrder } = useOrders();
  const { wishlist, removeFromWishlist: removeFromWishlistContext, totalWishlistItems } = useWishlist();
  const {
    profile,
    updateProfile,
    changePassword
  } = useUserData();

  const [activeTab, setActiveTab] = useState(section || 'overview');
  const [loading, setLoading] = useState(false);
  const [orderFilter, setOrderFilter] = useState('all');

  const [showOrderDetailModal, setShowOrderDetailModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewOrder, setReviewOrder] = useState(null);

  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    birthday: '',
    gender: ''
  });

  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ''
  });

  // Các handler cho địa chỉ . hiện chưa dùng trong UI nhưng mình giữ nguyên logic
  const [addressForm, setAddressForm] = useState({
    recipientName: '',
    phone: '',
    address: '',
    isDefault: false
  });
  const [showAddressModal, setShowAddressModal] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  // Bạn cần cung cấp 4 hàm này từ context useUserData hoặc service nếu muốn dùng phần địa chỉ
  const addAddress = async () => {};
  const updateAddress = async () => {};
  const deleteAddress = async () => {};
  const setDefaultAddress = async () => {};

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/login');
    }
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (section) {
      setActiveTab(section);
    }
  }, [section]);

  useEffect(() => {
    setProfileData(profile);
  }, [profile]);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData({ ...profileData, [name]: value });
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await updateProfile(profileData);
      alert('Cập nhật thông tin thành công!');
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordForm({ ...passwordForm, [name]: value });
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('Mật khẩu mới không khớp!');
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      alert('Mật khẩu mới phải có ít nhất 6 ký tự!');
      return;
    }

    setLoading(true);
    try {
      await changePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword
      });
      alert('Cập nhật mật khẩu thành công!');
      setPasswordForm({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAddressFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddressForm({
      ...addressForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const openAddressModal = (address = null) => {
    if (address) {
      setEditingAddress(address);
      setAddressForm({
        recipientName: address.recipientName,
        phone: address.phone,
        address: address.address,
        isDefault: address.isDefault
      });
    } else {
      setEditingAddress(null);
      setAddressForm({
        recipientName: '',
        phone: '',
        address: '',
        isDefault: false
      });
    }
    setShowAddressModal(true);
  };

  const closeAddressModal = () => {
    setShowAddressModal(false);
    setEditingAddress(null);
    setAddressForm({
      recipientName: '',
      phone: '',
      address: '',
      isDefault: false
    });
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, addressForm);
      } else {
        await addAddress(addressForm);
      }
      closeAddressModal();
      alert(editingAddress ? 'Cập nhật địa chỉ thành công!' : 'Thêm địa chỉ thành công!');
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAddress = async (id) => {
    if (!confirm('Bạn có chắc chắn muốn xóa địa chỉ này?')) {
      return;
    }

    setLoading(true);
    try {
      await deleteAddress(id);
      alert('Xóa địa chỉ thành công!');
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSetDefaultAddress = async (id) => {
    setLoading(true);
    try {
      await setDefaultAddress(id);
      alert('Đã đặt làm địa chỉ mặc định!');
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromWishlist = async (id) => {
    setLoading(true);
    try {
      await removeFromWishlistContext(id);
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleViewOrderDetail = async (order) => {
    try {
      const orderDetail = await getOrder(order.id);
      setSelectedOrder(orderDetail);
      setShowOrderDetailModal(true);
    } catch (error) {
      alert('Không thể tải chi tiết đơn hàng: ' + error.message);
    }
  };

  const handleViewCourse = (order) => {
    const courseId = order.products?.[0]?.id || order.items?.[0]?.id;
    if (courseId) {
      navigate(`/course/${courseId}/learn`);
    } else {
      navigate('/my-learning');
    }
  };

  const handleOpenReview = (order) => {
    setReviewOrder(order);
    setReviewForm({ rating: 5, comment: '' });
    setShowReviewModal(true);
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      alert(`Cảm ơn bạn đã đánh giá ${reviewForm.rating} sao cho đơn hàng #${reviewOrder.id}!`);
      setShowReviewModal(false);
      setReviewOrder(null);
      setReviewForm({ rating: 5, comment: '' });
    } catch (error) {
      alert('Có lỗi xảy ra: ' + error.message);
    }
  };

  const handleCancelOrder = async (order) => {
    const confirmCancel = window.confirm(
      `Bạn có chắc chắn muốn hủy đơn hàng #${order.id}?\n\nLưu ý . Hành động này không thể hoàn tác.`
    );

    if (!confirmCancel) {
      return;
    }

    setLoading(true);
    try {
      await cancelOrder(order.id);
      alert('Hủy đơn hàng thành công!');
    } catch (error) {
      alert('Có lỗi xảy ra khi hủy đơn hàng: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const canCancelOrder = (order) => {
    const status = order.status.toLowerCase();
    return status === 'đang xử lý' || status === 'processing' || status === 'chờ xử lý';
  };

  const handleNavigateToProduct = (productId) => {
    navigate(`/course/${productId}`);
  };

  const handleLogout = () => {
    logout();
    navigate('/home');
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'Đã giao':
      case 'DELIVERED':
      case 'completed':
        return 'delivered';
      case 'Đang giao':
      case 'SHIPPING':
        return 'shipping';
      case 'Đang xử lý':
      case 'PROCESSING':
      case 'Chờ xử lý':
        return 'processing';
      case 'Đã hủy':
      case 'CANCELLED':
        return 'cancelled';
      default:
        return 'default';
    }
  };

  const getFilteredOrders = () => {
    return getOrdersByStatus(orderFilter);
  };

  if (isLoading || loading) {
    return (
      <Layout>
        <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
          <div className="flex flex-col items-center gap-3">
            <div className="h-10 w-10 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
            <p className="text-sm text-gray-600">Đang tải dữ liệu tài khoản...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  // UI từng tab

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-6 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
              Tài khoản của bạn
            </p>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900">
              Xin chào, {user?.username}
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Theo dõi khóa học, đơn hàng và cập nhật thông tin cá nhân tại đây.
            </p>
          </div>
          <button
            onClick={() => navigate('/courses')}
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
          >
            Khám phá khóa học →
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={() => setActiveTab('orders')}
          className="group bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md px-5 py-4 text-left hover:-translate-y-1 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Khóa học đã mua</p>
              <p className="text-2xl font-black text-gray-900">{totalOrders}</p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-blue-50 flex items-center justify-center">
              <span className="text-lg">🎓</span>
            </div>
          </div>
          <p className="mt-2 text-xs text-blue-600 font-medium group-hover:underline">
            Xem chi tiết →
          </p>
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className="group bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md px-5 py-4 text-left hover:-translate-y-1 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Khóa học yêu thích</p>
              <p className="text-2xl font-black text-gray-900">{totalWishlistItems}</p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-pink-50 flex items-center justify-center">
              <span className="text-lg">❤️</span>
            </div>
          </div>
          <p className="mt-2 text-xs text-pink-600 font-medium group-hover:underline">
            Xem danh sách →
          </p>
        </button>

        <button
          onClick={() => navigate('/my-learning')}
          className="group bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md px-5 py-4 text-left hover:-translate-y-1 hover:shadow-xl transition-all"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-500 mb-1">Khóa học đã hoàn thành</p>
              <p className="text-2xl font-black text-gray-900">
                {orders.filter(
                  (o) =>
                    o.status === 'Đã giao' ||
                    o.status === 'DELIVERED' ||
                    o.status === 'completed'
                ).length}
              </p>
            </div>
            <div className="h-10 w-10 rounded-2xl bg-emerald-50 flex items-center justify-center">
              <span className="text-lg">✅</span>
            </div>
          </div>
          <p className="mt-2 text-xs text-emerald-600 font-medium group-hover:underline">
            Vào trang học →
          </p>
        </button>
      </div>

      {/* Recent orders / courses */}
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-sm sm:text-base font-bold text-gray-900">
            Khóa học gần đây
          </h3>
          <button
            className="text-xs sm:text-sm font-medium text-blue-600 hover:text-blue-700 hover:underline"
            onClick={() => setActiveTab('orders')}
          >
            Xem tất cả →
          </button>
        </div>

        {orders.length > 0 ? (
          <div className="space-y-3">
            {orders.slice(0, 2).map((order) => (
              <button
                key={order.id}
                onClick={() => handleViewOrderDetail(order)}
                className="w-full flex items-center gap-3 rounded-2xl border border-gray-200/70 bg-gray-50/70 px-3 py-3 hover:bg-gray-50 hover:border-blue-200 transition-all text-left"
              >
                <div className="h-14 w-14 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                  <img
                    src={
                      order.image ||
                      'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300'
                    }
                    alt="Sản phẩm"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-gray-900">
                      #{order.id}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        getStatusClass(order.status) === 'delivered'
                          ? 'bg-emerald-50 text-emerald-700'
                          : getStatusClass(order.status) === 'shipping'
                          ? 'bg-blue-50 text-blue-700'
                          : getStatusClass(order.status) === 'processing'
                          ? 'bg-amber-50 text-amber-700'
                          : getStatusClass(order.status) === 'cancelled'
                          ? 'bg-red-50 text-red-600'
                          : 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {order.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-gray-500">
                    <span>
                      {new Date(order.date || order.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                    <span>•</span>
                    <span>{order.items || order.totalItems} khóa học</span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-gray-900">
                    {(order.total || order.totalAmount).toLocaleString()}₫
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-5 text-center text-sm text-gray-600">
            <p>Bạn chưa mua khóa học nào.</p>
            <button
              className="mt-3 inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              onClick={() => navigate('/courses')}
            >
              Khám phá khóa học →
            </button>
          </div>
        )}
      </div>
    </div>
  );

  const renderOrders = () => {
    const filteredOrders = getFilteredOrders();

    const tabButtonClass = (value) =>
      `px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium border ${
        orderFilter === value
          ? 'bg-gray-900 text-white border-gray-900'
          : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
      } transition-all`;

    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-gray-900">Khóa học đã mua</h2>
            <p className="text-xs sm:text-sm text-gray-600 mt-1">
              Xem lịch sử đơn hàng . truy cập nhanh vào khóa học của bạn.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-sm px-3 py-2.5">
          <button className={tabButtonClass('all')} onClick={() => setOrderFilter('all')}>
            Tất cả
          </button>
          <button
            className={tabButtonClass('processing')}
            onClick={() => setOrderFilter('processing')}
          >
            Chờ xử lý
          </button>
          <button
            className={tabButtonClass('delivered')}
            onClick={() => setOrderFilter('delivered')}
          >
            Đã kích hoạt
          </button>
          <button
            className={tabButtonClass('cancelled')}
            onClick={() => setOrderFilter('cancelled')}
          >
            Đã hủy
          </button>
        </div>

        {filteredOrders.length > 0 ? (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md p-4 sm:p-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center rounded-xl bg-gray-900 text-white text-xs font-semibold px-3 py-1">
                      Đơn hàng #{order.id}
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(order.date || order.createdAt).toLocaleDateString('vi-VN')}
                    </span>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                      getStatusClass(order.status) === 'delivered'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : getStatusClass(order.status) === 'shipping'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : getStatusClass(order.status) === 'processing'
                        ? 'bg-amber-50 text-amber-700 border border-amber-100'
                        : getStatusClass(order.status) === 'cancelled'
                        ? 'bg-red-50 text-red-600 border border-red-100'
                        : 'bg-gray-50 text-gray-700 border border-gray-100'
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex flex-1 gap-3">
                    <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0">
                      <img
                        src={
                          order.image ||
                          'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&w=300'
                        }
                        alt="Sản phẩm"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700">
                        <span className="font-semibold">
                          {order.items || order.totalItems} khóa học
                        </span>
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Tổng cộng{' '}
                        <span className="font-semibold text-gray-900">
                          {(order.total || order.totalAmount).toLocaleString()}₫
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col gap-2 sm:items-end">
                    <button
                      className="px-3 py-1.5 rounded-xl border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50"
                      onClick={() => handleViewOrderDetail(order)}
                    >
                      Xem chi tiết
                    </button>

                    {(order.status === 'Đã giao' ||
                      order.status === 'DELIVERED' ||
                      order.status === 'completed') && (
                      <>
                        <button
                          className="px-3 py-1.5 rounded-xl bg-gray-900 text-xs font-semibold text-white hover:bg-black"
                          onClick={() => handleViewCourse(order)}
                        >
                          Học ngay
                        </button>
                        <button
                          className="px-3 py-1.5 rounded-xl border border-blue-200 text-xs font-medium text-blue-700 hover:bg-blue-50"
                          onClick={() => handleOpenReview(order)}
                        >
                          Đánh giá
                        </button>
                      </>
                    )}

                    {canCancelOrder(order) && (
                      <button
                        className="px-3 py-1.5 rounded-xl border border-red-200 text-xs font-medium text-red-600 hover:bg-red-50"
                        onClick={() => handleCancelOrder(order)}
                      >
                        Hủy đơn hàng
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-dashed border-gray-200 p-6 text-center text-sm text-gray-600">
            <p>Bạn chưa mua khóa học nào.</p>
            <button
              className="mt-3 inline-flex items-center justify-center rounded-2xl border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
              onClick={() => navigate('/courses')}
            >
              Khám phá khóa học →
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderWishlist = () => (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Khóa học yêu thích</h2>
        <p className="text-xs sm:text-sm text-gray-600 mt-1">
          Những khóa học bạn đã “thả tim” . lưu lại để xem sau.
        </p>
      </div>

      {wishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {wishlist.map((item) => (
            <div
              key={item.id}
              className="relative bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md overflow-hidden flex"
            >
              <button
                className="absolute right-2 top-2 h-7 w-7 rounded-full bg-white/80 text-gray-500 text-sm flex items-center justify-center shadow hover:bg-red-50 hover:text-red-500"
                aria-label="Xóa khỏi yêu thích"
                onClick={() => handleRemoveFromWishlist(item.id)}
              >
                ×
              </button>
              <div
                className="w-28 sm:w-32 h-full cursor-pointer"
                onClick={() => handleNavigateToProduct(item.productId || item.id)}
              >
                <img
                  src={item.image || item.product?.image}
                  alt={item.name || item.product?.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 p-4 flex flex-col justify-between">
                <div>
                  <h4
                    className="text-sm font-semibold text-gray-900 line-clamp-2 cursor-pointer hover:text-blue-600"
                    onClick={() => handleNavigateToProduct(item.productId || item.id)}
                  >
                    {item.name || item.product?.name}
                  </h4>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-900">
                      {(item.price ?? item.product?.price ?? 0).toLocaleString()}₫
                    </span>
                    {item.originalPrice && (
                      <span className="text-xs text-gray-400 line-through">
                        {item.originalPrice.toLocaleString()}₫
                      </span>
                    )}
                  </div>
                </div>
                <button
                  className="mt-3 inline-flex items-center justify-center rounded-2xl bg-gray-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-black"
                  onClick={() => handleNavigateToProduct(item.productId || item.id)}
                >
                  Xem khóa học
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-dashed border-gray-200 p-6 text-center text-sm text-gray-600">
          <p>Bạn chưa có khóa học yêu thích nào.</p>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="space-y-6">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md p-6 sm:p-7">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">
          Thông tin tài khoản
        </h2>
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Họ và tên <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="fullName"
              value={profileData.fullName}
              onChange={handleProfileChange}
              placeholder="Nhập họ và tên"
              required
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={handleProfileChange}
                placeholder="example@email.com"
                required
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Số điện thoại
              </label>
              <input
                type="tel"
                name="phone"
                value={profileData.phone}
                onChange={handleProfileChange}
                placeholder="0123456789"
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Ngày sinh
              </label>
              <input
                type="date"
                name="birthday"
                value={profileData.birthday}
                onChange={handleProfileChange}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Giới tính
              </label>
              <select
                name="gender"
                value={profileData.gender}
                onChange={handleProfileChange}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="">Chọn giới tính</option>
                <option value="male">Nam</option>
                <option value="female">Nữ</option>
                <option value="other">Khác</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center rounded-2xl bg-gray-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-black disabled:opacity-60"
              disabled={loading}
            >
              {loading ? 'Đang cập nhật...' : 'Cập nhật thông tin'}
            </button>
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
              onClick={() => setProfileData(profile)}
            >
              Hủy
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-md p-6 sm:p-7">
        <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">
          Thay đổi mật khẩu
        </h3>
        <form className="space-y-4" onSubmit={handleChangePassword}>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Mật khẩu hiện tại <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="currentPassword"
              value={passwordForm.currentPassword}
              onChange={handlePasswordChange}
              placeholder="Nhập mật khẩu hiện tại"
              required
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Mật khẩu mới <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="newPassword"
              value={passwordForm.newPassword}
              onChange={handlePasswordChange}
              placeholder="Nhập mật khẩu mới"
              required
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Xác nhận mật khẩu <span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordChange}
              placeholder="Nhập lại mật khẩu mới"
              required
              className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white hover:shadow-md disabled:opacity-60"
            disabled={loading}
          >
            {loading ? 'Đang cập nhật...' : 'Cập nhật mật khẩu'}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-12">
        {/* Breadcrumb */}
        <div className="border-b border-transparent pt-6">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm px-4 py-2 bg-white/80 backdrop-blur-xl rounded-full border border-gray-200/70 shadow-sm">
              <button
                onClick={() => navigate('/home')}
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Trang chủ
              </button>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-semibold">Tài khoản</span>
            </div>
          </div>
        </div>

        {/* Main layout */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="grid lg:grid-cols-[260px,1fr] gap-5 lg:gap-8">
            {/* Sidebar */}
            <aside className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-5 flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center text-xl font-bold">
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs text-gray-500">Tài khoản</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {user?.username}
                  </p>
                  <p className="text-[11px] text-gray-500 truncate">
                    {user?.email}
                  </p>
                </div>
              </div>

              <nav className="flex-1 space-y-1 text-sm">
                <button
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl font-medium transition-all ${
                    activeTab === 'overview'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('overview')}
                >
                  <span className="text-base">🏠</span>
                  <span>Tổng quan</span>
                </button>
                <button
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl font-medium transition-all ${
                    activeTab === 'orders'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('orders')}
                >
                  <span className="text-base">📦</span>
                  <span>Khóa học đã mua</span>
                </button>
                <button
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl font-medium transition-all ${
                    activeTab === 'wishlist'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('wishlist')}
                >
                  <span className="text-base">❤️</span>
                  <span>Khóa học yêu thích</span>
                </button>
                <button
                  className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl font-medium transition-all ${
                    activeTab === 'profile'
                      ? 'bg-gray-900 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                  onClick={() => setActiveTab('profile')}
                >
                  <span className="text-base">👤</span>
                  <span>Thông tin tài khoản</span>
                </button>
                <button
                  className="w-full flex items-center gap-2 px-3 py-2.5 rounded-2xl font-medium text-gray-700 hover:bg-gray-100"
                  onClick={() => navigate('/my-learning')}
                >
                  <span className="text-base">📚</span>
                  <span>Khóa học của tôi</span>
                </button>
              </nav>

              <button
                className="mt-2 w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-2xl text-xs font-semibold border border-red-200 text-red-600 hover:bg-red-50 transition-all"
                onClick={handleLogout}
              >
                <span>Đăng xuất</span>
              </button>
            </aside>

            {/* Content */}
            <main className="space-y-4 lg:space-y-5">
              {activeTab === 'overview' && renderOverview()}
              {activeTab === 'orders' && renderOrders()}
              {activeTab === 'wishlist' && renderWishlist()}
              {activeTab === 'profile' && renderProfile()}
            </main>
          </div>
        </div>

        {/* Modal chi tiết đơn hàng */}
        {showOrderDetailModal && selectedOrder && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={() => setShowOrderDetailModal(false)}
          >
            <div
              className="w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-200/70 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  Chi tiết đơn hàng #{selectedOrder.id}
                </h3>
                <button
                  className="h-8 w-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm hover:bg-gray-200"
                  onClick={() => setShowOrderDetailModal(false)}
                >
                  ×
                </button>
              </div>
              <div className="px-5 py-4 space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold ${
                      getStatusClass(selectedOrder.status) === 'delivered'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                        : getStatusClass(selectedOrder.status) === 'shipping'
                        ? 'bg-blue-50 text-blue-700 border border-blue-100'
                        : getStatusClass(selectedOrder.status) === 'processing'
                        ? 'bg-amber-50 text-amber-700 border border-amber-100'
                        : getStatusClass(selectedOrder.status) === 'cancelled'
                        ? 'bg-red-50 text-red-600 border border-red-100'
                        : 'bg-gray-50 text-gray-700 border border-gray-100'
                    }`}
                  >
                    {selectedOrder.status}
                  </span>
                  <span className="text-xs text-gray-500">
                    Ngày đặt .{' '}
                    {new Date(
                      selectedOrder.date || selectedOrder.createdAt
                    ).toLocaleDateString('vi-VN')}
                  </span>
                </div>


                <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                  <span className="text-sm text-gray-600">Tổng cộng</span>
                  <span className="text-base font-black text-gray-900">
                    {(selectedOrder.total || selectedOrder.totalAmount).toLocaleString()}₫
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal đánh giá */}
        {showReviewModal && reviewOrder && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={() => setShowReviewModal(false)}
          >
            <div
              className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-200/70 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h3 className="text-sm sm:text-base font-bold text-gray-900">
                  Đánh giá đơn hàng #{reviewOrder.id}
                </h3>
                <button
                  className="h-8 w-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-sm hover:bg-gray-200"
                  onClick={() => setShowReviewModal(false)}
                >
                  ×
                </button>
              </div>
              <form onSubmit={handleSubmitReview} className="px-5 py-4 space-y-4 text-sm">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Đánh giá của bạn
                  </label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`h-8 w-8 flex items-center justify-center text-lg ${
                          star <= reviewForm.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                        onClick={() => setReviewForm({ ...reviewForm, rating: star })}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Nhận xét
                  </label>
                  <textarea
                    value={reviewForm.comment}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, comment: e.target.value })
                    }
                    placeholder="Chia sẻ trải nghiệm của bạn về khóa học..."
                    rows={4}
                    required
                    className="w-full rounded-2xl border border-gray-200 bg-gray-50 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-400"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="button"
                    className="px-4 py-2 rounded-2xl border border-gray-200 text-xs font-medium text-gray-700 hover:bg-gray-50"
                    onClick={() => setShowReviewModal(false)}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-2xl bg-gray-900 text-xs font-semibold text-white hover:bg-black"
                  >
                    Gửi đánh giá
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
