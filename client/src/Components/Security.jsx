
import React from 'react';
import { Shield, Lock, Eye, FileCheck, Server, Award } from 'lucide-react';

const Security = ({ isDark }) => {
  const features = [
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Bank-level encryption and security protocols',
    },
    {
      icon: Lock,
      title: 'Data Privacy',
      description: 'GDPR & CCPA compliant with full data control',
    },
    {
      icon: Eye,
      title: 'Transparent Operations',
      description: 'Full audit logs and activity monitoring',
    },
    {
      icon: FileCheck,
      title: 'SOC 2 Certified',
      description: 'Independently verified security standards',
    },
    {
      icon: Server,
      title: '99.9% Uptime',
      description: 'Redundant infrastructure and backups',
    },
    {
      icon: Award,
      title: 'ISO 27001',
      description: 'International security management certified',
    },
  ];

  const certifications = ['SOC 2', 'ISO 27001', 'GDPR', 'HIPAA', 'PCI DSS'];

  return (
    <section id='security' className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 mb-6">
            <Shield className="w-5 h-5 text-green-400" />
            <span className="text-sm font-semibold text-green-400">Enterprise-Grade Security</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Your Data is Safe
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'} max-w-3xl mx-auto`}>
            We take security seriously with industry-leading practices and certifications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`${isDark ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-purple-100'} border rounded-2xl p-8 transition-all duration-300 hover:scale-105 hover:shadow-xl backdrop-blur-sm group`}
            >
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className={isDark ? 'text-slate-400' : 'text-slate-600'}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Certifications */}
        <div className={`${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-purple-50 border-purple-100'} border rounded-3xl p-12 text-center`}>
          <h3 className="text-2xl font-bold mb-8">Certified & Compliant</h3>
          <div className="flex flex-wrap justify-center gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className={`${isDark ? 'bg-slate-800' : 'bg-white'} px-8 py-4 rounded-xl font-bold text-lg border-2 ${isDark ? 'border-slate-700' : 'border-purple-200'} hover:scale-110 transition-transform cursor-pointer`}
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Security;