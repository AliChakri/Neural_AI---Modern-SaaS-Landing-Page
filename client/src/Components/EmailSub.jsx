
import { Mail } from 'lucide-react';
import React, { useState } from 'react'

const EmailSub = ({ isDark }) => {

const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className={`${isDark ? 'bg-gradient-to-br from-purple-900/50 to-pink-900/50' : 'bg-gradient-to-br from-purple-100 to-pink-100'} p-12 rounded-3xl border ${isDark ? 'border-purple-500/50' : 'border-purple-200'} backdrop-blur-sm text-center`}>
            <Mail className="w-16 h-16 mx-auto mb-6 text-purple-400" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay in the Loop</h2>
            <p className={`text-lg mb-8 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
              Get the latest updates, tips, and exclusive offers delivered to your inbox
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className={`flex-1 px-6 py-4 rounded-xl ${isDark ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-500' : 'bg-white border-purple-200 text-slate-900 placeholder-slate-400'} border focus:outline-none focus:border-purple-500 transition-colors`}
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>
  )
}

export default EmailSub