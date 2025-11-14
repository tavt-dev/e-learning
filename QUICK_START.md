# E-Learning Platform - Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: `http://localhost:5173`

## 📱 Available Pages

### Public Pages
- **Home** - `/home` - Landing page with course showcase
- **Courses** - `/courses` - Browse all courses
- **Course Detail** - `/course/:id` - Individual course page
- **Blog** - `/blog` - Educational articles
- **Pricing** - `/pricing` - Pricing plans
- **Login** - `/login` - User authentication
- **Register** - `/register` - New account creation

### Protected Pages (Require Login)
- **My Learning** - `/my-learning` - Enrolled courses
- **Account** - `/account` - User dashboard
- **Cart** - `/cart` - Shopping cart
- **Checkout** - `/checkout` - Payment process
- **Order Success** - `/order-success` - Order confirmation

### Admin Pages (Require Admin Role)
- **Admin Dashboard** - `/admin` - Administration panel

## 🎯 Quick Test Flow

### 1. Browse Courses
1. Open homepage
2. Scroll through featured courses
3. Click "Browse Courses"
4. Filter by category/level

### 2. View Course Details
1. Click any course card
2. View syllabus, instructor, reviews
3. Click "Add to Cart" or "Enroll Now"

### 3. Shopping & Checkout
1. Add courses to cart
2. View cart (top right icon)
3. Proceed to checkout
4. Login if not authenticated
5. Complete purchase

### 4. Student Dashboard
1. Login to your account
2. Navigate to "My Learning"
3. View enrolled courses
4. Track progress
5. Access certificates

### 5. Admin Access
1. Login with admin credentials
2. Navigate to `/admin`
3. Manage courses, students, orders
4. View analytics

## 🔑 Test Accounts

### Admin Account
```
Email: admin@elearning.com
Password: [Check ADMIN_CREDENTIALS.md]
```

### Regular User
```
Create new account at /register
Or use test account (if available)
```

## 🎨 Key Features to Explore

### Homepage
- Hero section with call-to-action
- Course categories showcase
- Popular courses grid
- How it works section
- Student testimonials
- Pricing plans
- Newsletter signup

### Course Pages
- Advanced filtering
- Search functionality
- Course cards with ratings
- Level badges
- Price display
- Add to cart

### User Features
- Profile management
- Order history
- Progress tracking
- Wishlist
- Certificates

### Admin Features
- Course management
- Student analytics
- Order processing
- Messaging system
- Dashboard statistics

## 🛠️ Development Tips

### Hot Module Replacement
Changes automatically reload in browser - no refresh needed!

### Component Structure
```
src/
├── pages/          # Full page components
├── components/     # Reusable UI components
├── contexts/       # Global state
└── services/       # API calls
```

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Update navigation in `src/constants/index.js`

### Styling
- Use TailwindCSS utility classes
- Custom CSS in component `.css` files
- Global styles in `src/styles/global.css`

## 📊 API Integration

The app expects a backend API at:
```
http://localhost:8080
```

Change in `.env` file:
```env
VITE_API_URL=your-backend-url
```

## 🐛 Common Issues

### Port Already in Use
```bash
# Change port in vite.config.js or
npm run dev -- --port 3000
```

### Dependencies Error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check ESLint
npm run lint

# Clear build cache
rm -rf dist
npm run build
```

## 📚 Next Steps

1. Read `README.md` for full documentation
2. Explore `IMPLEMENTATION_SUMMARY.md`
3. Check component documentation
4. Review API endpoints
5. Customize branding and content

## 💡 Pro Tips

- Use React DevTools for debugging
- Install Tailwind CSS IntelliSense extension
- Enable ESLint in your editor
- Use browser DevTools for responsive testing
- Check console for helpful error messages

## 🎯 Learning Path

1. **Week 1**: Explore existing features
2. **Week 2**: Customize styling and content
3. **Week 3**: Add new features
4. **Week 4**: Optimize and deploy

## 📞 Need Help?

- Check documentation files
- Review component code
- Inspect browser console
- Use React DevTools

---

**Happy Learning! 🎓**
