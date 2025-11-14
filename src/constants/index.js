// Application constants - E-Learning Platform
export const ROUTES = {
  HOME: '/home',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  ADMIN: '/admin',
  CART: '/cart',
  ACCOUNT: '/account',
  DASHBOARD: '/dashboard',
  COURSES: '/courses',
  COURSE_DETAIL: '/course/:id',
  FREE_TEST: '/free-placement-test',
  PRICING: '/pricing',
  BLOG: '/blog',
  BLOG_DETAIL: '/blog/:id',
  CONTACT: '/contact',
  SEARCH: '/search',
  CHECKOUT: '/checkout',
  ORDER_SUCCESS: '/order-success',
  MY_LEARNING: '/my-learning'
};

export const API_ENDPOINTS = {
  BASE_URL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    REFRESH: '/api/auth/refresh'
  },
  COURSES: {
    LIST: '/api/courses',
    DETAIL: '/api/courses/:id',
    SEARCH: '/api/courses/search',
    BY_CATEGORY: '/api/courses/category/:category',
    BY_LEVEL: '/api/courses/level/:level'
  },
  CART: {
    ADD: '/api/cart/add',
    REMOVE: '/api/cart/remove',
    UPDATE: '/api/cart/update'
  },
  USER: {
    PROFILE: '/api/user/profile',
    UPDATE_PROFILE: '/api/user/profile',
    CHANGE_PASSWORD: '/api/user/change-password',
    ENROLLED_COURSES: '/api/user/enrolled-courses',
    PROGRESS: '/api/user/progress',
    CERTIFICATES: '/api/user/certificates'
  },
  ORDERS: {
    LIST: '/api/orders',
    DETAIL: '/api/orders/:id'
  },
  WISHLIST: {
    LIST: '/api/wishlist',
    ADD: '/api/wishlist/add',
    REMOVE: '/api/wishlist/remove/:id'
  },
  ADMIN: {
    COURSES: {
      LIST: '/api/admin/courses',
      CREATE: '/api/admin/courses',
      UPDATE: '/api/admin/courses/:id',
      DELETE: '/api/admin/courses/:id',
      DETAIL: '/api/admin/courses/:id'
    },
    ORDERS: {
      LIST: '/api/admin/orders',
      UPDATE: '/api/admin/orders/:id',
      DETAIL: '/api/admin/orders/:id',
      UPDATE_STATUS: '/api/admin/orders/:id/status'
    },
    MESSAGES: {
      LIST: '/api/admin/messages',
      DETAIL: '/api/admin/messages/:id',
      SEND: '/api/admin/messages',
      MARK_READ: '/api/admin/messages/:id/read'
    },
    NOTIFICATIONS: {
      LIST: '/api/admin/notifications',
      MARK_READ: '/api/admin/notifications/:id/read',
      MARK_ALL_READ: '/api/admin/notifications/read-all'
    },
    SETTINGS: {
      GET: '/api/admin/settings',
      UPDATE: '/api/admin/settings'
    },
    STATS: {
      DASHBOARD: '/api/admin/stats/dashboard'
    }
  }
};

export const STORAGE_KEYS = {
  TOKEN: 'elearning_token',
  CART: 'elearning_cart',
  USER: 'elearning_user',
  USER_ORDERS: 'elearning_user_orders',
  ADMIN_ORDERS: 'elearning_admin_orders',
  USER_PROGRESS: 'elearning_user_progress'
};

export const USER_ROLES = {
  ADMIN: 'ADMIN',
  USER: 'USER',
  INSTRUCTOR: 'INSTRUCTOR'
};

export const MENU_ITEMS = [
  { id: 1, name: "Trang Chủ", link: '/home' },
  { id: 2, name: "Khóa Học", link: '/courses' },
  { id: 3, name: "Lộ Trình Học", link: '/my-learning' },
  { id: 4, name: "Bài Viết", link: '/blog' },
  { id: 5, name: "About Us", link: '/contact' }
];

export const ADMIN_MENU_ITEMS = [
  { id: 'courses', label: 'Courses', icon: '📚' },
  { id: 'students', label: 'Students', icon: '👥' },
  { id: 'messages', label: 'Messages', icon: '💬', badge: 49 },
  { id: 'notifications', label: 'Notifications', icon: '🔔' },
  { id: 'settings', label: 'Settings', icon: '⚙️' }
];

export const COURSE_LEVELS = {
  BEGINNER: 'beginner',
  INTERMEDIATE: 'intermediate',
  ADVANCED: 'advanced',
  ALL_LEVELS: 'all-levels'
};

export const COURSE_CATEGORIES = {
  GENERAL_ENGLISH: 'general-english',
  SPEAKING_LISTENING: 'speaking-listening',
  IELTS_PREP: 'ielts-preparation',
  TOEIC_PREP: 'toeic-preparation',
  BUSINESS_ENGLISH: 'business-english',
  ENGLISH_FOR_KIDS: 'english-for-kids',
  TEST_PREP: 'test-prep',
  CONVERSATION: 'conversation',
  GRAMMAR: 'grammar',
  VOCABULARY: 'vocabulary'
};

export const PRICING_PLANS = {
  BASIC: {
    id: 'basic',
    name: 'Basic',
    price: 29,
    interval: 'month',
    features: [
      'Access to 10 courses',
      'Basic lesson materials',
      'Community forum access',
      'Mobile app access',
      'Email support'
    ]
  },
  PRO: {
    id: 'pro',
    name: 'Pro',
    price: 59,
    interval: 'month',
    recommended: true,
    features: [
      'Access to all courses',
      'Advanced lesson materials',
      'Live practice sessions (2/month)',
      'Certificate of completion',
      'Priority email support',
      'Downloadable resources',
      'Progress tracking'
    ]
  },
  UNLIMITED: {
    id: 'unlimited',
    name: 'Unlimited',
    price: 99,
    interval: 'month',
    features: [
      'Unlimited course access',
      'Premium lesson materials',
      'Unlimited live sessions',
      'One-on-one tutoring (4 hours/month)',
      'All certificates',
      '24/7 support',
      'Career guidance',
      'Lifetime course updates'
    ]
  }
};
