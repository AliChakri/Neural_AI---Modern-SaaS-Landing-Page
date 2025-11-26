
import React from 'react';
import { Code, Smartphone, Globe, Database, Cloud, Cpu } from 'lucide-react';

const Integrations = ({ isDark }) => {
  const integrations = [
    { icon: Code, name: 'REST API', color: 'text-blue-400' },
    { icon: Smartphone, name: 'Mobile SDKs', color: 'text-green-400' },
    { icon: Globe, name: 'Webhooks', color: 'text-purple-400' },
    { icon: Database, name: 'Databases', color: 'text-orange-400' },
    { icon: Cloud, name: 'Cloud Storage', color: 'text-cyan-400' },
    { icon: Cpu, name: 'IoT Devices', color: 'text-pink-400' },
  ];

  const partners = [
    'Stripe', 'Shopify', 'Salesforce', 'Slack', 'Google', 'Microsoft', 'AWS', 'Notion'
  ];

  return (
    <section className={`py-20 px-4 sm:px-6 lg:px-8 ${isDark ? 'bg-slate-900/30' : 'bg-white/50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Integrations & Partners
            </span>
          </h2>
          <p className={`text-xl ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
            Connect with your favorite tools
          </p>
        </div>

        {/* Integration Types */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mb-16">
          {integrations.map((integration, index) => (
            <div
              key={index}
              className={`${isDark ? 'bg-slate-900/50 border-slate-800 hover:border-purple-500/50' : 'bg-white border-purple-100 hover:border-purple-300'} border rounded-2xl p-6 text-center transition-all duration-300 hover:scale-105 hover:shadow-xl backdrop-blur-sm group`}
            >
              <integration.icon className={`w-12 h-12 ${integration.color} mx-auto mb-3 group-hover:scale-110 transition-transform`} />
              <p className="font-semibold text-sm">{integration.name}</p>
            </div>
          ))}
        </div>

        {/* Partner Logos */}
        <div className={`${isDark ? 'bg-slate-900/30 border-slate-800' : 'bg-purple-50 border-purple-100'} border rounded-3xl p-12`}>
          <p className={`text-center text-sm font-semibold mb-8 ${isDark ? 'text-slate-400' : 'text-slate-600'} uppercase tracking-wider`}>
            Trusted by Leading Companies
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
            {partners.map((partner, index) => (
              <div
                key={index}
                className={`${isDark ? 'bg-slate-800/50 hover:bg-slate-800' : 'bg-white hover:bg-purple-100'} rounded-xl p-4 text-center font-bold transition-all duration-300 hover:scale-110 cursor-pointer`}
              >
                {partner}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Integrations;