import React, { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components";
import CourseCard from "../components/CourseCard";
import "./HomePage.css";

export default function HomePage() {
  const navigate = useNavigate();
  const observerRef = useRef(null);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in-section').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const popularCourses = [
    {
      id: 1,
      title: "English for Beginners - Complete Foundation Course",
      description: "Start your English journey with comprehensive lessons covering grammar, vocabulary, and conversation.",
      level: "Beginner",
      image: "https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Sarah Johnson",
      rating: 4.8,
      studentsCount: 12500,
      lessons: 48,
      duration: "12 weeks",
      price: 49,
      badge: "HOT"
    },
    {
      id: 2,
      title: "IELTS Preparation - Speaking & Writing Mastery",
      description: "Achieve your target IELTS score with proven strategies and practice materials.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Dr. Michael Chen",
      rating: 4.9,
      studentsCount: 8900,
      lessons: 36,
      duration: "10 weeks",
      price: 89,
      originalPrice: 129,
      badge: "BESTSELLER"
    },
    {
      id: 3,
      title: "Business English for Professionals",
      description: "Master workplace communication, presentations, and professional correspondence.",
      level: "Advanced",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "Emma Williams",
      rating: 4.7,
      studentsCount: 6200,
      lessons: 32,
      duration: "8 weeks",
      price: 79
    },
    {
      id: 4,
      title: "Conversational English - Speak with Confidence",
      description: "Improve your speaking fluency through interactive lessons and real-life scenarios.",
      level: "Intermediate",
      image: "https://images.pexels.com/photos/5212700/pexels-photo-5212700.jpeg?auto=compress&cs=tinysrgb&w=800",
      instructor: "James Brown",
      rating: 4.8,
      studentsCount: 10300,
      lessons: 40,
      duration: "10 weeks",
      price: 59,
      badge: "NEW"
    }
  ];

  const courseCategories = [
    {
      id: 1,
      title: "General English",
      subtitle: "Build a strong foundation",
      description: "Comprehensive courses for all proficiency levels",
      icon: "📚",
      image: "https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=general-english",
      color: "#2563EB"
    },
    {
      id: 2,
      title: "Speaking & Listening",
      subtitle: "Communicate effectively",
      description: "Practice conversations with native speakers",
      icon: "🎤",
      image: "https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=speaking-listening",
      color: "#8B5CF6"
    },
    {
      id: 3,
      title: "IELTS Preparation",
      subtitle: "Achieve your dream score",
      description: "Expert guidance for all IELTS modules",
      icon: "🎯",
      image: "https://images.pexels.com/photos/4145197/pexels-photo-4145197.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=ielts-preparation",
      color: "#10B981"
    },
    {
      id: 4,
      title: "TOEIC Preparation",
      subtitle: "Excel in your exam",
      description: "Complete TOEIC preparation program",
      icon: "📝",
      image: "https://images.pexels.com/photos/5905857/pexels-photo-5905857.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=toeic-preparation",
      color: "#F59E0B"
    },
    {
      id: 5,
      title: "Business English",
      subtitle: "Advance your career",
      description: "Professional communication skills",
      icon: "💼",
      image: "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=business-english",
      color: "#EF4444"
    },
    {
      id: 6,
      title: "English for Kids",
      subtitle: "Fun and interactive",
      description: "Engaging lessons for young learners",
      icon: "🧒",
      image: "https://images.pexels.com/photos/8613089/pexels-photo-8613089.jpeg?auto=compress&cs=tinysrgb&w=800",
      link: "/courses?category=english-for-kids",
      color: "#06B6D4"
    }
  ];

  const howItWorksSteps = [
    {
      id: 1,
      icon: "🎯",
      title: "Choose Your Level",
      description: "Take our free placement test to find the perfect starting point for your learning journey."
    },
    {
      id: 2,
      icon: "📚",
      title: "Pick a Course & Teacher",
      description: "Browse our extensive catalog and select courses taught by certified native speakers."
    },
    {
      id: 3,
      icon: "💻",
      title: "Learn with Interactive Lessons",
      description: "Access engaging video lessons, quizzes, and practice exercises anytime, anywhere."
    },
    {
      id: 4,
      icon: "🏆",
      title: "Track Progress & Get Certified",
      description: "Monitor your improvement and earn certificates upon course completion."
    }
  ];

  const benefits = [
    {
      id: 1,
      icon: "👨‍🏫",
      title: "Native & Certified Teachers",
      description: "Learn from experienced educators with proven teaching credentials"
    },
    {
      id: 2,
      icon: "⏰",
      title: "Flexible Schedule",
      description: "Study at your own pace, whenever and wherever you want"
    },
    {
      id: 3,
      icon: "📱",
      title: "Mobile-Friendly Learning",
      description: "Access courses on any device - desktop, tablet, or smartphone"
    },
    {
      id: 4,
      icon: "🎯",
      title: "Real Practice, Not Just Theory",
      description: "Hands-on exercises and real-world conversation practice"
    },
    {
      id: 5,
      icon: "♾️",
      title: "Lifetime Access",
      description: "Once enrolled, access your courses forever with free updates"
    },
    {
      id: 6,
      icon: "💬",
      title: "Community Support",
      description: "Connect with fellow learners and get help from our team"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Maria Garcia",
      level: "Intermediate",
      avatar: "https://i.pravatar.cc/150?img=5",
      quote: "SpeakUp Academy transformed my English! I went from struggling with basic conversations to confidently presenting at work.",
      rating: 5
    },
    {
      id: 2,
      name: "Takeshi Yamamoto",
      level: "Advanced",
      avatar: "https://i.pravatar.cc/150?img=12",
      quote: "The IELTS preparation course was incredible. I scored 8.0 overall thanks to the structured approach and expert instructors.",
      rating: 5
    },
    {
      id: 3,
      name: "Sophie Martin",
      level: "Beginner",
      avatar: "https://i.pravatar.cc/150?img=9",
      quote: "As a complete beginner, I appreciated how patient and encouraging the teachers were. Now I can have full conversations!",
      rating: 5
    }
  ];

  const pricingPlans = [
    {
      id: 1,
      name: "Basic",
      price: 29,
      interval: "month",
      description: "Perfect for getting started",
      features: [
        "Access to 10 courses",
        "Basic lesson materials",
        "Community forum access",
        "Mobile app access",
        "Email support"
      ]
    },
    {
      id: 2,
      name: "Pro",
      price: 59,
      interval: "month",
      recommended: true,
      description: "Most popular choice",
      features: [
        "Access to all courses",
        "Advanced lesson materials",
        "Live practice sessions (2/month)",
        "Certificate of completion",
        "Priority email support",
        "Downloadable resources",
        "Progress tracking"
      ]
    },
    {
      id: 3,
      name: "Unlimited",
      price: 99,
      interval: "month",
      description: "For serious learners",
      features: [
        "Unlimited course access",
        "Premium lesson materials",
        "Unlimited live sessions",
        "One-on-one tutoring (4 hours/month)",
        "All certificates",
        "24/7 support",
        "Career guidance",
        "Lifetime course updates"
      ]
    }
  ];

  return (
    <Layout>
      <div className="min-h-screen">
        <section className="relative bg-gradient-to-br from-primary-50 via-white to-secondary/5 pt-24 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
          <div className="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{animationDelay: '1s'}}></div>
          
          <div className="container-modern relative z-10">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold animate-slideInRight backdrop-blur-sm">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                  </svg>
                  Trusted by 50,000+ Students Worldwide
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight animate-fadeInUp">
                  Master English with
                  <span className="text-gradient block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]"> Expert Instructors</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-xl animate-fadeInUp" style={{animationDelay: '0.1s'}}>
                  Interactive online courses for beginners to advanced learners.
                  Study anytime, anywhere with certified expert instructors.
                </p>
                <div className="flex flex-wrap gap-4 animate-fadeInUp" style={{animationDelay: '0.2s'}}>
                  <button 
                    className="btn btn-primary btn-lg group shadow-glow hover:shadow-glow-lg transition-all duration-300 transform hover:scale-105"
                    onClick={() => navigate('/courses')}
                  >
                    Browse Courses
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-1">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </button>
                  <button 
                    className="btn btn-secondary btn-lg transform hover:scale-105 transition-all duration-300"
                    onClick={() => navigate('/free-placement-test')}
                  >
                    Free Placement Test
                  </button>
                </div>
                <div className="flex flex-wrap gap-8 pt-4 animate-fadeInUp" style={{animationDelay: '0.3s'}}>
                  {[
                    { value: "50K+", label: "Students", sublabel: "Active learners" },
                    { value: "500+", label: "Courses", sublabel: "Available now" },
                    { value: "98%", label: "Success Rate", sublabel: "Student satisfaction" }
                  ].map((stat, idx) => (
                    <div key={idx} className="flex items-center gap-3 group">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-soft">
                        <span className="text-2xl font-bold text-primary">{stat.value}</span>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{stat.label}</p>
                        <p className="text-xs text-gray-500">{stat.sublabel}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative lg:block hidden animate-fadeIn">
                <div className="relative rounded-3xl overflow-hidden shadow-soft-lg transform hover:scale-105 transition-all duration-500">
                  <img
                    src="https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Students learning online"
                    className="w-full h-auto"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-3xl blur-3xl animate-pulse"></div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-3xl blur-3xl animate-pulse" style={{animationDelay: '1s'}}></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12 animate-fadeInUp">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Explore Course Categories</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Find the perfect course for your learning goals</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {courseCategories.map((category, idx) => (
                <div
                  key={category.id}
                  className="group card card-hover p-0 overflow-hidden cursor-pointer transform hover:scale-105 hover:-rotate-1 transition-all duration-500 shadow-soft hover:shadow-soft-lg"
                  onClick={() => navigate(category.link)}
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-125"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                    <div className="absolute top-4 left-4 text-4xl transform group-hover:scale-125 group-hover:rotate-12 transition-all duration-300">
                      {category.icon}
                    </div>
                  </div>
                  <div className="p-6 bg-gradient-to-br from-white to-gray-50 group-hover:from-primary-50 group-hover:to-white transition-all duration-300">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1 group-hover:text-primary transition-colors">{category.title}</h3>
                    <p className="text-sm font-medium text-primary mb-2">{category.subtitle}</p>
                    <p className="text-sm text-gray-600 mb-4">{category.description}</p>
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm group-hover:gap-3 transition-all">
                      <span>Explore courses</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transform group-hover:translate-x-2 transition-transform">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-b from-gray-50 to-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Popular Courses</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Join thousands of students in these top-rated courses</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {popularCourses.map((course, idx) => (
                <div key={course.id} className="stagger-item" style={{animationDelay: `${idx * 0.1}s`}}>
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
            <div className="text-center">
              <button 
                className="btn btn-primary btn-lg shadow-glow hover:shadow-glow-lg transform hover:scale-105 transition-all duration-300"
                onClick={() => navigate('/courses')}
              >
                View All Courses
              </button>
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
          
          <div className="container-modern relative z-10">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Start learning in 4 simple steps</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {howItWorksSteps.map((step, index) => (
                <div key={step.id} className="relative stagger-item" style={{animationDelay: `${index * 0.15}s`}}>
                  {index < howItWorksSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0"></div>
                  )}
                  <div className="card p-6 text-center h-full relative z-10 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-primary-50/30">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center text-3xl transform hover:rotate-12 transition-all duration-300 shadow-soft">
                      {step.icon}
                    </div>
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-dark text-white flex items-center justify-center font-bold text-lg shadow-glow">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 mt-2">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-br from-gray-50 via-white to-primary-50/30 fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose E-Learning?</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Learn with the best online learning platform</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, idx) => (
                <div 
                  key={benefit.id} 
                  className="card p-6 transform hover:scale-105 hover:-translate-y-2 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-gray-50 hover:from-primary-50 hover:to-white stagger-item"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="text-4xl mb-4 transform hover:scale-125 hover:rotate-12 transition-all duration-300 inline-block">{benefit.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-sm text-gray-600">{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Student Success Stories</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">See what our students have achieved</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, idx) => (
                <div 
                  key={testimonial.id} 
                  className="card p-6 transform hover:scale-105 hover:-rotate-1 transition-all duration-300 shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-primary-50/20 stagger-item"
                  style={{animationDelay: `${idx * 0.1}s`}}
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-amber-400 fill-current animate-pulse" viewBox="0 0 20 20" style={{animationDelay: `${i * 0.1}s`}}>
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic leading-relaxed">"{testimonial.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name} 
                      className="w-12 h-12 rounded-full object-cover ring-4 ring-primary/10 transform hover:scale-110 transition-transform duration-300"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.level} Student</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-b from-gray-50 to-white fade-in-section opacity-0">
          <div className="container-modern">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Choose Your Plan</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Flexible pricing options for every learner</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {pricingPlans.map((plan, idx) => (
                <div 
                  key={plan.id} 
                  className={`card p-8 relative transform transition-all duration-500 hover:-translate-y-3 stagger-item ${
                    plan.recommended 
                      ? 'border-2 border-primary shadow-glow-lg scale-105 bg-gradient-to-br from-primary-50 to-white' 
                      : 'shadow-soft hover:shadow-soft-lg bg-gradient-to-br from-white to-gray-50'
                  }`}
                  style={{animationDelay: `${idx * 0.15}s`}}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-primary to-primary-dark text-white text-xs font-semibold rounded-full shadow-glow animate-pulse">
                      Most Popular
                    </div>
                  )}
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-sm text-gray-600 mb-6">{plan.description}</p>
                  <div className="mb-6">
                    <span className="text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">${plan.price}</span>
                    <span className="text-gray-600">/{plan.interval}</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 transform hover:translate-x-2 transition-transform duration-200">
                        <svg className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button 
                    className={`w-full btn ${plan.recommended ? 'btn-primary shadow-glow' : 'btn-secondary'} btn-lg transform hover:scale-105 transition-all duration-300`}
                    onClick={() => navigate('/register')}
                  >
                    Get Started
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section bg-gradient-to-br from-primary via-primary-dark to-secondary text-white relative overflow-hidden fade-in-section opacity-0">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          
          <div className="container-modern relative z-10">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl font-bold mb-4 animate-fadeInUp">Ready to Upgrade Your Skills?</h2>
              <p className="text-xl text-white/90 mb-8 animate-fadeInUp" style={{animationDelay: '0.1s'}}>Join thousands of successful learners and start your journey today</p>
              <button 
                className="btn bg-white text-primary hover:bg-gray-100 btn-lg mb-4 shadow-2xl transform hover:scale-110 transition-all duration-300 animate-fadeInUp"
                onClick={() => navigate('/register')}
                style={{animationDelay: '0.2s'}}
              >
                Create Your Free Account
              </button>
              <p className="text-sm text-white/80 animate-fadeInUp" style={{animationDelay: '0.3s'}}>No credit card required • Cancel anytime • 14-day money-back guarantee</p>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
