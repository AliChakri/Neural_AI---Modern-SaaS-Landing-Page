
import React from 'react';
import { Check, X } from 'lucide-react';

const WhyChooseUs = ({ isDark }) => {
  const comparison = [
    { feature: 'AI-Powered Automation', us: true, others: false },
    { feature: 'Real-time Analytics', us: true, others: true },
    { feature: '24/7 Support', us: true, others: false },
    { feature: 'Custom Integrations', us: true, others: false },
    { feature: 'Free Trial', us: true, others: true },
    { feature: 'No Credit Card Required', us: true, others: false },
    { feature: 'Unlimited Team Members', us: true, others: false },
    { feature: 'API Access', us: true, others: true },
    { feature: 'White Label Options', us: true, others: false },
    { feature: 'Dedicated Account Manager', us: true, others: false },
  ];

  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/30' : 'bg-purple-50/50'}`}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Why Choose Us
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            See how we compare to the competition
          </p>
        </div>

        <div className={`${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-purple-100'} border rounded-3xl overflow-hidden backdrop-blur-sm shadow-xl`}>
          <div className="grid grid-cols-3 gap-4 p-6 border-b border-slate-800">
            <div></div>
            <div className="text-center">
              <div className="inline-block px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-bold text-lg">
                NeuralAI
              </div>
            </div>
            <div className={`text-center font-semibold ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Others
            </div>
          </div>

          {comparison.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-3 gap-4 p-6 ${index !== comparison.length - 1 ? `border-b ${isDark ? 'border-slate-800' : 'border-purple-100'}` : ''} hover:bg-purple-500/5 transition-colors`}
            >
              <div className="font-medium">{item.feature}</div>
              <div className="flex justify-center">
                {item.us ? (
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-400" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <X className="w-6 h-6 text-red-400" />
                  </div>
                )}
              </div>
              <div className="flex justify-center">
                {item.others ? (
                  <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Check className="w-6 h-6 text-green-400" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center">
                    <X className="w-6 h-6 text-red-400" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button className="px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
            Get Started Today
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;