import React, { useState } from 'react';
import { ShoppingCart, Briefcase, GraduationCap, Heart, TrendingUp, Users, ArrowRight, Star, BarChart, Target } from 'lucide-react';

const UseCases = ({ isDark }) => {
  const [selectedCase, setSelectedCase] = useState(null);

  const useCases = [
    {
      icon: ShoppingCart,
      title: 'E-Commerce',
      description: 'Personalize shopping experiences and optimize inventory management with AI-driven insights.',
      gradient: 'from-orange-500 to-red-500',
      stats: '45% increase in sales',
      details: [
        'Smart product recommendations',
        'Dynamic pricing optimization',
        'Inventory forecasting',
        'Customer behavior analysis'
      ],
      company: 'Amazon',
      bgIcon: '🛒',
    },
    {
      icon: Briefcase,
      title: 'Enterprise',
      description: 'Streamline operations, automate workflows, and make data-driven decisions at scale.',
      gradient: 'from-blue-500 to-cyan-500',
      stats: '60% cost reduction',
      details: [
        'Process automation',
        'Workflow optimization',
        'Predictive analytics',
        'Resource allocation'
      ],
      company: 'Microsoft',
      bgIcon: '💼',
    },
    {
      icon: GraduationCap,
      title: 'Education',
      description: 'Create adaptive learning experiences and track student progress with intelligent analytics.',
      gradient: 'from-green-500 to-emerald-500',
      stats: '3x engagement boost',
      details: [
        'Personalized learning paths',
        'Progress tracking',
        'Performance analytics',
        'Content recommendations'
      ],
      company: 'Coursera',
      bgIcon: '🎓',
    },
    {
      icon: Heart,
      title: 'Healthcare',
      description: 'Improve patient care with predictive analytics and automated administrative tasks.',
      gradient: 'from-pink-500 to-rose-500',
      stats: '50% faster diagnoses',
      details: [
        'Diagnostic assistance',
        'Patient monitoring',
        'Treatment optimization',
        'Administrative automation'
      ],
      company: 'Mayo Clinic',
      bgIcon: '🏥',
    },
    {
      icon: TrendingUp,
      title: 'Marketing',
      description: 'Optimize campaigns, predict trends, and maximize ROI with AI-powered marketing tools.',
      gradient: 'from-purple-500 to-pink-500',
      stats: '200% ROI improvement',
      details: [
        'Campaign optimization',
        'Audience targeting',
        'Trend prediction',
        'Performance tracking'
      ],
      company: 'HubSpot',
      bgIcon: '📈',
    },
    {
      icon: Users,
      title: 'SaaS Products',
      description: 'Enhance user experience with intelligent features and reduce churn with predictive models.',
      gradient: 'from-indigo-500 to-purple-500',
      stats: '35% less churn',
      details: [
        'User behavior analysis',
        'Churn prediction',
        'Feature optimization',
        'Engagement tracking'
      ],
      company: 'Salesforce',
      bgIcon: '💻',
    },
  ];

  return (
    <section id='use-cases' className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(139, 92, 246, 0.1)'} 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      {/* Floating Orbs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-20 w-64 h-64 bg-pink-500/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
            <Target className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Industry Solutions</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Built for Every Industry
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Powerful AI solutions tailored to your specific industry needs
          </p>
        </div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {useCases.map((useCase, index) => (
            <div
              key={index}
              className="group relative"
              onMouseEnter={() => setSelectedCase(index)}
              onMouseLeave={() => setSelectedCase(null)}
            >
              {/* Card */}
              <div className={`relative h-full ${isDark ? 'bg-slate-900/50' : 'bg-white'} border ${
                selectedCase === index 
                  ? `border-2 ${isDark ? 'border-purple-500' : 'border-purple-400'} shadow-2xl ${isDark ? 'shadow-purple-500/30' : 'shadow-purple-300'}` 
                  : isDark ? 'border-slate-800' : 'border-purple-100'
              } rounded-3xl p-8 backdrop-blur-sm transition-all duration-500 hover:scale-105 overflow-hidden`}>
                
                {/* Animated Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                {/* Glow Effect */}
                {selectedCase === index && (
                  <div className={`absolute -inset-1 bg-gradient-to-r ${useCase.gradient} rounded-3xl blur-2xl opacity-30 animate-pulse`}></div>
                )}

                {/* Large Background Icon */}
                <div className="absolute top-4 right-4 text-8xl opacity-5 group-hover:scale-110 transition-transform duration-500">
                  {useCase.bgIcon}
                </div>

                <div className="relative z-10 space-y-6">
                  {/* Icon & Badge */}
                  <div className="flex items-start justify-between">
                    <div className="relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${useCase.gradient} rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity`}></div>
                      <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${useCase.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                        <useCase.icon className="w-8 h-8 text-white" />
                      </div>
                    </div>

                    {/* Company Badge */}
                    <div className={`px-3 py-1 rounded-full ${isDark ? 'bg-slate-800/50' : 'bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'} group-hover:scale-105 transition-transform`}>
                      {useCase.company}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all">
                      {useCase.title}
                    </h3>
                    <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>
                      {useCase.description}
                    </p>
                  </div>

                  {/* Details List - Shows on Hover */}
                  {selectedCase === index && (
                    <ul className="space-y-2 animate-fade-in">
                      {useCase.details.map((detail, i) => (
                        <li key={i} className="flex items-center space-x-2 text-sm">
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${useCase.gradient}`}></div>
                          <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Stats Badge */}
                  <div className="pt-4">
                    <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-gradient-to-r ${useCase.gradient} text-white text-sm font-bold shadow-lg group-hover:scale-110 transition-transform`}>
                      <BarChart className="w-4 h-4" />
                      <span>{useCase.stats}</span>
                    </div>
                  </div>

                  {/* Learn More Link */}
                  <div className="flex items-center space-x-2 text-purple-400 opacity-0 group-hover:opacity-100 transition-all duration-300 cursor-pointer pt-2">
                    <span className="text-sm font-semibold">View case study</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className={`absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br ${useCase.gradient} opacity-0 group-hover:opacity-20 blur-2xl transition-opacity duration-500`}></div>

                {/* Top Corner Stars */}
                <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`mt-16 ${isDark ? 'bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-slate-800' : 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200'} border rounded-3xl p-12 text-center backdrop-blur-sm`}>
          <h3 className="text-3xl font-bold mb-4">
            Don't see your industry?
          </h3>
          <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-8 max-w-2xl mx-auto`}>
            Our AI platform is flexible and can be customized for any industry. Let's discuss your unique needs.
          </p>
          <button className="group px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
            <span className="flex items-center space-x-2">
              <span>Talk to Our Team</span>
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
        
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-fade-in { animation: fade-in 0.5s ease-out; }
      `}</style>
    </section>
  );
};

export default UseCases;