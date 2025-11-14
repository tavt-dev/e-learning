// Mock User Service với dữ liệu hardcode + localStorage
import { STORAGE_KEYS } from '../constants';

const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Additional storage keys not in constants
const USER_STORAGE_KEYS = {
  USER_PROFILE: 'elearning_user_profile',
  USER_WISHLIST: 'elearning_user_wishlist',
  USER_ADDRESSES: 'elearning_user_addresses'
};

// Helper function to get user-specific storage key
const getUserStorageKey = (baseKey, userEmail) => {
  if (!userEmail) {
    // Fallback to global key if no user
    return baseKey;
  }
  // Use email as identifier (sanitize for storage key)
  const emailKey = userEmail.toLowerCase().replace(/[^a-z0-9]/g, '_');
  return `${baseKey}_${emailKey}`;
};

// Default hardcoded data
const DEFAULT_PROFILE = {
  fullName: 'Nguyễn Văn A',
  email: 'user@elearning.vn',
  phone: '0123456789',
  birthday: '1990-01-01',
  gender: 'male'
};

const DEFAULT_ORDERS = [];

const DEFAULT_WISHLIST = [];

const DEFAULT_ADDRESSES = [];

// Helper functions to get/set data from localStorage
const getFromStorage = (key, defaultValue) => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
  } catch (error) {
    console.error(`Error reading ${key} from localStorage:`, error);
    return defaultValue;
  }
};

const setToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error saving ${key} to localStorage:`, error);
  }
};

// Initialize data in localStorage if not exists (for backward compatibility)
const initializeStorage = () => {
  if (!localStorage.getItem(USER_STORAGE_KEYS.USER_PROFILE)) {
    setToStorage(USER_STORAGE_KEYS.USER_PROFILE, DEFAULT_PROFILE);
  }
  if (!localStorage.getItem(USER_STORAGE_KEYS.USER_ADDRESSES)) {
    setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
  }
};

// Initialize storage on module load
initializeStorage();

// User Profile Service
export const userProfileService = {
  getProfile: async () => {
    await delay();
    return getFromStorage(USER_STORAGE_KEYS.USER_PROFILE, DEFAULT_PROFILE);
  },

  updateProfile: async (profileData) => {
    await delay();
    const currentProfile = getFromStorage(USER_STORAGE_KEYS.USER_PROFILE, DEFAULT_PROFILE);
    const updatedProfile = { ...currentProfile, ...profileData };
    setToStorage(USER_STORAGE_KEYS.USER_PROFILE, updatedProfile);
    return updatedProfile;
  },

  changePassword: async (passwordData) => {
    await delay();
    // Mock validation
    if (passwordData.currentPassword !== 'password123') {
      throw new Error('Mật khẩu hiện tại không đúng');
    }
    if (passwordData.newPassword.length < 6) {
      throw new Error('Mật khẩu mới phải có ít nhất 6 ký tự');
    }
    // In a real app, would save the new password
    return { message: 'Đổi mật khẩu thành công' };
  }
};

// Helper to get current user email from localStorage
const getCurrentUserEmail = () => {
  try {
    const userStr = localStorage.getItem(STORAGE_KEYS.USER);
    if (userStr) {
      const user = JSON.parse(userStr);
      return user.email || null;
    }
  } catch (error) {
    console.error('Error getting current user:', error);
  }
  return null;
};

// Order Service
export const userOrderService = {
  getOrders: async () => {
    await delay();
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(STORAGE_KEYS.USER_ORDERS, userEmail);
    
    // Merge data from old global key if exists (for backward compatibility)
    const globalKey = STORAGE_KEYS.USER_ORDERS;
    if (userEmail && localStorage.getItem(globalKey)) {
      try {
        const globalOrders = getFromStorage(globalKey, []);
        const userOrders = getFromStorage(storageKey, []);
        
        // Merge: add orders from global key that don't exist in user key
        const mergedOrders = [...userOrders];
        globalOrders.forEach(globalOrder => {
          const exists = mergedOrders.some(uo => 
            uo.id === globalOrder.id || 
            uo.orderNumber === globalOrder.orderNumber
          );
          if (!exists) {
            mergedOrders.push(globalOrder);
          }
        });
        
        // Save merged data to user-specific key
        if (mergedOrders.length > userOrders.length) {
          setToStorage(storageKey, mergedOrders);
        }
        
        return mergedOrders;
      } catch (error) {
        console.error('Error merging orders:', error);
      }
    }
    
    return getFromStorage(storageKey, DEFAULT_ORDERS);
  },

  getOrder: async (id) => {
    await delay();
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(STORAGE_KEYS.USER_ORDERS, userEmail);
    const orders = getFromStorage(storageKey, DEFAULT_ORDERS);
    const order = orders.find(o => o.id === id);
    if (!order) {
      throw new Error('Không tìm thấy đơn hàng');
    }
    return order;
  },

  cancelOrder: async (id) => {
    await delay();

    // Update user orders
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(STORAGE_KEYS.USER_ORDERS, userEmail);
    const orders = getFromStorage(storageKey, DEFAULT_ORDERS);
    const orderIndex = orders.findIndex(o => o.id === id);
    if (orderIndex === -1) {
      throw new Error('Không tìm thấy đơn hàng');
    }

    // Check if order can be cancelled
    const order = orders[orderIndex];
    const status = order.status.toLowerCase();
    if (status !== 'đang xử lý' && status !== 'processing' && status !== 'chờ xử lý') {
      throw new Error('Đơn hàng này không thể hủy');
    }

    // Update user order status
    orders[orderIndex].status = 'Đã hủy';
    setToStorage(storageKey, orders);

    // Sync with admin orders
    try {
      const ADMIN_ORDERS_KEY = STORAGE_KEYS.ADMIN_ORDERS;
      const adminOrders = JSON.parse(localStorage.getItem(ADMIN_ORDERS_KEY) || '[]');

      // Find matching admin order by orderNumber or id
      const adminOrderIndex = adminOrders.findIndex(ao =>
        ao.orderNumber === (order.orderNumber || order.id) ||
        ao.id === order.id ||
        ao.orderNumber === order.id
      );

      if (adminOrderIndex !== -1) {
        adminOrders[adminOrderIndex].status = 'cancelled';
        // Update product status as well
        if (adminOrders[adminOrderIndex].products) {
          adminOrders[adminOrderIndex].products.forEach(p => {
            p.dueDate = 'Đ�� hủy';
            p.shippingService = 'Đã hủy';
          });
        }
        localStorage.setItem(ADMIN_ORDERS_KEY, JSON.stringify(adminOrders));

        // Trigger storage event for admin dashboard
        window.dispatchEvent(new StorageEvent('storage', {
          key: ADMIN_ORDERS_KEY,
          newValue: JSON.stringify(adminOrders),
          url: window.location.href
        }));
      }
    } catch (error) {
      console.error('Error syncing with admin orders:', error);
      // Don't throw - user order was cancelled successfully
    }

    return { message: 'Hủy đơn hàng thành công' };
  }
};

// Wishlist Service
export const userWishlistService = {
  getWishlist: async () => {
    await delay();
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(USER_STORAGE_KEYS.USER_WISHLIST, userEmail);
    
    // Merge data from old global key if exists (for backward compatibility)
    const globalKey = USER_STORAGE_KEYS.USER_WISHLIST;
    if (userEmail && localStorage.getItem(globalKey)) {
      try {
        const globalWishlist = getFromStorage(globalKey, []);
        const userWishlist = getFromStorage(storageKey, []);
        
        // Merge: add items from global key that don't exist in user key
        const mergedWishlist = [...userWishlist];
        globalWishlist.forEach(globalItem => {
          const exists = mergedWishlist.some(ui => 
            ui.id === globalItem.id || 
            ui.productId === globalItem.productId
          );
          if (!exists) {
            mergedWishlist.push(globalItem);
          }
        });
        
        // Save merged data to user-specific key
        if (mergedWishlist.length > userWishlist.length) {
          setToStorage(storageKey, mergedWishlist);
        }
        
        return mergedWishlist;
      } catch (error) {
        console.error('Error merging wishlist:', error);
      }
    }
    
    return getFromStorage(storageKey, DEFAULT_WISHLIST);
  },

  addToWishlist: async (productId) => {
    await delay();
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(USER_STORAGE_KEYS.USER_WISHLIST, userEmail);
    const wishlist = getFromStorage(storageKey, DEFAULT_WISHLIST);
    const maxId = wishlist.reduce((max, item) => Math.max(max, item.id), 0);
    const newItem = {
      id: maxId + 1,
      productId,
      name: 'Khóa học mới',
      image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
      price: 1000000,
      inStock: true,
      product: {
        id: productId,
        name: 'Sản ph���m mới',
        image: 'https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400',
        price: 1000000
      }
    };
    wishlist.push(newItem);
    setToStorage(storageKey, wishlist);
    return newItem;
  },

  removeFromWishlist: async (id) => {
    await delay();
    const userEmail = getCurrentUserEmail();
    const storageKey = getUserStorageKey(USER_STORAGE_KEYS.USER_WISHLIST, userEmail);
    const wishlist = getFromStorage(storageKey, DEFAULT_WISHLIST);
    const filteredWishlist = wishlist.filter(item => item.id !== parseInt(id));
    if (filteredWishlist.length === wishlist.length) {
      throw new Error('Không tìm thấy khóa học');
    }
    setToStorage(storageKey, filteredWishlist);
    return { message: 'Đã xóa khỏi danh sách yêu thích' };
  }
};

// Address Service
export const userAddressService = {
  getAddresses: async () => {
    await delay();
    return getFromStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
  },

  addAddress: async (addressData) => {
    await delay();
    const addresses = getFromStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
    const maxId = addresses.reduce((max, addr) => Math.max(max, addr.id), 0);
    
    // If set as default, remove default from others
    if (addressData.isDefault) {
      addresses.forEach(addr => addr.isDefault = false);
    }
    
    const newAddress = {
      id: maxId + 1,
      ...addressData
    };
    
    addresses.push(newAddress);
    setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, addresses);
    return newAddress;
  },

  updateAddress: async (id, addressData) => {
    await delay();
    const addresses = getFromStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
    const index = addresses.findIndex(addr => addr.id === parseInt(id));
    
    if (index === -1) {
      throw new Error('Không tìm thấy địa chỉ');
    }
    
    // If set as default, remove default from others
    if (addressData.isDefault) {
      addresses.forEach(addr => addr.isDefault = false);
    }
    
    addresses[index] = { ...addresses[index], ...addressData };
    setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, addresses);
    return addresses[index];
  },

  deleteAddress: async (id) => {
    await delay();
    const addresses = getFromStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
    const filteredAddresses = addresses.filter(addr => addr.id !== parseInt(id));
    
    if (filteredAddresses.length === addresses.length) {
      throw new Error('Không tìm thấy địa chỉ');
    }
    
    setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, filteredAddresses);
    return { message: 'Xóa địa chỉ thành công' };
  },

  setDefaultAddress: async (id) => {
    await delay();
    const addresses = getFromStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
    addresses.forEach(addr => {
      addr.isDefault = addr.id === parseInt(id);
    });
    setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, addresses);
    return { message: 'Đã đặt làm địa chỉ mặc định' };
  }
};

// Export utility function to reset all data to defaults
export const resetUserData = () => {
  setToStorage(USER_STORAGE_KEYS.USER_PROFILE, DEFAULT_PROFILE);
  setToStorage(STORAGE_KEYS.USER_ORDERS, DEFAULT_ORDERS);
  setToStorage(USER_STORAGE_KEYS.USER_WISHLIST, DEFAULT_WISHLIST);
  setToStorage(USER_STORAGE_KEYS.USER_ADDRESSES, DEFAULT_ADDRESSES);
};

export default {
  profile: userProfileService,
  orders: userOrderService,
  wishlist: userWishlistService,
  addresses: userAddressService,
  resetUserData
};
