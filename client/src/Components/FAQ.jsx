import { ChevronDown, HelpCircle, Search, Mail, MessageCircle, Phone, Sparkles } from 'lucide-react';
import React, { useState } from 'react';

const FAQ = ({ isDark }) => {
  const [openFaq, setOpenFaq] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All', icon: HelpCircle },
    { id: 'general', name: 'General', icon: Sparkles },
    { id: 'billing', name: 'Billing', icon: Mail },
    { id: 'technical', name: 'Technical', icon: MessageCircle },
  ];

  const faqs = [
    {
      category: 'technical',
      q: 'How does the AI technology work?',
      a: 'Our AI uses state-of-the-art neural networks trained on billions of data points to provide accurate predictions and insights in real-time. It employs advanced machine learning algorithms including deep learning, natural language processing, and computer vision.',
      featured: true,
    },
    {
      category: 'billing',
      q: 'Can I cancel my subscription anytime?',
      a: 'Yes! You can cancel your subscription at any time with no questions asked. Your data will remain accessible for 30 days after cancellation, giving you plenty of time to export if needed.',
      featured: true,
    },
    {
      category: 'general',
      q: 'Do you offer a free trial?',
      a: 'Absolutely! All new users get a 14-day free trial with full access to Pro features. No credit card required. You can explore all features and decide if it\'s right for you.',
      featured: true,
    },
    {
      category: 'general',
      q: 'What kind of support do you provide?',
      a: 'We offer 24/7 email support for all plans, with priority support for Pro users and dedicated support for Enterprise customers. Enterprise customers also get a dedicated account manager.',
      featured: false,
    },
    {
      category: 'technical',
      q: 'How secure is my data?',
      a: 'Your data security is our top priority. We use bank-level encryption (AES-256), are SOC 2 certified, and comply with GDPR and CCPA regulations. All data is encrypted both in transit and at rest.',
      featured: false,
    },
    {
      category: 'billing',
      q: 'What payment methods do you accept?',
      a: 'We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and wire transfers for Enterprise customers. All payments are processed securely through Stripe.',
      featured: false,
    },
    {
      category: 'technical',
      q: 'Can I integrate with my existing tools?',
      a: 'Yes! We offer integrations with over 100+ popular tools including Slack, Salesforce, Google Workspace, Microsoft 365, and more. We also provide a comprehensive REST API for custom integrations.',
      featured: false,
    },
    {
      category: 'general',
      q: 'Do you offer training or onboarding?',
      a: 'Yes! All Pro and Enterprise customers receive comprehensive onboarding. We provide video tutorials, documentation, live training sessions, and dedicated support to ensure your success.',
      featured: false,
    },
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.q.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         faq.a.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const contactOptions = [
    { icon: Mail, label: 'Email Support', value: 'support@neuralai.com', color: 'from-blue-500 to-cyan-500' },
    { icon: MessageCircle, label: 'Live Chat', value: 'Available 24/7', color: 'from-purple-500 to-pink-500' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <section id="faq" className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${isDark ? 'rgba(139, 92, 246, 0.15)' : 'rgba(139, 92, 246, 0.1)'} 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm">
            <HelpCircle className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-semibold text-purple-400">Help Center</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
              Frequently Asked Questions
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-2xl mx-auto`}>
            Everything you need to know about our platform and services
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full pl-12 pr-4 py-4 rounded-2xl border-2 ${
                isDark 
                  ? 'bg-slate-900/50 border-slate-800 focus:border-purple-500 text-white placeholder-slate-500' 
                  : 'bg-white border-purple-100 focus:border-purple-400 text-slate-900 placeholder-slate-400'
              } backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-purple-500/20 text-lg`}
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/50 scale-105'
                  : isDark
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-purple-50 text-slate-700 hover:bg-purple-100'
              }`}
            >
              <category.icon className="w-5 h-5" />
              <span>{category.name}</span>
            </button>
          ))}
        </div>

        {/* FAQ List */}
        <div className="space-y-4 mb-16">
          {filteredFaqs.length === 0 ? (
            <div className={`text-center py-12 ${isDark ? 'bg-slate-900/30' : 'bg-purple-50/50'} rounded-3xl`}>
              <Search className={`w-16 h-16 mx-auto mb-4 ${isDark ? 'text-slate-600' : 'text-slate-400'}`} />
              <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                No results found. Try a different search term.
              </p>
            </div>
          ) : (
            filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className={`group relative ${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-purple-100'} border-2 rounded-2xl overflow-hidden backdrop-blur-sm transition-all duration-300 ${
                  openFaq === index ? (isDark ? 'border-purple-500 shadow-xl shadow-purple-500/20' : 'border-purple-400 shadow-xl shadow-purple-200') : 'hover:border-purple-500/50'
                }`}
              >
                {/* Featured Badge */}
                {faq.featured && (
                  <div className="absolute top-4 right-4">
                    <div className="px-3 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold">
                      Popular
                    </div>
                  </div>
                )}

                {/* Question Button */}
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-6 flex items-start justify-between text-left transition-colors group-hover:bg-purple-500/5"
                >
                  <span className="font-bold text-lg pr-12 flex-1">{faq.q}</span>
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center ${
                    openFaq === index 
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500' 
                      : isDark ? 'bg-slate-800' : 'bg-purple-100'
                  } transition-all duration-300`}>
                    <ChevronDown 
                      className={`w-6 h-6 transition-transform duration-300 ${
                        openFaq === index ? 'rotate-180 text-white' : 'text-purple-400'
                      }`} 
                    />
                  </div>
                </button>

                {/* Answer */}
                {openFaq === index && (
                  <div className={`px-6 pb-6 animate-fade-in`}>
                    <div className={`pt-4 border-t ${isDark ? 'border-slate-800' : 'border-purple-100'}`}>
                      <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed text-base`}>
                        {faq.a}
                      </p>
                    </div>
                  </div>
                )}

                {/* Gradient Border Effect */}
                {openFaq === index && (
                  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-500 to-pink-500 blur-xl opacity-20"></div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Contact Section */}
        <div className={`${isDark ? 'bg-gradient-to-br from-slate-900/50 to-slate-800/50 border-slate-800' : 'bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200'} border-2 rounded-3xl p-8 md:p-12 text-center backdrop-blur-sm`}>
          <h3 className="text-3xl font-bold mb-4">Still have questions?</h3>
          <p className={`text-lg ${isDark ? 'text-slate-400' : 'text-slate-600'} mb-8 max-w-2xl mx-auto`}>
            Can't find the answer you're looking for? Our support team is here to help.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {contactOptions.map((option, index) => (
              <div
                key={index}
                className={`${isDark ? 'bg-slate-900/50 hover:bg-slate-900' : 'bg-white hover:bg-purple-50'} border ${isDark ? 'border-slate-800' : 'border-purple-100'} rounded-2xl p-6 transition-all duration-300 hover:scale-105 cursor-pointer group`}
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${option.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  <option.icon className="w-7 h-7 text-white" />
                </div>
                <div className="font-bold text-lg mb-2">{option.label}</div>
                <div className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                  {option.value}
                </div>
              </div>
            ))}
          </div>

          <button className="group px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105">
            <span className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>Contact Support Team</span>
              <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform rotate-[-90deg]" />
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
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-gradient { animation: gradient 3s ease infinite; }
        .animate-fade-in { animation: fade-in 0.4s ease-out; }
      `}</style>
    </section>
  );
};

export default FAQ;
          