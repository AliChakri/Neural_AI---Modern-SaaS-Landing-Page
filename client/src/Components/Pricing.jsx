import { Check, ArrowRight, Star, Crown, Zap as ZapIcon, Users, X, Shield } from 'lucide-react';
import React, { useState } from 'react';

const Pricing = ({ isDark }) => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [hoveredPlan, setHoveredPlan] = useState(null);

  const pricingPlans = [
    {
      name: 'Starter',
      icon: ZapIcon,
      price: isAnnual ? '24' : '29',
      originalPrice: isAnnual ? '29' : null,
      description: 'Perfect for small teams and startups',
      features: [
        { text: '10,000 API calls/mo', included: true },
        { text: 'Basic analytics dashboard', included: true },
        { text: 'Email support (48h)', included: true },
        { text: '1 team member', included: true },
        { text: 'Community access', included: true },
        { text: 'Advanced analytics', included: false },
        { text: 'Priority support', included: false },
      ],
      popular: false,
      gradient: 'from-blue-500 to-cyan-500',
      delay: '0s',
    },
    {
      name: 'Pro',
      icon: Crown,
      price: isAnnual ? '79' : '99',
      originalPrice: isAnnual ? '99' : null,
      description: 'For growing businesses that need more',
      features: [
        { text: '100,000 API calls/mo', included: true },
        { text: 'Advanced analytics & insights', included: true },
        { text: 'Priority support (4h)', included: true },
        { text: '5 team members', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Advanced AI models', included: true },
        { text: 'Webhook support', included: true },
        { text: 'White-label options', included: true },
      ],
      popular: true,
      gradient: 'from-purple-500 to-pink-500',
      delay: '0.1s',
    },
    {
      name: 'Enterprise',
      icon: Users,
      price: 'Custom',
      description: 'Tailored solutions for large organizations',
      features: [
        { text: 'Unlimited API calls', included: true },
        { text: 'Custom analytics dashboard', included: true },
        { text: '24/7 dedicated support', included: true },
        { text: 'Unlimited team members', included: true },
        { text: 'SLA guarantee (99.99%)', included: true },
        { text: 'Custom development', included: true },
        { text: 'On-premise deployment', included: true },
        { text: 'Dedicated account manager', included: true },
      ],
      popular: false,
      gradient: 'from-orange-500 to-red-500',
      delay: '0.2s',
    },
  ];

  return (
    <section id="pricing" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className={`absolute top-0 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-blob`}></div>
        <div className={`absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-blob animation-delay-2000`}></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 space-y-6">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
            <Star className="w-4 h-4 text-purple-400 fill-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Transparent Pricing</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Choose Your Plan
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Simple, transparent pricing that grows with you. No hidden fees.
          </p>

          {/* Annual Toggle */}
          <div className="flex items-center justify-center space-x-4 pt-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-purple-400' : isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isAnnual ? 'bg-gradient-to-r from-purple-500 to-pink-500' : isDark ? 'bg-slate-700' : 'bg-slate-300'}`}
            >
              <div className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full shadow-lg transition-transform duration-300 ${isAnnual ? 'translate-x-8' : 'translate-x-0'}`}></div>
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-purple-400' : isDark ? 'text-slate-500' : 'text-slate-400'}`}>
              Annual
            </span>
            {isAnnual && (
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold animate-fade-in">
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-6">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className="relative group"
              onMouseEnter={() => setHoveredPlan(index)}
              onMouseLeave={() => setHoveredPlan(null)}
              style={{ animationDelay: plan.delay }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-20">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg animate-pulse"></div>
                    <div className="relative px-6 py-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-sm font-bold shadow-xl flex items-center space-x-2">
                      <Star className="w-4 h-4 fill-white" />
                      <span>Most Popular</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Card */}
              <div className={`relative h-full p-8 rounded-3xl transition-all duration-500 overflow-hidden ${
                plan.popular 
                  ? `${isDark ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-white to-purple-50'} border-2 ${isDark ? 'border-purple-500' : 'border-purple-300'} shadow-2xl ${isDark ? 'shadow-purple-500/30' : 'shadow-purple-200'} scale-105 md:scale-110`
                  : `${isDark ? 'bg-slate-900/50' : 'bg-white'} border ${isDark ? 'border-slate-800' : 'border-purple-100'} hover:scale-105`
              } backdrop-blur-sm`}>
                {/* Animated Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                {/* Glow Effect */}
                {hoveredPlan === index && (
                  <div className={`absolute -inset-1 bg-gradient-to-r ${plan.gradient} rounded-3xl blur-2xl opacity-20 animate-pulse`}></div>
                )}

                {/* Content */}
                <div className="relative z-10 space-y-6">
                  {/* Icon & Name */}
                  <div className="space-y-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg`}>
                      <plan.icon className="w-7 h-7 text-white" />
                    </div>
                    
                    <div>
                      <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                      <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {plan.description}
                      </p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <div className="flex items-baseline space-x-2">
                      {plan.price === 'Custom' ? (
                        <span className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                          Custom
                        </span>
                      ) : (
                        <>
                          <span className="text-5xl font-bold">${plan.price}</span>
                          <span className={isDark ? 'text-slate-400' : 'text-slate-600'}>/month</span>
                        </>
                      )}
                    </div>
                    {plan.originalPrice && (
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm line-through ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                          ${plan.originalPrice}
                        </span>
                        <span className="text-sm font-semibold text-green-400">Save {Math.round((1 - plan.price / plan.originalPrice) * 100)}%</span>
                      </div>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 py-6">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start space-x-3">
                        {feature.included ? (
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center mt-0.5">
                            <Check className="w-3 h-3 text-green-400" />
                          </div>
                        ) : (
                          <div className="flex-shrink-0 w-5 h-5 rounded-full bg-slate-500/20 flex items-center justify-center mt-0.5">
                            <X className="w-3 h-3 text-slate-500" />
                          </div>
                        )}
                        <span className={`text-sm ${feature.included ? (isDark ? 'text-slate-300' : 'text-slate-700') : (isDark ? 'text-slate-500' : 'text-slate-400')}`}>
                          {feature.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className={`group/btn w-full py-4 rounded-xl font-semibold transition-all duration-300 relative overflow-hidden ${
                    plan.popular
                      ? `bg-gradient-to-r ${plan.gradient} hover:shadow-2xl hover:shadow-purple-500/50 hover:scale-105`
                      : `${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-purple-100 hover:bg-purple-200'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} hover:scale-105`
                  }`}>
                    <div className="relative z-10 flex items-center justify-center space-x-2">
                      <span>{plan.price === 'Custom' ? 'Contact Sales' : 'Get Started'}</span>
                      <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                    </div>
                    {/* Button shine effect */}
                    <div className="absolute inset-0 -translate-x-full group-hover/btn:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700"></div>
                  </button>
                </div>

                {/* Corner Decoration */}
                <div className={`absolute -bottom-8 -right-8 w-32 h-32 bg-gradient-to-br ${plan.gradient} opacity-0 group-hover:opacity-10 blur-2xl transition-opacity duration-500`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Money Back Guarantee */}
        <div className="text-center mt-12">
          <div className={`inline-flex items-center space-x-3 px-6 py-3 rounded-full ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-purple-100'} border backdrop-blur-sm`}>
            <Shield className="w-5 h-5 text-green-400" />
            <span className={`text-sm font-semibold ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              30-day money-back guarantee • No credit card required
            </span>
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
        
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.8); }
          to { opacity: 1; transform: scale(1); }
        }
        
        .animate-blob { animation: blob 7s infinite; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-fade-in { animation: fade-in 0.3s ease-out; }
      `}</style>
    </section>
  );
};

export default Pricing;