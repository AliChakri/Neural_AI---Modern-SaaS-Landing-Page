import { Sparkles, Mail, MapPin, Phone, Twitter, Linkedin, Github, Instagram, Youtube, Facebook, ArrowRight, Heart, ExternalLink, Send } from 'lucide-react';
import React, { useState } from 'react';

const Footer = ({ isDark }) => {
  const [email, setEmail] = useState('');
  const [hoveredSocial, setHoveredSocial] = useState(null);

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Thanks for subscribing with ${email}!`);
    setEmail('');
  };

  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Features', href: '#features', badge: null },
        { name: 'Pricing', href: '#pricing', badge: null },
        { name: 'API Docs', href: '#', badge: 'New' },
        { name: 'Integrations', href: '#', badge: null },
        { name: 'Changelog', href: '#', badge: null },
        { name: 'Roadmap', href: '#', badge: 'Hot' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', href: '#', badge: null },
        { name: 'Blog', href: '#', badge: null },
        { name: 'Careers', href: '#', badge: '3 Open' },
        { name: 'Press Kit', href: '#', badge: null },
        { name: 'Contact', href: '#', badge: null },
        { name: 'Partners', href: '#', badge: null },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Documentation', href: '#', badge: null },
        { name: 'Help Center', href: '#', badge: null },
        { name: 'Community', href: '#', badge: null },
        { name: 'Tutorials', href: '#', badge: null },
        { name: 'Webinars', href: '#', badge: null },
        { name: 'API Status', href: '#', badge: null },
      ],
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', href: '#', badge: null },
        { name: 'Terms of Service', href: '#', badge: null },
        { name: 'Cookie Policy', href: '#', badge: null },
        { name: 'Security', href: '#', badge: null },
        { name: 'Compliance', href: '#', badge: null },
        { name: 'GDPR', href: '#', badge: null },
      ],
    },
  ];

  const socialLinks = [
    { icon: Twitter, name: 'Twitter', href: '#', color: 'hover:text-blue-400', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Linkedin, name: 'LinkedIn', href: '#', color: 'hover:text-blue-600', gradient: 'from-blue-600 to-blue-400' },
    { icon: Github, name: 'GitHub', href: '#', color: 'hover:text-slate-400', gradient: 'from-slate-600 to-slate-400' },
    { icon: Instagram, name: 'Instagram', href: '#', color: 'hover:text-pink-500', gradient: 'from-purple-500 to-pink-500' },
    { icon: Youtube, name: 'YouTube', href: '#', color: 'hover:text-red-500', gradient: 'from-red-600 to-red-400' },
    { icon: Facebook, name: 'Facebook', href: '#', color: 'hover:text-blue-500', gradient: 'from-blue-700 to-blue-500' },
  ];

  const contactInfo = [
    { icon: Mail, text: 'support@neuralai.com', href: 'mailto:support@neuralai.com' },
    { icon: Phone, text: '+1 (555) 123-4567', href: 'tel:+15551234567' },
    { icon: MapPin, text: 'Algiers, ALG', href: '#' },
  ];

  const awards = [
    { name: 'Best AI Tool 2024', icon: '🏆' },
    { name: 'SOC 2 Certified', icon: '✓' },
    { name: 'ISO 27001', icon: '✓' },
    { name: 'GDPR Compliant', icon: '✓' },
  ];

  return (
    <footer className={`relative ${isDark ? 'bg-slate-950' : 'bg-gradient-to-br from-purple-50 to-pink-50'} border-t ${isDark ? 'border-slate-800' : 'border-purple-200'} overflow-hidden`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, ${isDark ? 'rgba(139, 92, 246, 0.2)' : 'rgba(139, 92, 246, 0.15)'} 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}></div>
      </div>

      {/* Gradient Orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="relative z-10">


        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
            {/* Brand Column */}
            <div className="col-span-2 space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 group cursor-pointer">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"></div>
                    <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Sparkles className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      NeuralAI
                    </span>
                    <div className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
                      AI-Powered Solutions
                    </div>
                  </div>
                </div>
                <p className={`${isDark ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>
                  Empowering businesses worldwide with cutting-edge artificial intelligence technology and innovation.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-3">
                {contactInfo.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.href}
                    className={`flex items-center space-x-3 ${isDark ? 'text-slate-400 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'} transition-colors group`}
                  >
                    <div className={`w-8 h-8 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-purple-100'} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <contact.icon className="w-4 h-4" />
                    </div>
                    <span className="text-sm">{contact.text}</span>
                  </a>
                ))}
              </div>

              {/* Awards */}
              <div className="flex flex-wrap gap-2">
                {awards.map((award, index) => (
                  <div
                    key={index}
                    className={`inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg ${isDark ? 'bg-slate-800/50 border-slate-700' : 'bg-white border-purple-200'} border text-xs font-semibold hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <span>{award.icon}</span>
                    <span>{award.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {footerLinks.map((section, index) => (
              <div key={index} className="space-y-4">
                <h4 className="font-bold text-lg mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href={link.href}
                        className={`flex items-center justify-between group ${isDark ? 'text-slate-400 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'} transition-colors`}
                      >
                        <span className="flex items-center space-x-2">
                          <span>{link.name}</span>
                          {link.badge && (
                            <span className="px-2 py-0.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-[10px] font-bold">
                              {link.badge}
                            </span>
                          )}
                        </span>
                        <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className={`border-t ${isDark ? 'border-slate-800' : 'border-purple-200'} pt-8 mb-8`}>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  onMouseEnter={() => setHoveredSocial(index)}
                  onMouseLeave={() => setHoveredSocial(null)}
                  className="relative group"
                >
                  <div className={`absolute inset-0 bg-gradient-to-r ${social.gradient} rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity`}></div>
                  <div className={`relative w-12 h-12 rounded-xl ${isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-purple-50'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg`}>
                    <social.icon className={`w-5 h-5 ${isDark ? 'text-slate-400' : 'text-slate-600'} ${social.color} transition-colors`} />
                  </div>
                  {/* Tooltip */}
                  {hoveredSocial === index && (
                    <div className={`absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-white'} border ${isDark ? 'border-slate-700' : 'border-purple-200'} text-sm font-semibold whitespace-nowrap shadow-xl animate-fade-in`}>
                      {social.name}
                    </div>
                  )}
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={`border-t ${isDark ? 'border-slate-800' : 'border-purple-200'} pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0`}>
            <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-600'} flex items-center space-x-2`}>
              <span>© 2025 NeuralAI. All rights reserved.</span>
              <span className="hidden md:inline">•</span>
              <span className="flex items-center space-x-1">
                <span>Made with</span>
                <Heart className="w-4 h-4 text-red-400 fill-red-400 animate-pulse" />
                <span>Algeries</span>
              </span>
            </p>

            <div className="flex items-center space-x-6">
              <a href="#" className={`text-sm ${isDark ? 'text-slate-400 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'} transition-colors`}>
                Privacy Policy
              </a>
              <span className={isDark ? 'text-slate-700' : 'text-slate-300'}>•</span>
              <a href="#" className={`text-sm ${isDark ? 'text-slate-400 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'} transition-colors`}>
                Terms of Service
              </a>
              <span className={isDark ? 'text-slate-700' : 'text-slate-300'}>•</span>
              <a href="#" className={`text-sm ${isDark ? 'text-slate-400 hover:text-purple-400' : 'text-slate-600 hover:text-purple-600'} transition-colors`}>
                Cookie Policy
              </a>
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </footer>
  );
};

export default Footer;