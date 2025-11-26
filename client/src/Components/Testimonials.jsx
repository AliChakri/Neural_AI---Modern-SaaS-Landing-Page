import { Star, Quote, ArrowLeft, ArrowRight, Play, Users, TrendingUp, Award } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const Testimonials = ({ isDark }) => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [direction, setDirection] = useState('next');
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'CTO at TechCorp',
      company: 'TechCorp',
      content: 'This AI tool transformed our workflow. We\'ve seen a 300% increase in productivity and our team couldn\'t be happier with the results.',
      rating: 5,
      avatar: '👩‍💼',
      gradient: 'from-purple-500 to-pink-500',
      stats: { metric: '300%', label: 'Productivity' },
      image: 'https://via.placeholder.com/100',
    },
    {
      name: 'Michael Chen',
      role: 'Founder at StartupX',
      company: 'StartupX',
      content: 'The best investment we\'ve made. ROI was visible within the first month. The platform is intuitive and powerful.',
      rating: 5,
      avatar: '👨‍💻',
      gradient: 'from-blue-500 to-cyan-500',
      stats: { metric: '450%', label: 'ROI' },
      image: 'https://via.placeholder.com/100',
    },
    {
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      company: 'InnovateHub',
      content: 'Intuitive, powerful, and scalable. Everything we needed in one platform. Customer support is exceptional too!',
      rating: 5,
      avatar: '👩‍🔬',
      gradient: 'from-green-500 to-emerald-500',
      stats: { metric: '99.9%', label: 'Uptime' },
      image: 'https://via.placeholder.com/100',
    },
    {
      name: 'David Park',
      role: 'Engineering Lead',
      company: 'CodeWorks',
      content: 'Seamless integration with our existing tools. The AI capabilities are truly next-generation and have revolutionized how we work.',
      rating: 5,
      avatar: '👨‍💼',
      gradient: 'from-orange-500 to-red-500',
      stats: { metric: '85%', label: 'Time Saved' },
      image: 'https://via.placeholder.com/100',
    },
  ];

  useEffect(() => {
    if (!isAutoPlay) return;
    const interval = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlay, activeTestimonial]);

  const handleNext = () => {
    setDirection('next');
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setDirection('prev');
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const stats = [
    { icon: Users, value: '10K+', label: 'Happy Customers' },
    { icon: Star, value: '4.9/5', label: 'Average Rating' },
    { icon: Award, value: '50+', label: 'Industry Awards' },
  ];

  return (
    <section id="testimonials" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
            <Quote className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Customer Stories</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Loved by Thousands
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Join over 10,000 satisfied customers who have transformed their workflow
          </p>
        </div>

        {/* Stats Bar */}
        <div className={`grid grid-cols-3 gap-6 max-w-3xl mx-auto mb-16 ${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-white/50 border-purple-100'} border rounded-2xl p-6 backdrop-blur-sm`}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center group cursor-pointer">
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-purple-100'} mb-3 group-hover:scale-110 transition-transform`}>
                <stat.icon className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Main Testimonial Card */}
        <div className="relative max-w-5xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={handlePrev}
            className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-16 z-20 w-12 h-12 rounded-full ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 backdrop-blur-sm`}
          >
            <ArrowLeft className="w-5 h-5 text-purple-400" />
          </button>

          <button
            onClick={handleNext}
            className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-16 z-20 w-12 h-12 rounded-full ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 backdrop-blur-sm`}
          >
            <ArrowRight className="w-5 h-5 text-purple-400" />
          </button>

          {/* Testimonial Card */}
          <div className={`relative ${isDark ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl border-2 ${isDark ? 'border-slate-800' : 'border-purple-100'} overflow-hidden backdrop-blur-sm shadow-2xl`}>
            {/* Gradient Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${testimonials[activeTestimonial].gradient} opacity-5`}></div>

            {/* Quote Icon Background */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote className="w-32 h-32 text-purple-400" />
            </div>

            <div className="relative z-10 p-8 md:p-12">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                {/* Left: Avatar & Info */}
                <div className="flex flex-col items-center text-center space-y-4">
                  {/* Avatar with Gradient Border */}
                  <div className="relative group">
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonials[activeTestimonial].gradient} rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity animate-pulse-slow`}></div>
                    <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${testimonials[activeTestimonial].gradient} flex items-center justify-center text-4xl shadow-2xl ring-4 ${isDark ? 'ring-slate-900' : 'ring-white'} group-hover:scale-110 transition-transform`}>
                      {testimonials[activeTestimonial].avatar}
                    </div>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <h4 className="font-bold text-xl mb-1">
                      {testimonials[activeTestimonial].name}
                    </h4>
                    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-1`}>
                      {testimonials[activeTestimonial].role}
                    </p>
                    <div className={`inline-block px-3 py-1 rounded-full ${isDark ? 'bg-slate-800' : 'bg-purple-100'} text-xs font-semibold text-purple-400`}>
                      {testimonials[activeTestimonial].company}
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center space-x-1">
                    {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-5 h-5 fill-yellow-400 text-yellow-400 animate-scale-in" 
                        style={{ animationDelay: `${i * 0.1}s` }}
                      />
                    ))}
                  </div>

                  {/* Stats Badge */}
                  <div className={`${isDark ? 'bg-slate-800/50' : 'bg-purple-50'} px-4 py-3 rounded-xl border ${isDark ? 'border-slate-700' : 'border-purple-200'} w-full`}>
                    <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {testimonials[activeTestimonial].stats.metric}
                    </div>
                    <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                      {testimonials[activeTestimonial].stats.label}
                    </div>
                  </div>
                </div>

                {/* Right: Testimonial Content */}
                <div className="md:col-span-2 space-y-6">
                  {/* Quote */}
                  <div className="relative">
                    <Quote className="w-8 h-8 text-purple-400 mb-4 opacity-50" />
                    <p className={`text-xl md:text-2xl leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-700'} animate-fade-in`}>
                      "{testimonials[activeTestimonial].content}"
                    </p>
                  </div>

                  {/* Additional Info */}
                  <div className={`flex flex-wrap gap-4 pt-4 border-t ${isDark ? 'border-slate-800' : 'border-purple-100'}`}>
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${isDark ? 'bg-slate-800/50' : 'bg-purple-50'}`}>
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-sm font-semibold">Verified Customer</span>
                    </div>
                    <div className={`flex items-center space-x-2 px-4 py-2 rounded-full ${isDark ? 'bg-slate-800/50' : 'bg-purple-50'}`}>
                      <Award className="w-4 h-4 text-yellow-400" />
                      <span className="text-sm font-semibold">Power User</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Indicators */}
          <div className="flex justify-center items-center space-x-3 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveTestimonial(index);
                  setIsAutoPlay(false);
                }}
                className={`transition-all duration-300 rounded-full ${
                  activeTestimonial === index
                    ? `w-12 h-3 bg-gradient-to-r ${testimonials[index].gradient}`
                    : `w-3 h-3 ${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-purple-200 hover:bg-purple-300'}`
                }`}
              />
            ))}
          </div>

          {/* Auto-play Toggle */}
          <div className="flex justify-center mt-4">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-purple-50 hover:bg-purple-100'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} transition-all text-sm font-semibold`}
            >
              <Play className={`w-4 h-4 ${isAutoPlay ? 'text-green-400' : 'text-slate-400'}`} />
              <span>{isAutoPlay ? 'Auto-playing' : 'Paused'}</span>
            </button>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.75; }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes scale-in {
          from { opacity: 0; transform: scale(0); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
      `}</style>
    </section>
  );
};

export default Testimonials;