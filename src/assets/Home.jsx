
import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Star, Users, Zap, Shield, ChevronDown, Mail, Phone, MapPin, PlugZap, Send, MessageCircle, CheckCircle, Award } from 'lucide-react';
import { useLocation } from "react-router-dom";


export default function StunningTechLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentFeature, setCurrentFeature] = useState(0);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { hash } = useLocation();
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace("#", ""));
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [hash]);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 4);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Zap className="w-10 h-10" />,
      title: "Ultra Fast Performance",
      description: "Experience lightning-speed operations with our optimized infrastructure and cutting-edge technology.",
      color: "from-yellow-400 to-orange-500"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Bank-Level Security",
      description: "Your data is protected with enterprise-grade encryption and multi-layer security protocols.",
      color: "from-green-400 to-emerald-500"
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: "Seamless Collaboration",
      description: "Connect teams worldwide with real-time collaboration tools and instant synchronization.",
      color: "from-blue-400 to-green-500"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Industry Leading",
      description: "Trusted by Fortune 500 companies and recognized as the leader in innovation excellence.",
      color: "from-blue-400 to-sky-500"
    }
  ];

  const stats = [
    { icon: <Users className="w-8 h-8" />, value: "100K+", label: "Global Users", color: "text-blue-400" },
    { icon: <CheckCircle className="w-8 h-8" />, value: "99.99%", label: "Uptime SLA", color: "text-green-400" },
    { icon: <Star className="w-8 h-8" />, value: "4.9★", label: "User Rating", color: "text-yellow-400" },
    { icon: <PlugZap className="w-8 h-8" />, value: "24/7", label: "Live Support", color: "text-blue-400" }
  ];

  const testimonials = [
    {
      name: "Alexandra Kim",
      role: "VP Engineering, DataTech",
      content: "This platform revolutionized our entire development pipeline. The performance gains are incredible.",
      rating: 5,
      avatar: "AK"
    },
    {
      name: "Michael Rodriguez", 
      role: "CTO, StartupCorp",
      content: "Best investment we've made. The team collaboration features are game-changing.",
      rating: 5,
      avatar: "MR"
    },
    {
      name: "Sarah Chen",
      role: "Lead Developer, TechFlow",
      content: "Intuitive, powerful, and reliable. Everything we needed in one amazing platform.",
      rating: 5,
      avatar: "SC"
    }
  ];

  const handleFormSubmit = () => {
    if (formData.name && formData.email && formData.message) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({ name: '', email: '', message: '' });
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="fixed inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gradient-to-r from-[
#3c95e3] to-blue-600 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gradient-to-r from-sky-600 to-blue-600 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-green-500 to-blue-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Navigation Bar */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrollY > 100 ? 'bg-black/40 backdrop-blur-2xl border-b border-white/20 shadow-2xl' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="p-2 bg-gradient-to-r from-[#3c95e3] to-[#0b4b4f] rounded-xl group-hover:scale-110 transition-transform duration-300">
                <PlugZap className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-sky-400 to-green-400 bg-clip-text text-transparent">
                TarVen
              </span>
            </div>
            
            <div className="hidden md:block">
              <div className="flex items-center space-x-8">
                {['Features', 'About', 'Reviews', 'Contact'].map((item, index) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative text-white/70 hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 group"
                  >
                    <span className="relative z-10">{item}</span>
                    <div className="absolute inset-0 bg-white/10 rounded-lg scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                  </a>
                ))}
                <button className="bg-gradient-to-r from-[
