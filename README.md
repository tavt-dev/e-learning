# E-Learning Platform

A modern, responsive e-learning platform built with React, Vite, and TailwindCSS. Provides online courses, interactive learning experiences, and comprehensive course management.

## 🚀 Features

### Student Features
- **Course Catalog**: Browse 500+ courses across multiple categories
- **Interactive Learning**: Video lessons, quizzes, and practice exercises
- **Progress Tracking**: Monitor learning progress and achievements
- **Certificates**: Earn certificates upon course completion
- **Wishlist**: Save courses for later
- **Shopping Cart**: Purchase multiple courses at once
- **User Dashboard**: Manage courses, progress, and profile

### Instructor Features
- **Course Management**: Create and manage courses
- **Student Analytics**: Track student progress and engagement
- **Content Upload**: Upload videos, materials, and resources

### Admin Features
- **Dashboard**: Comprehensive analytics and statistics
- **Course Management**: Approve and manage all courses
- **Student Management**: View and manage student accounts
- **Order Management**: Handle payments and enrollments
- **Messaging System**: Communicate with students and instructors

## 📚 Course Categories

- General English
- Speaking & Listening
- IELTS Preparation
- TOEIC Preparation
- Business English
- English for Kids
- Test Preparation
- Conversation Practice
- Grammar & Vocabulary

## 🛠️ Technology Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client

### State Management
- **Context API** - Global state management
  - AuthContext - User authentication
  - CartContext - Shopping cart
  - WishlistContext - Course wishlist
  - OrderContext - Order management
  - UserDataContext - User preferences
  - DataSyncContext - Real-time data synchronization

### Authentication
- **JWT** - JSON Web Tokens for secure authentication
- **jwt-decode** - Token decoding utility

## 📦 Installation

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd e-learning
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
Create a `.env` file in the root directory:
```env
VITE_API_URL=http://localhost:8080
```

4. **Start development server**
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

5. **Build for production**
```bash
npm run build
```

6. **Preview production build**
```bash
npm run preview
```

## 📁 Project Structure

```
e-learning/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images, icons, etc.
│   ├── components/     # Reusable components
│   │   ├── home/       # Homepage sections
│   │   ├── overlays/   # Modal overlays
│   │   └── ...         # Other components
│   ├── constants/      # App constants and config
│   ├── contexts/       # React Context providers
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── styles/         # Global styles
│   ├── utils/          # Utility functions
│   ├── App.jsx         # Main app component
│   └── main.jsx        # App entry point
├── index.html          # HTML template
├── package.json        # Dependencies
├── vite.config.js      # Vite configuration
└── README.md          # This file
```

## 🎨 Key Components

### Layout Components
- **TopBanner**: Promotional banner with dismissible feature
- **Header**: Main navigation with search, cart, and user menu
- **Footer**: Site map, newsletter signup, and social links
- **Layout**: Main layout wrapper

### Page Components
- **HomePage**: Landing page with course showcase
- **CoursesPage**: Course catalog and filtering
- **CourseDetailPage**: Individual course details
- **CartPage**: Shopping cart
- **CheckoutPage**: Payment and enrollment
- **AccountPage**: User dashboard
- **AdminPage**: Admin dashboard
- **BlogPage**: Educational blog

### Feature Components
- **CourseCard**: Course preview card
- **SearchBar**: Course search functionality
- **MiniCart**: Quick cart overlay
- **MobileMenu**: Responsive mobile navigation
- **FloatingButtons**: Contact and scroll-to-top buttons

## 🔐 Authentication

The platform supports three user roles:
- **USER**: Regular students
- **INSTRUCTOR**: Course creators
- **ADMIN**: Platform administrators

### Login Flow
1. User enters credentials
2. Backend validates and returns JWT token
3. Token stored in localStorage
4. Token included in all API requests
5. Auto-logout on token expiration

## 🛒 Shopping Cart

- Add/remove courses
- Quantity management
- Persistent cart (localStorage)
- Real-time total calculation
- Checkout integration

## 📊 Data Synchronization

The platform includes real-time data synchronization:
- Cart synchronization across tabs
- Order updates
- User profile changes
- Admin notifications

## 🎯 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/refresh` - Refresh token

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course details
- `GET /api/courses/search` - Search courses
- `GET /api/courses/category/:category` - Courses by category
- `GET /api/courses/level/:level` - Courses by level

### User
- `GET /api/user/profile` - Get user profile
- `PUT /api/user/profile` - Update profile
- `GET /api/user/enrolled-courses` - User's courses
- `GET /api/user/progress` - Learning progress
- `GET /api/user/certificates` - User certificates

### Cart & Orders
- `POST /api/cart/add` - Add to cart
- `DELETE /api/cart/remove` - Remove from cart
- `GET /api/orders` - User orders
- `GET /api/orders/:id` - Order details

### Admin
- `GET /api/admin/stats/dashboard` - Dashboard statistics
- `GET /api/admin/courses` - Manage courses
- `GET /api/admin/orders` - Manage orders
- `GET /api/admin/messages` - User messages

## 🎨 Styling

### Design System
The platform uses a comprehensive design system with:
- **Primary Color**: `#2563EB` (Blue)
- **Secondary Color**: `#8B5CF6` (Purple)
- **Accent Color**: `#10B981` (Green)
- **Typography**: Inter, Poppins, Roboto
- **Spacing**: 8px base unit
- **Border Radius**: 6px-16px
- **Shadows**: 6 levels of depth

### Responsive Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1199px
- Desktop: ≥ 1200px

## 🔧 Configuration

### Environment Variables
```env
VITE_API_URL=<backend-api-url>
```

### Storage Keys
- `elearning_token` - Authentication token
- `elearning_cart` - Shopping cart
- `elearning_user` - User data
- `elearning_user_orders` - User orders
- `elearning_admin_orders` - Admin orders
- `elearning_user_progress` - Learning progress

## 🚦 Scripts

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Code Quality
npm run lint         # Run ESLint
```

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📱 Mobile-First Design

The platform is built with a mobile-first approach:
- Responsive grid layouts
- Touch-friendly buttons
- Optimized images
- Adaptive navigation
- Fast page loads

## 🔒 Security Features

- JWT-based authentication
- Secure password handling
- Protected routes
- CORS configuration
- XSS prevention
- Input validation

## 🎓 Admin Credentials

For testing purposes (check `ADMIN_CREDENTIALS.md`):
- Email: admin@elearning.com
- Password: [See documentation]

## 📝 Documentation

Additional documentation:
- `IMPLEMENTATION_SUMMARY.md` - Implementation details
- `HOMEPAGE_UPDATES.md` - Homepage features
- `CHECKOUT_IMPLEMENTATION.md` - Checkout process
- `DATA_SYNC_GUIDE.md` - Data synchronization
- `ACCOUNT_PAGE_GUIDE.md` - User dashboard

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Write/update tests
5. Submit a pull request

## 📄 License

Copyright © 2025 E-Learning Platform. All rights reserved.

## 💬 Support

For support and questions:
- Email: hello@elearning.com
- Phone: +1 (800) E-LEARN

## 🙏 Acknowledgments

- Course images from Pexels
- Icons from Heroicons
- UI inspiration from modern e-learning platforms

---

**Built with ❤️ for learners worldwide**
# e-learning
