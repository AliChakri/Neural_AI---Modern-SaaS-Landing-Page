import { Brain, Globe, Shield, Zap, Sparkles, ArrowRight, TrendingUp, Lock, Cpu, Database } from 'lucide-react';
import React, { useState } from 'react';

const Features = ({ isDark }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const features = [
    { 
      icon: Brain, 
      title: 'AI-Powered', 
      desc: 'Advanced machine learning algorithms that adapt and learn from your data',
      gradient: 'from-purple-500 to-pink-500',
      stats: '99.9% Accuracy',
      delay: '0s'
    },
    { 
      icon: Zap, 
      title: 'Lightning Fast', 
      desc: 'Process millions of data points in milliseconds with optimized performance',
      gradient: 'from-yellow-500 to-orange-500',
      stats: '<50ms Response',
      delay: '0.1s'
    },
    { 
      icon: Shield, 
      title: 'Enterprise Security', 
      desc: 'Bank-level encryption with SOC 2 and ISO 27001 certifications',
      gradient: 'from-green-500 to-emerald-500',
      stats: 'SOC 2 Certified',
      delay: '0.2s'
    },
    { 
      icon: Globe, 
      title: 'Global Scale', 
      desc: 'Deploy worldwide instantly with CDN and edge computing capabilities',
      gradient: 'from-blue-500 to-cyan-500',
      stats: '150+ Countries',
      delay: '0.3s'
    },
  ];

  const additionalFeatures = [
    { icon: Cpu, label: 'Real-time Processing' },
    { icon: Database, label: 'Smart Caching' },
    { icon: Lock, label: 'Zero Trust Security' },
    { icon: TrendingUp, label: 'Auto Scaling' },
  ];

  return (
    <section id="features" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-30">
        <div className={`absolute top-20 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl`}></div>
        <div className={`absolute bottom-20 left-0 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl`}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
            <span className="text-sm font-semibold text-purple-400">Powerful Capabilities</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Features That Scale
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Everything you need to build, deploy, and scale your AI-powered applications
          </p>
        </div>

        {/* Main Feature Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{ animationDelay: feature.delay }}
            >
              {/* Card */}
              <div className={`relative h-full p-8 ${isDark ? 'bg-slate-900/50' : 'bg-white'} rounded-3xl border ${isDark ? 'border-slate-800' : 'border-purple-100'} backdrop-blur-sm transition-all duration-500 hover:scale-105 hover:shadow-2xl ${isDark ? 'hover:shadow-purple-500/20' : 'hover:shadow-purple-200'} overflow-hidden`}>
                {/* Animated gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Glow effect */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                
                {/* Content */}
                <div className="relative z-10 space-y-6">
                  {/* Icon container with animated ring */}
                  <div className="relative w-16 h-16">
                    {hoveredIndex === index && (
                      <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.gradient} animate-ping`}></div>
                    )}
                    <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>
                      {feature.desc}
                    </p>
                  </div>

                  {/* Stats Badge */}
                  <div className={`inline-flex items-center space-x-2 px-3 py-1.5 rounded-full ${isDark ? 'bg-slate-800/50' : 'bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} group-hover:scale-105 transition-transform`}>
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                    <span className={`text-xs font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      {feature.stats}
                    </span>
                  </div>

                  {/* Learn more link */}
                  <div className="flex items-center space-x-2 text-purple-400 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer">
                    <span className="text-sm font-semibold">Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner decoration */}
                <div className={`absolute -top-8 -right-8 w-32 h-32 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Features Bar */}
        <div className={`${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-purple-50/50 border-purple-100'} border rounded-3xl p-8 backdrop-blur-sm`}>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {additionalFeatures.map((item, index) => (
              <div key={index} className="flex items-center space-x-3 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${isDark ? 'bg-slate-800' : 'bg-white'} flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg`}>
                  <item.icon className="w-6 h-6 text-purple-400" />
                </div>
                <span className="font-semibold text-sm">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
        
        .animate-spin-slow {
          animation: spin-slow 3s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Features;