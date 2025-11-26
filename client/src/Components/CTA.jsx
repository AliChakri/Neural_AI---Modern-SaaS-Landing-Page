import { ArrowRight } from 'lucide-react'
import React from 'react'

const CTA = ({ isDark }) => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Ready to <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Transform</span> Your Business?
          </h2>
          <p className={`text-xl mb-12 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Join thousands of companies already using NeuralAI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group px-10 py-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold text-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2">
              <span>Start Your Free Trial</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className={`px-10 py-5 ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-purple-50'} rounded-xl font-semibold text-lg border ${isDark ? 'border-slate-700' : 'border-purple-200'} transition-all duration-300 hover:scale-105`}>
              Contact Sales
            </button>
          </div>
        </div>
      </section>
  )
}

export default CTA