#3c95e3] to-sky-600 hover:from-from-[#3c95e3] hover:to-[#0b4b4f] px-6 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                  Get Started
                </button>
              </div>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-3 rounded-xl hover:bg-white/10 transition-colors duration-300"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-black/95 backdrop-blur-2xl border-b border-white/20 animate-slideDown">
            <div className="px-4 py-6 space-y-4">
              {['Features', 'About', 'Reviews', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-white/80 hover:text-white px-4 py-3 rounded-lg hover:bg-white/10 transition-all duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="w-full bg-gradient-to-r from-[#3c95e3] to-sky-600 px-4 py-3 rounded-xl font-medium mt-4">
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center max-w-5xl mx-auto relative z-10">
          <div className="mb-8">
            <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-blue-500/20 to-sky-500/20 backdrop-blur-xl rounded-full px-6 py-3 mb-8 border border-white/20 hover:border-white/40 transition-all duration-300">
              <Star className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-medium">Trusted by 100,000+ developers worldwide</span>
              <ArrowRight className="w-4 h-4 text-blue-400" />
            </div>
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-8xl font-black mb-8 leading-tight">
            <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
              The Future of
            </span>
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-green-400 bg-clip-text text-transparent animate-gradient">
              Development
            </span>
          </h1>
          
          <p className="text-xl sm:text-2xl text-white/80 mb-12 max-w-4xl mx-auto leading-relaxed">
            Revolutionize your workflow with our AI-powered platform that combines lightning-fast performance, 
            enterprise security, and seamless collaboration in one powerful solution.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
            <button className="group bg-gradient-to-r from-[#3c95e3] to-sky-600 hover:from-from-[#3c95e3] hover:to-[#0b4b4f] px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center space-x-3">
              <span>Start Free Trial</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
            
            <button className="group bg-white/10 backdrop-blur-xl hover:bg-white/20 px-10 py-5 rounded-2xl font-bold text-lg transition-all duration-300 border border-white/30 hover:border-white/50 flex items-center justify-center space-x-3">
              <MessageCircle className="w-6 h-6" />
              <span>Book Demo</span>
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-white/40 hover:bg-white/10 transition-all duration-300 group"
              >
                <div className={`${stat.color} mb-3 group-hover:scale-110 transition-transform duration-300 flex justify-center`}>
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold mb-1">{stat.value}</div>
                <div className="text-white/60 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/50" />
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              Everything you need to accelerate your development process and deliver exceptional results
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden bg-white/5 backdrop-blur-xl rounded-3xl p-8 border transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer ${
                  currentFeature === index 
                    ? 'border-white/40 bg-white/10 shadow-2xl' 
                    : 'border-white/20 hover:border-white/40'
                }`}
                onMouseEnter={() => setCurrentFeature(index)}
              >
                <div className="absolute inset-0 bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity duration-500"
                     style={{ background: `linear-gradient(135deg, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})` }}
                />
                
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white">
                    {feature.icon}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/70 group-hover:text-white/90 transition-colors text-lg leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
              Loved by Developers
            </h2>
            <p className="text-xl text-white/70">
              Join thousands of satisfied users who've transformed their workflow
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 hover:bg-white/10 transition-all duration-500 hover:scale-105 hover:shadow-2xl"
              >
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-white/80 mb-8 italic text-lg leading-relaxed">
                  "{testimonial.content}"
                </p>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-[#3c95e3] to-[#0b4b4f] rounded-full flex items-center justify-center font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-white">{testimonial.name}</div>
                    <div className="text-blue-300">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                Let's Connect
              </h2>
              <p className="text-xl text-white/70">
                Ready to revolutionize your development process? We'd love to hear from you.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-16">
              <div className="space-y-8">
                <h3 className="text-3xl font-bold mb-8">Get in Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-5 group">
                    <div className="p-3 bg-gradient-to-r from-[#3c95e3] to-[#0b4b4f] rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Email Us</div>
                      <div className="text-white/70">hello@TarVen.com</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-5 group">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-green-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Call Us</div>
                      <div className="text-white/70">+1 (555) 123-4567</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-5 group">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold">Visit Us</div>
                      <div className="text-white/70">San Francisco, CA</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-4">Message Sent!</h3>
                    <p className="text-white/70">Thanks for reaching out. We'll get back to you soon!</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div>
                      <input
                        type="text"
                        placeholder="Your Name"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-all duration-300 placeholder-white/50 text-white"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        placeholder="Your Email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-all duration-300 placeholder-white/50 text-white"
                      />
                    </div>
                    <div>
                      <textarea
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={(e) => setFormData({...formData, message: e.target.value})}
                        rows={5}
                        className="w-full bg-white/10 backdrop-blur-xl border border-white/30 rounded-xl px-6 py-4 focus:outline-none focus:border-blue-400 transition-all duration-300 placeholder-white/50 text-white resize-none"
                      />
                    </div>
                    <button
                      onClick={handleFormSubmit}
                      className="w-full bg-gradient-to-r from-[#3c95e3] to-[#0b4b4f] hover:from-from-[#3c95e3] hover:to-[#0b4b4f] px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center space-x-3"
                    >
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/20 bg-black/20 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-8 lg:mb-0">
              <div className="p-2 bg-gradient-to-r from-[#3c95e3] to-[#0b4b4f] rounded-xl">
                <PlugZap className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-[#3c95e3] via-white to-[#0b4b4f] bg-clip-text text-transparent">
                TarVen
              </span>
            </div>
            
            <div className="text-center lg:text-right">
              <p className="text-white/60 mb-2">&copy; 2025 TarVen. All rights reserved.</p>
              <p className="text-white/40 text-sm">Empowering developers to build the future</p>
            </div>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
        
        @keyframes gradient {
          0%, 100% {
            background-size: 200% 200%;
            background-position: left center;
          }
          50% {
            background-size: 200% 200%;
            background-position: right center;
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-100%);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float linear infinite;
        }
        
        .animate-gradient {
          animation: gradient 3s ease-in-out infinite;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}