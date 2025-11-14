import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Layout } from '../components';
import { useCart, useAuth, useOptionalDataSync } from '../contexts';
import { adminOrderService } from '../services/adminService';
import { momoPaymentService } from '../services';
import { generateMoMoQR, generateVNPayQR, generateBankTransferQR, generateZaloPayQR, generateShopeePayQR, generateViettelPayQR } from '../utils/qrCodeGenerator';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const dataSync = useOptionalDataSync();

  const [paymentMethod, setPaymentMethod] = useState('bank');
  const [promoCode, setPromoCode] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [momoTransactionId, setMomoTransactionId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showQRCode, setShowQRCode] = useState(false);
  const [qrData, setQrData] = useState(null);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [paymentProgress, setPaymentProgress] = useState(null);
  const paymentTimerRef = useRef(null);

  useEffect(() => {
    const savedCheckoutData = localStorage.getItem('checkout_data');
    if (savedCheckoutData) {
      try {
        const data = JSON.parse(savedCheckoutData);
        if (data.coupon) {
          setAppliedPromo(data.coupon);
          setPromoCode(data.coupon.code || '');
        }
      } catch (error) {
        console.error('Error loading checkout data:', error);
      }
    }
  }, []);


  const PAYMENT_METHODS = [
    {
      id: 'bank',
      name: 'Chuyển khoản ngân hàng',
      icon: '🏦',
      desc: 'Quét mã QR để chuyển khoản',
      requireQR: true
    },
    {
      id: 'momo',
      name: 'Ví MoMo',
      icon: '📱',
      desc: 'Quét mã QR từ ví điện tử MoMo',
      requireQR: true
    },
    {
      id: 'vnpay',
      name: 'VNPAY',
      icon: '💳',
      desc: 'Quét mã QR thanh toán qua VNPAY',
      requireQR: true
    },
    {
      id: 'zalopay',
      name: 'ZaloPay',
      icon: '💬',
      desc: 'Quét mã QR thanh toán qua ZaloPay',
      requireQR: true
    },
    {
      id: 'shopeepay',
      name: 'ShopeePay',
      icon: '🛒',
      desc: 'Quét mã QR thanh toán qua ShopeePay',
      requireQR: true
    },
    {
      id: 'viettelpay',
      name: 'ViettelPay',
      icon: '📞',
      desc: 'Quét mã QR thanh toán qua ViettelPay',
      requireQR: true
    }
  ];

  const VALID_PROMOS = {
    ELEARNING2024: {
      discount: 100000,
      type: 'fixed',
      description: 'Giảm 100.000₫',
      minOrder: 500000
    },
    SALE10: {
      discount: 10,
      type: 'percent',
      description: 'Giảm 10%',
      minOrder: 0
    },
    NEWUSER: {
      discount: 50000,
      type: 'fixed',
      description: 'Giảm 50.000₫ cho khách hàng mới',
      minOrder: 300000
    },
    FREESHIP: {
      discount: 0,
      type: 'freeship',
      description: 'Miễn phí vận chuyển',
      minOrder: 0
    }
  };

  const calculateDiscount = () => {
    if (!appliedPromo) return 0;
    if (appliedPromo.type === 'fixed') {
      return Math.min(appliedPromo.discount, totalPrice);
    }
    if (appliedPromo.type === 'percent') {
      return Math.floor((totalPrice * appliedPromo.discount) / 100);
    }
    return 0;
  };

  const discount = calculateDiscount();
  const finalTotal = Math.max(0, totalPrice - discount);

  const handleApplyPromo = () => {
    const code = promoCode.trim().toUpperCase();
    if (!code) {
      alert('Vui lòng nhập mã giảm giá');
      return;
    }

    const promo = VALID_PROMOS[code];
    if (!promo) {
      alert('Mã giảm giá không hợp lệ');
      return;
    }

    if (totalPrice < promo.minOrder) {
      alert(
        `Đơn hàng tối thiểu ${promo.minOrder.toLocaleString()}₫ để áp dụng mã này`
      );
      return;
    }

    setAppliedPromo({ code, ...promo });
    alert('Áp dụng mã giảm giá thành công!');
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
    setPromoCode('');
  };



  // Helper to get user-specific storage key
  const getUserStorageKey = (baseKey, userEmail) => {
    if (!userEmail) {
      return baseKey;
    }
    const emailKey = userEmail.toLowerCase().replace(/[^a-z0-9]/g, '_');
    return `${baseKey}_${emailKey}`;
  };

  const saveOrderToLocalStorage = orderData => {
    try {
      const userEmail = user?.email || null;
      const baseKey = 'elearning_user_orders';
      const userOrdersKey = getUserStorageKey(baseKey, userEmail);
      const userOrders = JSON.parse(
        localStorage.getItem(userOrdersKey) || '[]'
      );

      const selectedMethod = PAYMENT_METHODS.find(m => m.id === paymentMethod);
      const isQRPayment = selectedMethod?.requireQR;

      const orderRecord = {
        id: orderData.orderNumber || orderData.id,
        orderNumber: orderData.orderNumber,
        date: orderData.date || new Date().toISOString(),
        createdAt: orderData.orderDate || new Date().toISOString(),
        status: 'Đang xử lý',
        paymentStatus:
          paymentMethod === 'cod'
            ? 'Chưa thanh toán'
            : isQRPayment && paymentConfirmed
            ? 'Đã thanh toán'
            : 'Chờ xác nhận',
        paymentMethod,
        paymentConfirmed,
        total: orderData.total,
        totalAmount: orderData.total,
        items: orderData.products?.length || orderData.items?.length,
        totalItems: orderData.products?.length || orderData.items?.length,
        image:
          orderData.items?.[0]?.image ||
          orderData.products?.[0]?.image ||
          'https://via.placeholder.com/400',
        customer: orderData.customer,
        userEmail: userEmail, // Lưu email để admin có thể cập nhật đúng key
        products:
          orderData.products ||
          orderData.items?.map(item => ({
            id: item.id,
            name: item.name,
            image: item.image,
            price: item.price,
            quantity: item.quantity
          })),
        subtotal: orderData.subtotal,
        discount: orderData.discount,
        shipping: orderData.shipping,
        promoCode: orderData.promoCode
      };

      userOrders.unshift(orderRecord);
      localStorage.setItem(userOrdersKey, JSON.stringify(userOrders));
      localStorage.setItem('latest_order', JSON.stringify(orderRecord));

      return true;
    } catch (error) {
      console.error('Error saving order to localStorage:', error);
      return false;
    }
  };

  const generateQRCodeForPayment = () => {
    const orderNumber = `EL${Date.now().toString().slice(-8)}`;
    const orderData = {
      total: finalTotal,
      orderNumber
    };

    let qrInfo;
    let transactionId = null;

    switch (paymentMethod) {
      case 'momo': {
        const momoRequest = momoPaymentService.createPaymentRequest(orderData);
        if (momoRequest.success) {
          transactionId = momoRequest.data.transactionId;
          const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(
            momoRequest.data.qrCodeData.qrContent
          )}`;
          qrInfo = {
            ...momoRequest.data.qrCodeData,
            qrCodeUrl,
            transactionId
          };
          setMomoTransactionId(transactionId);
          startMoMoSimulation(transactionId);
        }
        break;
      }
      case 'vnpay':
        qrInfo = generateVNPayQR(orderData);
        break;
      case 'bank':
        qrInfo = generateBankTransferQR(orderData);
        break;
      case 'zalopay':
        qrInfo = generateZaloPayQR(orderData);
        break;
      case 'shopeepay':
        qrInfo = generateShopeePayQR(orderData);
        break;
      case 'viettelpay':
        qrInfo = generateViettelPayQR(orderData);
        break;
      default:
        return null;
    }

    setQrData({ ...qrInfo, orderNumber });
    setShowQRCode(true);
  };


  const startMoMoSimulation = async transactionId => {
    const result = await momoPaymentService.autoProcessPayment(
      transactionId,
      progress => {
        setPaymentProgress(progress);
      }
    );

    if (result.success) {
      setTimeout(() => {
        setPaymentConfirmed(true);
        setPaymentProgress({
          status: 'success',
          message: 'Thanh toán thành công!'
        });

        setTimeout(() => {
          setShowQRCode(false);
          processOrder();
        }, 1500);
      }, 500);
    } else {
      setPaymentProgress({
        status: 'failed',
        message: result.error || 'Thanh toán thất bại. Vui lòng thử lại.'
      });
    }
  };

  const handleConfirmPayment = async () => {
    setPaymentConfirmed(true);
    setShowQRCode(false);
    await processOrder();
  };

  const handleCancelQR = () => {
    if (momoTransactionId && paymentMethod === 'momo') {
      momoPaymentService.cancelPayment(momoTransactionId);
    }
    if (paymentTimerRef.current) {
      clearTimeout(paymentTimerRef.current);
    }
    setPaymentProgress(null);
    setShowQRCode(false);
  };

  const processOrder = async () => {
    setIsSubmitting(true);

    try {
      const selectedMethod = PAYMENT_METHODS.find(m => m.id === paymentMethod);
      const isQRPayment = selectedMethod?.requireQR;

      const orderData = {
        customer: {
          email: user?.email || '',
          paymentMethod
        },
        items,
        subtotal: totalPrice,
        discount,
        shipping: 0,
        total: finalTotal,
        promoCode: appliedPromo?.code || '',
        orderDate: new Date().toISOString(),
        paymentStatus:
          paymentMethod === 'cod'
            ? 'pending'
            : isQRPayment && paymentConfirmed
            ? 'paid'
            : 'pending'
      };

      const result = await adminOrderService.createOrder(orderData);

      if (result.success) {
        const newOrder = result.data;

        saveOrderToLocalStorage(newOrder);
        clearCart();
        localStorage.removeItem('checkout_data');

        if (dataSync) {
          dataSync.emitOrdersUpdate({
            action: 'create',
            order: result.data
          });
        }

        navigate('/order-success', {
          state: {
            orderData: result.data,
            orderNumber: result.data.orderNumber,
            total: finalTotal,
            paymentMethod,
            paymentConfirmed
          }
        });
      } else {
        throw new Error(result.error || 'Đặt hàng thất bại');
      }
    } catch (error) {
      console.error('Error placing order:', error);
      alert('Có lỗi xảy ra khi đặt hàng. Vui lòng thử lại!');
      setPaymentConfirmed(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePlaceOrder = async e => {
    e.preventDefault();

    if (items.length === 0) {
      alert('Giỏ hàng trống');
      return;
    }

    const selectedMethod = PAYMENT_METHODS.find(m => m.id === paymentMethod);

    if (selectedMethod?.requireQR && !qrData) {
      generateQRCodeForPayment();
      return;
    }

    if (selectedMethod?.requireQR && !paymentConfirmed) {
      alert(
        'Vui lòng quét mã QR và xác nhận thanh toán trước khi hoàn tất đơn hàng'
      );
      setShowQRCode(true);
      return;
    }

    await processOrder();
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="min-h-[70vh] bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center">
          <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-xl p-10 text-center">
              <div className="mx-auto mb-6 w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">🛒</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Giỏ hàng của bạn đang trống
              </h2>
              <p className="text-gray-600 mb-6">
                Hãy thêm sản phẩm vào giỏ hàng để tiến hành thanh toán.
              </p>
              <button
                onClick={() => navigate('/home')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 transition-all"
              >
                ← Tiếp tục mua sắm
              </button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm px-4 py-2 bg-white/80 backdrop-blur-xl rounded-full border border-gray-200/70 shadow-sm">
              <Link
                to="/home"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Trang chủ
              </Link>
              <span className="text-gray-300">/</span>
              <Link
                to="/cart"
                className="text-gray-600 hover:text-blue-600 font-medium"
              >
                Giỏ hàng
              </Link>
              <span className="text-gray-300">/</span>
              <span className="text-gray-900 font-semibold">Thanh toán</span>
            </div>
          </div>

          {/* Title + steps */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wide">
                Hoàn tất đơn hàng
              </p>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900">
                Thanh toán đơn hàng của bạn
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Chọn phương thức thanh toán để hoàn tất đơn hàng
              </p>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center border-2 border-blue-600 bg-blue-600 text-white">
                  1
                </div>
                <span className="font-semibold text-gray-900">
                  Phương thức thanh toán
                </span>
              </div>
            </div>
          </div>

          {/* Main layout */}
          <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
            {/* Left: form steps */}
            <div className="lg:col-span-2 space-y-6">
              <form onSubmit={handlePlaceOrder}>
                {/* Chọn phương thức thanh toán */}
                  <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-6 sm:p-8 transition-all space-y-6">
                    <div>
                      <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-bold">
                        1
                        </span>
                      Chọn phương thức thanh toán
                      </h2>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
                        {PAYMENT_METHODS.map(method => (
                          <label
                            key={method.id}
                            className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition-all ${
                              paymentMethod === method.id
                                ? 'border-blue-500 bg-blue-50/80 shadow-sm'
                                : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-blue-50/40'
                            }`}
                          >
                            <input
                              type="radio"
                              className="hidden"
                              name="payment"
                              value={method.id}
                              checked={paymentMethod === method.id}
                              onChange={e =>
                                handlePaymentMethodChange(e.target.value)
                              }
                            />
                            <div className="text-xl">{method.icon}</div>
                            <div className="flex-1">
                              <p className="font-semibold text-gray-900">
                                {method.name}
                              </p>
                              <p className="text-xs text-gray-500">
                                {method.desc}
                              </p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    {qrData &&
                      PAYMENT_METHODS.find(m => m.id === paymentMethod)
                        ?.requireQR && (
                        <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-xs sm:text-sm flex items-center justify-between gap-3">
                          {paymentConfirmed ? (
                            <>
                              <div className="flex items-center gap-2 text-emerald-700">
                                <span className="text-lg">✓</span>
                                <span>Đã xác nhận thanh toán</span>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="flex items-center gap-2 text-blue-800">
                                <span className="text-lg">⏳</span>
                                <span>
                                Chưa xác nhận thanh toán, vui lòng quét mã
                                  QR và hoàn tất thanh toán.
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() => setShowQRCode(true)}
                                className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-50 border border-blue-200 transition-all"
                              >
                                Xem lại mã QR
                              </button>
                            </>
                          )}
                        </div>
                      )}

                    <div className="flex flex-col sm:flex-row sm:justify-between gap-3 pt-2">
                      <button
                        type="button"
                      onClick={() => navigate('/cart')}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all"
                      >
                      ← Quay lại giỏ hàng
                      </button>
                      <button
                        type="submit"
                        disabled={
                          isSubmitting ||
                          (PAYMENT_METHODS.find(m => m.id === paymentMethod)
                            ?.requireQR &&
                            qrData &&
                            !paymentConfirmed)
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg hover:shadow-xl hover:scale-105 disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                      >
                        {isSubmitting
                          ? 'Đang xử lý...'
                          : PAYMENT_METHODS.find(m => m.id === paymentMethod)
                              ?.requireQR
                          ? paymentConfirmed
                            ? 'Hoàn tất đơn hàng'
                            : 'Tiếp tục thanh toán'
                          : 'Đặt hàng'}
                      </button>
                    </div>
                  </div>

              </form>
            </div>

            {/* Right: order summary */}
            <div className="space-y-4 lg:space-y-5">
              <div className="bg-white/90 backdrop-blur-xl rounded-3xl border border-gray-200/70 shadow-lg p-5 sm:p-6">
                <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-4">
                  Đơn hàng của bạn
                </h3>

                <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1">
                  {items.map((item, index) => (
                    <div
                      key={`${item.id}-${index}`}
                      className="flex gap-3 sm:gap-4"
                    >
                      <div className="relative flex-shrink-0">
                        <div className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-2xl bg-gray-100">
                          <img
                            src={
                              item.image ||
                              'https://via.placeholder.com/80?text=Image'
                            }
                            alt={item.name}
                            className="h-full w-full object-cover"
                            onError={e => {
                              e.target.src =
                                'https://via.placeholder.com/80?text=No+Image';
                            }}
                          />
                        </div>
                        <span className="absolute -bottom-1 -right-1 inline-flex min-w-[22px] items-center justify-center rounded-full bg-gray-900 px-1.5 py-1 text-[11px] font-semibold text-white">
                          x{item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 line-clamp-2">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm font-bold text-gray-900">
                          {(item.price || 0).toLocaleString()}₫
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Promo */}
                <div className="mt-5">
                  {appliedPromo ? (
                    <div className="flex items-center justify-between rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs sm:text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-base">🎟️</span>
                        <div>
                          <p className="font-semibold text-emerald-800">
                            {appliedPromo.code}
                          </p>
                          <p className="text-[11px] text-emerald-700">
                            {appliedPromo.description}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleRemovePromo}
                        className="text-xs text-emerald-700 hover:text-emerald-900"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 rounded-2xl border border-dashed border-gray-300 bg-gray-50 px-3 py-2.5">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={e =>
                          setPromoCode(e.target.value.toUpperCase())
                        }
                        placeholder="Nhập mã giảm giá"
                        onKeyPress={e => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleApplyPromo();
                          }
                        }}
                        className="flex-1 bg-transparent text-xs sm:text-sm outline-none placeholder:text-gray-400"
                      />
                      <button
                        type="button"
                        onClick={handleApplyPromo}
                        className="rounded-xl bg-gray-900 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-white hover:bg-gray-800 transition-all"
                      >
                        Áp dụng
                      </button>
                    </div>
                  )}
                </div>

                {/* Totals */}
                <div className="mt-5 space-y-2 text-xs sm:text-sm">
                  <div className="flex justify-between text-gray-600">
                    <span>Tạm tính</span>
                    <span className="font-medium text-gray-900">
                      {totalPrice.toLocaleString()}₫
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-gray-600">
                      <span>Giảm giá</span>
                      <span className="font-semibold text-emerald-600">
                        -{discount.toLocaleString()}₫
                      </span>
                    </div>
                  )}
                  <div className="my-2 h-px bg-gradient-to-r from-gray-100 via-gray-200 to-gray-100" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-gray-800 font-semibold">
                      Tổng cộng
                    </span>
                    <div className="text-right">
                      <div className="text-lg sm:text-xl font-black text-gray-900">
                        {finalTotal.toLocaleString()}₫
                      </div>
                      <div className="text-[11px] text-gray-400">
                        Đã bao gồm mọi khoản phí
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-2xl bg-gray-900 px-3 py-2 text-[11px] sm:text-xs text-gray-100">
                  <span>🔒</span>
                  <span>Thanh toán an toàn & bảo mật . thông tin được mã hóa.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* QR modal */}
        {showQRCode && qrData && (
          <div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={
              paymentMethod === 'momo' && paymentProgress
                ? null
                : handleCancelQR
            }
          >
            <div
              className="relative w-full max-w-md rounded-3xl bg-white shadow-2xl border border-gray-200/70 overflow-hidden"
              onClick={e => e.stopPropagation()}
            >
              <button
                className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 text-sm"
                onClick={handleCancelQR}
                disabled={
                  paymentMethod === 'momo' &&
                  paymentProgress &&
                  paymentProgress.status !== 'failed'
                }
              >
                ✕
              </button>

              <div className="px-5 pt-5 pb-4 border-b border-gray-100">
                <h2 className="text-base sm:text-lg font-bold text-gray-900">
                  {paymentMethod === 'momo'
                    ? 'Thanh toán MoMo'
                    : 'Quét mã QR để thanh toán'}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  {paymentMethod === 'momo'
                    ? 'Mở ứng dụng MoMo, chọn "Quét mã" và đưa camera vào mã QR bên dưới.'
                    : 'Sử dụng ứng dụng ngân hàng hoặc ví điện tử của bạn để quét mã QR và hoàn tất thanh toán.'}
                </p>
              </div>

              <div className="px-5 pb-5 pt-4">
                {paymentMethod === 'momo' && paymentProgress ? (
                  <div className="flex flex-col items-center gap-4">
                    <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100">
                      <img
                        src={qrData.qrCodeUrl}
                        alt="QR Code"
                        className="h-48 w-48 object-contain"
                      />
                    </div>

                    <div className="w-full space-y-3 text-xs">
                      {paymentProgress.status === 'scanning' && (
                        <div className="flex items-center gap-3 rounded-2xl bg-blue-50 px-3 py-2">
                          <div className="h-6 w-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                          <p className="text-blue-800">
                            {paymentProgress.message}
                          </p>
                        </div>
                      )}
                      {paymentProgress.status === 'detected' && (
                        <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-3 py-2">
                          <div className="h-6 w-6 rounded-full bg-emerald-500 text-white flex items-center justify-center text-xs">
                            ✓
                          </div>
                          <p className="text-emerald-800">
                            {paymentProgress.message}
                          </p>
                        </div>
                      )}
                      {paymentProgress.status === 'opening_app' && (
                        <div className="flex items-center gap-3 rounded-2xl bg-blue-50 px-3 py-2">
                          <div className="h-6 w-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                          <p className="text-blue-800">
                            {paymentProgress.message}
                          </p>
                        </div>
                      )}
                      {paymentProgress.status === 'processing' && (
                        <div className="flex items-center gap-3 rounded-2xl bg-blue-50 px-3 py-2">
                          <div className="h-6 w-6 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                          <p className="text-blue-800">
                            {paymentProgress.message}
                          </p>
                        </div>
                      )}
                      {paymentProgress.status === 'success' && (
                        <div className="rounded-2xl bg-emerald-50 px-3 py-3 text-center">
                          <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white text-lg">
                            ✓
                          </div>
                          <p className="text-sm font-semibold text-emerald-700">
                            {paymentProgress.message}
                          </p>
                          <p className="mt-1 text-[11px] text-emerald-600">
                            Đang chuyển đến trang xác nhận đơn hàng...
                          </p>
                        </div>
                      )}
                      {paymentProgress.status === 'failed' && (
                        <div className="space-y-3">
                          <div className="rounded-2xl bg-red-50 px-3 py-3 text-center">
                            <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white text-lg">
                              ✕
                            </div>
                            <p className="text-sm font-semibold text-red-700">
                              {paymentProgress.message}
                            </p>
                          </div>
                          <button
                            className="w-full rounded-xl border border-gray-200 bg-white py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                            onClick={() => {
                              setPaymentProgress(null);
                              setShowQRCode(false);
                              setQrData(null);
                            }}
                          >
                            Thử lại
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-2xl bg-gray-50 border border-gray-100">
                        <img
                          src={qrData.qrCodeUrl}
                          alt="QR Code"
                          className="h-52 w-52 object-contain"
                        />
                      </div>
                      <div className="w-full space-y-2 text-xs">
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">
                          Thông tin chuyển khoản
                        </h3>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Số tài khoản / SĐT</span>
                          <span className="font-semibold text-gray-900 text-right">
                            {qrData.bankAccount || qrData.phoneNumber}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Ngân hàng</span>
                          <span className="font-medium text-gray-900 text-right">
                            {qrData.bankName || qrData.bankCode}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Chủ tài khoản</span>
                          <span className="font-medium text-gray-900 text-right">
                            {qrData.accountName}
                          </span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Số tiền</span>
                          <span className="font-bold text-gray-900 text-right">
                            {qrData.amount.toLocaleString()}₫
                          </span>
                        </div>
                        <div className="flex justify-between gap-3">
                          <span className="text-gray-500">Nội dung</span>
                          <span className="font-medium text-gray-900 text-right">
                            {qrData.note}
                          </span>
                        </div>
                        {qrData.transactionId && (
                          <div className="flex justify-between gap-3">
                            <span className="text-gray-500">Mã giao dịch</span>
                            <span className="font-mono text-[11px] text-gray-900 text-right">
                              {qrData.transactionId}
                            </span>
                          </div>
                        )}
                      </div>

                      <div className="mt-3 w-full rounded-2xl bg-amber-50 px-3 py-2 text-[11px] text-amber-800 flex gap-2">
                        <span>⚠️</span>
                        <span>
                          Sau khi chuyển khoản thành công . vui lòng nhấn{' '}
                          <span className="font-semibold">
                            “Xác nhận đã thanh toán”
                          </span>{' '}
                          để hệ thống tạo đơn hàng.
                        </span>
                      </div>

                      <div className="mt-3 flex w-full items-center justify-between gap-3">
                        <button
                          className="flex-1 rounded-xl border border-gray-200 bg-white py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                          onClick={handleCancelQR}
                        >
                          Hủy
                        </button>
                        <button
                          className="flex-1 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-2 text-xs font-semibold text-white shadow-md hover:shadow-lg hover:scale-105 transition-all"
                          onClick={handleConfirmPayment}
                          disabled={isSubmitting}
                        >
                          {isSubmitting
                            ? 'Đang xử lý...'
                            : 'Xác nhận đã thanh toán'}
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
