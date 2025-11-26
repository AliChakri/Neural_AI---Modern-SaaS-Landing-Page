import React, { useState, useEffect } from 'react';
import LandingPage from "./LandingPage";
import { Brain, Sparkles } from 'lucide-react';

function App() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Simulate loading progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);

    // Complete loading after progress reaches 100
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        setLoading(false);
      }, 800);
    }, 2500);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timer);
    };
  }, []);

  if (loading) {
    return (
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 transition-opacity duration-800 ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Animated Background Blobs */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl animate-blob"></div>
          <div className="absolute top-1/3 -right-20 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-20 left-1/3 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        {/* Main Loading Content */}
        <div className="relative z-10 flex flex-col items-center space-y-8 px-4">
          {/* Logo Animation */}
          <div className="relative">
            {/* Outer Ring */}
            <div className="absolute inset-0 w-32 h-32 border-4 border-purple-500/30 rounded-full animate-ping"></div>
            
            {/* Middle Ring */}
            <div className="absolute inset-2 w-28 h-28 border-4 border-pink-500/40 rounded-full animate-spin-slow"></div>
            
            {/* Inner Circle with Icon */}
            <div className="relative w-32 h-32 bg-gradient-to-br from-purple-600 to-pink-600 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/50 animate-pulse-slow">
              <Brain className="w-16 h-16 text-white animate-float" />
              
              {/* Sparkles */}
              <Sparkles className="absolute top-2 right-2 w-6 h-6 text-yellow-300 animate-ping" />
              <Sparkles className="absolute bottom-2 left-2 w-4 h-4 text-cyan-300 animate-ping animation-delay-1000" />
            </div>
          </div>

          {/* Brand Name */}
          <div className="text-center space-y-2">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              NeuralAI
            </h1>
            <p className="text-slate-400 text-lg animate-pulse">Powering the future with AI</p>
          </div>

          {/* Progress Bar */}
          <div className="w-full max-w-md space-y-3">
            <div className="relative h-2 bg-slate-800/50 rounded-full overflow-hidden backdrop-blur-sm border border-slate-700/50">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 rounded-full transition-all duration-300 ease-out animate-gradient bg-[length:200%_auto]"
                style={{ width: `${Math.min(progress, 100)}%` }}
              >
                {/* Shimmer Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              </div>
            </div>
            
            {/* Percentage */}
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-500">Loading experience...</span>
              <span className="text-purple-400 font-semibold tabular-nums">
                {Math.min(Math.round(progress), 100)}%
              </span>
            </div>
          </div>

          {/* Loading Messages */}
          <div className="text-center space-y-1 min-h-[3rem]">
            {progress < 33 && (
              <p className="text-slate-400 animate-fade-in">Initializing AI engine...</p>
            )}
            {progress >= 33 && progress < 66 && (
              <p className="text-slate-400 animate-fade-in">Loading neural networks...</p>
            )}
            {progress >= 66 && progress < 100 && (
              <p className="text-slate-400 animate-fade-in">Preparing your experience...</p>
            )}
            {progress >= 100 && (
              <p className="text-green-400 animate-fade-in font-semibold">Ready to launch! 🚀</p>
            )}
          </div>
        </div>

        {/* CSS Animations */}
        <style jsx>{`
          @keyframes blob {
            0%, 100% { transform: translate(0, 0) scale(1); }
            33% { transform: translate(30px, -50px) scale(1.1); }
            66% { transform: translate(-20px, 20px) scale(0.9); }
          }
          
          @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          
          @keyframes pulse-slow {
            0%, 100% { transform: scale(1); opacity: 1; }
            50% { transform: scale(1.05); opacity: 0.8; }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-10px); }
          }
          
          @keyframes gradient {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
          }
          
          @keyframes shimmer {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          .animate-blob {
            animation: blob 7s infinite;
          }
          
          .animation-delay-2000 {
            animation-delay: 2s;
          }
          
          .animation-delay-4000 {
            animation-delay: 4s;
          }
          
          .animation-delay-1000 {
            animation-delay: 1s;
          }
          
          .animate-spin-slow {
            animation: spin-slow 3s linear infinite;
          }
          
          .animate-pulse-slow {
            animation: pulse-slow 2s ease-in-out infinite;
          }
          
          .animate-float {
            animation: float 3s ease-in-out infinite;
          }
          
          .animate-gradient {
            animation: gradient 3s ease infinite;
          }
          
          .animate-shimmer {
            animation: shimmer 2s infinite;
          }
          
          .animate-fade-in {
            animation: fade-in 0.5s ease-out;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className='w-full min-h-screen'>
      <LandingPage />
    </div>
  );
}

export default App;