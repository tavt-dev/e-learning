export const generateMoMoQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const momoInfo = {
    phoneNumber: '0974945488',
    accountName: 'E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`,
    bankCode: 'MOMO'
  };

  const qrContent = `2|99|${momoInfo.phoneNumber}|${momoInfo.accountName}|${momoInfo.amount}|${momoInfo.note}|0|0|${total}`;
  
  // Dùng QR code generator tạm
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
  
  return {
    qrCodeUrl,
    ...momoInfo
  };
};

export const generateVNPayQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const vnpayInfo = {
    bankAccount: '9704229208460859',
    bankName: 'TECHCOMBANK',
    accountName: 'E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`
  };

  const qrContent = `${vnpayInfo.bankAccount}|${vnpayInfo.bankName}|${vnpayInfo.accountName}|${vnpayInfo.amount}|${vnpayInfo.note}`;
  
  // Dùng QR code generator tạm
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
  
  return {
    qrCodeUrl,
    ...vnpayInfo
  };
};

export const generateBankTransferQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const bankInfo = {
    bankAccount: '19036547128019',
    bankName: 'Vietcombank',
    accountName: 'CONG TY E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`
  };

  // Dùng QR code generator tạm từ VietQR
  const qrContent = `https://img.vietqr.io/image/VCB-${bankInfo.bankAccount}-compact.png?amount=${total}&addInfo=${encodeURIComponent(bankInfo.note)}`;
  
  return {
    qrCodeUrl: qrContent,
    ...bankInfo
  };
};

// Thêm các phương thức thanh toán mới với QR khác nhau
export const generateZaloPayQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const zalopayInfo = {
    phoneNumber: '0974945488',
    accountName: 'E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`,
    bankCode: 'ZALOPAY'
  };

  const qrContent = `zalopay://transfer?phone=${zalopayInfo.phoneNumber}&amount=${total}&note=${encodeURIComponent(zalopayInfo.note)}`;
  
  // Dùng QR code generator tạm
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
  
  return {
    qrCodeUrl,
    ...zalopayInfo
  };
};

export const generateShopeePayQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const shopeepayInfo = {
    phoneNumber: '0974945488',
    accountName: 'E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`,
    bankCode: 'SHOPEEPAY'
  };

  const qrContent = `shopeepay://pay?amount=${total}&note=${encodeURIComponent(shopeepayInfo.note)}`;
  
  // Dùng QR code generator tạm
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
  
  return {
    qrCodeUrl,
    ...shopeepayInfo
  };
};

export const generateViettelPayQR = (orderData) => {
  const { total, orderNumber } = orderData;
  
  const viettelpayInfo = {
    phoneNumber: '0974945488',
    accountName: 'E-LEARNING VIETNAM',
    amount: total,
    note: `E-LEARNING ${orderNumber}`,
    bankCode: 'VIETTELPAY'
  };

  const qrContent = `viettelpay://transfer?phone=${viettelpayInfo.phoneNumber}&amount=${total}&note=${encodeURIComponent(viettelpayInfo.note)}`;
  
  // Dùng QR code generator tạm
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrContent)}`;
  
  return {
    qrCodeUrl,
    ...viettelpayInfo
  };
};
