import { ArrowRight, Brain, Rocket, Star, Sparkles, Play, ChevronRight, Zap, TrendingUp, Users } from 'lucide-react'
import React, { useState, useEffect } from 'react'

const Hero = ({ isDark }) => {
  
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [currentWord, setCurrentWord] = useState(0);
  const words = ['Business', 'Startup', 'Agency', 'Product', 'Vision'];

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setCurrentWord((prev) => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(wordInterval);
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const stats = [
    { icon: Users, value: '50K+', label: 'Active Users' },
    { icon: Zap, value: '99.9%', label: 'Uptime' },
    { icon: TrendingUp, value: '4.5x', label: 'ROI' },
  ];

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-br from-purple-500/10 via-transparent to-pink-500/10' : 'bg-gradient-to-br from-purple-100 via-transparent to-pink-100'}`}></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(${isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)'} 1px, transparent 1px), linear-gradient(90deg, ${isDark ? 'rgba(139, 92, 246, 0.1)' : 'rgba(139, 92, 246, 0.05)'} 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-pink-500/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge with shimmer effect */}
            <div className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 border border-purple-500/30 backdrop-blur-md hover:scale-105 transition-transform cursor-pointer group relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              <Sparkles className="w-4 h-4 text-purple-400 animate-spin-slow" />
              <span className="text-sm font-semibold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                New: AI-Powered Automation 2.0
              </span>
              <ChevronRight className="w-4 h-4 text-purple-400 group-hover:translate-x-1 transition-transform" />
            </div>
            
            {/* Animated Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-tight">
                <span className="block mb-2">
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    Transform Your
                  </span>
                </span>
                <span className={`block ${isDark ? 'text-white' : 'text-slate-900'} relative`}>
                  <span className="inline-block animate-fade-in-up" key={currentWord}>
                    {words[currentWord]}
                  </span>
                  <span className="inline-block ml-2">with AI</span>
                </span>
              </h1>
              
              {/* Typing Indicator */}
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce animation-delay-200"></div>
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce animation-delay-400"></div>
                </div>
                <span className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>AI is thinking...</span>
              </div>
            </div>
            
            {/* Description with gradient border */}
            <div className={`relative p-6 rounded-2xl ${isDark ? 'bg-slate-900/50' : 'bg-white/50'} backdrop-blur-md border ${isDark ? 'border-slate-800' : 'border-purple-100'} group hover:scale-[1.02] transition-transform`}>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity blur"></div>
              <p className={`text-lg md:text-xl ${isDark ? 'text-slate-300' : 'text-slate-700'} relative z-10 leading-relaxed`}>
                Harness the power of <span className="font-semibold text-purple-400">cutting-edge AI</span> to automate workflows, unlock insights, and scale your operations to new heights. Join the AI revolution today.
              </p>
            </div>
            
            {/* CTA Buttons with advanced effects */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative flex items-center justify-center space-x-2">
                  <Rocket className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </div>
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700"></div>
              </button>
              
              <button className={`group relative px-8 py-4 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-purple-50'} rounded-xl font-semibold border-2 ${isDark ? 'border-slate-700 hover:border-purple-500/50' : 'border-purple-200 hover:border-purple-400'} transition-all duration-300 hover:scale-105 backdrop-blur-md`}>
                <div className="flex items-center justify-center space-x-2">
                  <div className="relative">
                    <div className="absolute inset-0 bg-purple-500 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity"></div>
                    <Play className="w-5 h-5 text-purple-400 relative z-10" />
                  </div>
                  <span>Watch Demo</span>
                </div>
              </button>
            </div>

            {/* Social Proof with animations */}
            <div className={`flex flex-wrap items-center gap-8 pt-6 pb-4 ${isDark ? 'border-t border-slate-800' : 'border-t border-purple-100'}`}>
              {/* Avatars with hover effect */}
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-4">
                  {['👨‍💼', '👩‍💻', '👨‍🔬', '👩‍🎨', '👨‍🎨'].map((avatar, i) => (
                    <div 
                      key={i} 
                      className={`w-12 h-12 rounded-full ${isDark ? 'bg-slate-800 border-2 border-slate-900' : 'bg-white border-2 border-purple-50'} flex items-center justify-center text-xl hover:scale-125 hover:z-10 transition-transform cursor-pointer shadow-lg`}
                      style={{ animationDelay: `${i * 100}ms` }}
                    >
                      {avatar}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center space-x-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className="w-4 h-4 fill-yellow-400 text-yellow-400 animate-scale-in"
                        style={{ animationDelay: `${i * 100}ms` }}
                      />
                    ))}
                  </div>
                  <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    <span className="font-bold text-purple-400">10,000+</span> teams
                  </p>
                </div>
              </div>

              {/* Mini Stats */}
              <div className="flex gap-6">
                {stats.slice(0, 2).map((stat, i) => (
                  <div key={i} className="group cursor-pointer">
                    <div className="flex items-center space-x-2">
                      <div className={`w-10 h-10 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-purple-100'} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <stat.icon className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <div className="font-bold text-lg">{stat.value}</div>
                        <div className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Interactive 3D Mockup */}
          <div 
            className="relative lg:h-[600px] flex items-center justify-center"
            onMouseMove={handleMouseMove}
          >
            {/* Glow effect that follows mouse */}
            <div 
              className="absolute w-96 h-96 bg-gradient-to-r from-purple-500/40 to-pink-500/40 rounded-full blur-3xl transition-all duration-300"
              style={{
                left: `${mousePosition.x - 192}px`,
                top: `${mousePosition.y - 192}px`,
              }}
            ></div>

            {/* Main Card with tilt effect */}
            <div 
              className="relative w-full max-w-lg animate-float"
              style={{
                transform: `perspective(1000px) rotateY(${(mousePosition.x - 250) / 50}deg) rotateX(${-(mousePosition.y - 250) / 50}deg)`,
                transition: 'transform 0.1s ease-out',
              }}
            >
              {/* Glass card */}
              <div className={`relative ${isDark ? 'bg-gradient-to-br from-slate-800/90 to-slate-900/90' : 'bg-white/90'} p-8 rounded-3xl shadow-2xl border ${isDark ? 'border-slate-700/50' : 'border-purple-200/50'} backdrop-blur-2xl overflow-hidden group`}>
                {/* Animated gradient border */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-20 blur transition-opacity bg-[length:200%_auto] animate-gradient"></div>
                
                {/* Content */}
                <div className="relative z-10 space-y-6">
                  {/* Top bar */}
                  <div className="flex items-center justify-between">
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                    <div className={`text-xs font-mono ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>dashboard.ai</div>
                  </div>

                  {/* Animated content bars */}
                  <div className="space-y-3">
                    <div className={`h-6 ${isDark ? 'bg-gradient-to-r from-purple-500/30 to-transparent' : 'bg-gradient-to-r from-purple-200 to-transparent'} rounded-lg animate-pulse-slow`}></div>
                    <div className={`h-6 ${isDark ? 'bg-gradient-to-r from-pink-500/30 to-transparent' : 'bg-gradient-to-r from-pink-200 to-transparent'} rounded-lg w-2/3 animate-pulse-slow animation-delay-200`}></div>
                  </div>

                  {/* Center piece - AI Brain */}
                  <div className={`relative h-64 ${isDark ? 'bg-gradient-to-br from-purple-900/30 to-pink-900/30' : 'bg-gradient-to-br from-purple-100 to-pink-100'} rounded-2xl flex items-center justify-center overflow-hidden group/brain`}>
                    {/* Pulse rings */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="absolute w-32 h-32 border-2 border-purple-400/30 rounded-full animate-ping"></div>
                      <div className="absolute w-48 h-48 border-2 border-pink-400/20 rounded-full animate-ping animation-delay-1000"></div>
                    </div>
                    
                    {/* Brain Icon */}
                    <div className="relative">
                      <Brain className="w-32 h-32 text-purple-400 animate-pulse-slow drop-shadow-2xl" />
                      {/* Orbiting particles */}
                      <div className="absolute top-0 left-0 w-full h-full">
                        <Sparkles className="absolute top-0 right-0 w-6 h-6 text-yellow-400 animate-spin-slow" />
                        <Sparkles className="absolute bottom-0 left-0 w-4 h-4 text-cyan-400 animate-spin-slow animation-delay-1000" />
                        <Zap className="absolute top-1/2 right-0 w-5 h-5 text-pink-400 animate-bounce" />
                      </div>
                    </div>
                    
                    {/* Stats overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                      <div className={`${isDark ? 'bg-slate-900/80' : 'bg-white/80'} backdrop-blur-md px-4 py-2 rounded-lg border ${isDark ? 'border-slate-700' : 'border-purple-200'}`}>
                        <div className="text-xs text-purple-400 font-semibold">Processing</div>
                        <div className="text-lg font-bold">98.5%</div>
                      </div>
                      <div className={`${isDark ? 'bg-slate-900/80' : 'bg-white/80'} backdrop-blur-md px-4 py-2 rounded-lg border ${isDark ? 'border-slate-700' : 'border-purple-200'}`}>
                        <div className="text-xs text-pink-400 font-semibold">Accuracy</div>
                        <div className="text-lg font-bold">99.9%</div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom cards */}
                  <div className="grid grid-cols-3 gap-4">
                    {[
                      { color: 'purple', value: '2.5K', label: 'Tasks' },
                      { color: 'pink', value: '450', label: 'Models' },
                      { color: 'blue', value: '99%', label: 'Uptime' }
                    ].map((item, i) => (
                      <div 
                        key={i} 
                        className={`${isDark ? 'bg-slate-800/50' : 'bg-purple-50'} p-4 rounded-xl border ${isDark ? 'border-slate-700' : 'border-purple-200'} hover:scale-105 transition-transform cursor-pointer group/card`}
                      >
                        <div className={`text-2xl font-bold bg-gradient-to-r from-${item.color}-400 to-pink-400 bg-clip-text text-transparent`}>
                          {item.value}
                        </div>
                        <div className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>{item.label}</div>
                        <div className={`h-1 bg-gradient-to-r from-${item.color}-400 to-pink-400 rounded-full mt-2 w-0 group-hover/card:w-full transition-all duration-500`}></div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl opacity-20 blur-2xl animate-pulse-slow"></div>
                <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl opacity-20 blur-2xl animate-pulse-slow animation-delay-1000"></div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-8 -left-8 animate-float animation-delay-1000">
                <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} px-4 py-2 rounded-full shadow-xl border ${isDark ? 'border-slate-700' : 'border-purple-200'} flex items-center space-x-2`}>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm font-semibold">Live Processing</span>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 animate-float animation-delay-2000">
                <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} px-4 py-2 rounded-full shadow-xl border ${isDark ? 'border-slate-700' : 'border-purple-200'} flex items-center space-x-2`}>
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <span className="text-sm font-semibold">AI Powered</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-blob { animation: blob 7s infinite; }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 3s linear infinite; }
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.6s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
        
        .animation-delay-200 { animation-delay: 0.2s; }
        .animation-delay-400 { animation-delay: 0.4s; }
        .animation-delay-1000 { animation-delay: 1s; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animation-delay-4000 { animation-delay: 4s; }
      `}</style>
    </section>
  )
}

export default Hero