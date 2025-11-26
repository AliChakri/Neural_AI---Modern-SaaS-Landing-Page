import React, { useState, useEffect } from 'react';
import { Upload, Brain, Zap, Check, ArrowRight, Sparkles, Play, Clock } from 'lucide-react';

const HowItWorks = ({ isDark }) => {
  const [activeStep, setActiveStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
      setProgress(0);
    }, 4000);

    const progressInterval = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 2.5));
    }, 100);

    return () => {
      clearInterval(interval);
      clearInterval(progressInterval);
    };
  }, []);

  const steps = [
    {
      icon: Upload,
      title: 'Connect Your Data',
      description: 'Integrate with your existing tools in minutes with our simple API or pre-built connectors.',
      color: 'from-blue-500 to-cyan-500',
      features: ['One-click integration', 'Pre-built connectors', 'Secure API'],
      time: '2 minutes',
    },
    {
      icon: Brain,
      title: 'AI Processes Everything',
      description: 'Our advanced AI analyzes your data in real-time and learns from patterns automatically.',
      color: 'from-purple-500 to-pink-500',
      features: ['Real-time analysis', 'Pattern recognition', 'Auto-learning'],
      time: 'Instant',
    },
    {
      icon: Zap,
      title: 'Get Instant Insights',
      description: 'Receive actionable insights and automated recommendations to optimize your workflow.',
      color: 'from-orange-500 to-red-500',
      features: ['Smart recommendations', 'Visual dashboards', 'Custom alerts'],
      time: 'Real-time',
    },
    {
      icon: Check,
      title: 'Scale & Grow',
      description: 'Watch your productivity soar as our AI continuously improves and adapts to your needs.',
      color: 'from-green-500 to-emerald-500',
      features: ['Auto-optimization', 'Continuous learning', 'Performance tracking'],
      time: 'Ongoing',
    },
  ];

  return (
    <section id='resources' className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
            <Play className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Simple Process</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              How It Works
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Get started in minutes, not hours. Our streamlined process makes AI accessible to everyone.
          </p>
        </div>

        {/* Desktop View - Timeline */}
        <div className="hidden lg:block mb-20">
          <div className="relative">
            {/* Animated Connection Line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-slate-800 to-slate-800"></div>
            <div 
              className="absolute top-24 left-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 via-orange-500 to-green-500 transition-all duration-1000"
              style={{ width: `${(activeStep + 1) * 25}%` }}
            ></div>

            <div className="grid grid-cols-4 gap-4">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`relative transition-all duration-500 cursor-pointer ${
                    index <= activeStep ? 'opacity-100' : 'opacity-40'
                  }`}
                  onClick={() => setActiveStep(index)}
                >
                  {/* Step Card */}
                  <div className={`relative ${isDark ? 'bg-slate-900/50' : 'bg-white'} border ${
                    index === activeStep 
                      ? `border-2 ${isDark ? 'border-purple-500' : 'border-purple-400'} shadow-2xl ${isDark ? 'shadow-purple-500/30' : 'shadow-purple-200'}` 
                      : isDark ? 'border-slate-800' : 'border-purple-100'
                  } rounded-3xl p-6 backdrop-blur-sm transition-all duration-500 hover:scale-105`}>
                    {/* Glow Effect */}
                    {index === activeStep && (
                      <div className={`absolute -inset-1 bg-gradient-to-r ${step.color} rounded-3xl blur-xl opacity-30 animate-pulse`}></div>
                    )}

                    <div className="relative z-10 space-y-4">
                      {/* Number Badge */}
                      <div className="relative">
                        <div className={`absolute -top-10 -left-6 w-14 h-14 bg-gradient-to-r ${step.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg ${
                          index === activeStep ? 'animate-bounce' : ''
                        }`}>
                          {index + 1}
                        </div>

                        {/* Time Badge */}
                        <div className={`absolute -top-8 -right-2 flex items-center space-x-1 px-3 py-1 rounded-full ${isDark ? 'bg-slate-800' : 'bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'}`}>
                          <Clock className="w-3 h-3 text-purple-400" />
                          <span className="text-xs font-semibold text-purple-400">{step.time}</span>
                        </div>
                      </div>

                      {/* Icon */}
                      <div className="pt-8">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center mx-auto mb-4 ${
                          index === activeStep ? 'animate-pulse-slow' : ''
                        }`}>
                          <step.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="space-y-3">
                        <h3 className="text-xl font-bold text-center">{step.title}</h3>
                        <p className={`text-sm text-center ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                          {step.description}
                        </p>

                        {/* Features List */}
                        {index === activeStep && (
                          <ul className="space-y-2 pt-2 animate-fade-in">
                            {step.features.map((feature, i) => (
                              <li key={i} className="flex items-center space-x-2 text-sm">
                                <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}></div>
                                <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Progress Indicator */}
            <div className="flex justify-center items-center space-x-3 mt-12">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`transition-all duration-300 ${
                    index === activeStep 
                      ? 'w-12 h-3 bg-gradient-to-r from-purple-500 to-pink-500' 
                      : `w-3 h-3 ${isDark ? 'bg-slate-700' : 'bg-purple-200'}`
                  } rounded-full`}
                ></button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile View - Stacked Cards */}
        <div className="lg:hidden space-y-6">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`relative ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-purple-100'} border rounded-3xl p-8 backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl`}
            >
              {/* Background Gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 hover:opacity-5 transition-opacity rounded-3xl`}></div>

              <div className="relative z-10 space-y-4">
                <div className="flex items-start justify-between">
                  <div className={`w-12 h-12 bg-gradient-to-r ${step.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {index + 1}
                  </div>
                  <div className={`flex items-center space-x-1 px-3 py-1 rounded-full ${isDark ? 'bg-slate-800' : 'bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'}`}>
                    <Clock className="w-3 h-3 text-purple-400" />
                    <span className="text-xs font-semibold text-purple-400">{step.time}</span>
                  </div>
                </div>

                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${step.color} flex items-center justify-center`}>
                  <step.icon className="w-8 h-8 text-white" />
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-2">
                  {step.features.map((feature, i) => (
                    <li key={i} className="flex items-center space-x-2 text-sm">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${step.color}`}></div>
                      <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="group px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
            <span className="flex items-center space-x-2">
              <span>Start Your Journey</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-pulse-slow { animation: pulse-slow 3s ease-in-out infinite; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
      `}</style>
    </section>
  );
};

export default HowItWorks;