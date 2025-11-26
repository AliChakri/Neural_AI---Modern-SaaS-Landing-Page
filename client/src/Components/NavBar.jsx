import { Menu, Moon, Sparkles, Sun, X, ChevronDown, Zap, Shield, Users, ArrowRight, ExternalLink } from 'lucide-react';
import React, { useState, useEffect } from 'react';

const NavBar = ({ isDark, setIsDark }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);

    useEffect(() => {
        const handleScroll = () => {
        setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => setIsDark(!isDark);

    const navLinks = [
        { 
        name: 'Features', 
        href: '#features',
        hasDropdown: true,
        dropdownItems: [
            { icon: Zap, name: 'AI Automation', desc: 'Automate your workflow', href: '#features' },
            { icon: Shield, name: 'Security', desc: 'Enterprise-grade protection', href: '#security' },
            // { icon: Users, name: 'Collaboration', desc: 'Work together seamlessly', href: '#team' },
        ]
        },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Use Cases', href: '#use-cases' },
        { name: 'Resources', href: '#resources' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-[99] transition-all duration-500 ${
        isScrolled 
            ? `${isDark ? 'bg-slate-900/95' : 'bg-white/95'} shadow-lg ${isDark ? 'shadow-purple-500/10' : 'shadow-purple-200/50'}` 
            : `${isDark ? 'bg-slate-900/80' : 'bg-white/80'}`
        } backdrop-blur-xl border-b ${isDark ? 'border-slate-800' : 'border-purple-100'}`}>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
            
            {/* Logo with Animation */}
            <div className="flex items-center space-x-3 group cursor-pointer">
                <div className="relative">
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity"></div>
                {/* Icon */}
                <div className={`relative w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg`}>
                    <Sparkles className="w-6 h-6 text-white animate-pulse-slow" />
                </div>
                </div>
                <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                    NeuralAI
                </span>
                <div className={`text-xs font-semibold ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                    Powered by AI
                </div>
                </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-1">
                {navLinks.map((link, index) => (
                <div 
                    key={index} 
                    className="relative group"
                    onMouseEnter={() => link.hasDropdown && setActiveDropdown(index)}
                    onMouseLeave={() => setActiveDropdown(null)}
                >
                    <a
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg font-medium transition-all duration-300 flex items-center space-x-1 group ${
                        isDark ? 'text-slate-300 hover:text-white' : 'text-slate-700 hover:text-slate-900'
                    }`}
                    >
                    <span className="relative z-10">{link.name}</span>
                    {link.hasDropdown && (
                        <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === index ? 'rotate-180' : ''}`} />
                    )}
                    {/* Hover background */}
                    <div className={`absolute inset-0 rounded-lg ${isDark ? 'bg-slate-800' : 'bg-purple-50'} opacity-0 group-hover:opacity-100 transition-opacity`}></div>
                    </a>

                    {/* Dropdown Menu */}
                    {link.hasDropdown && activeDropdown === index && (
                    <div className={`absolute top-full left-0 mt-2 w-72 ${isDark ? 'bg-slate-900' : 'bg-white'} rounded-2xl shadow-2xl border ${isDark ? 'border-slate-800' : 'border-purple-100'} overflow-hidden animate-fade-in backdrop-blur-xl`}>
                        <div className="p-2">
                        {link.dropdownItems.map((item, i) => (
                            <a
                            key={i}
                            href={item.href}
                            className={`flex items-start space-x-3 p-4 rounded-xl transition-all duration-300 group/item ${
                                isDark ? 'hover:bg-slate-800' : 'hover:bg-purple-50'
                            }`}
                            >
                            <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 group-hover/item:scale-110 transition-transform`}>
                                <item.icon className="w-5 h-5 text-white" />
                            </div>
                            <div className="flex-1">
                                <div className="font-semibold mb-1">{item.name}</div>
                                <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                                {item.desc}
                                </div>
                            </div>
                            <ExternalLink className={`w-4 h-4 ${isDark ? 'text-slate-600' : 'text-slate-400'} opacity-0 group-hover/item:opacity-100 transition-opacity`} />
                            </a>
                        ))}
                        </div>
                    </div>
                    )}
                </div>
                ))}
            </div>

            {/* Right Side Actions */}
            <div className="hidden lg:flex items-center space-x-4">
                {/* Theme Toggle with Animation */}
                <button
                onClick={toggleTheme}
                className={`relative p-3 rounded-xl transition-all duration-300 group overflow-hidden ${
                    isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-purple-50 hover:bg-purple-100'
                }`}
                >
                <div className="relative z-10">
                    {isDark ? (
                    <Sun className="w-5 h-5 text-yellow-400 group-hover:rotate-180 transition-transform duration-500" />
                    ) : (
                    <Moon className="w-5 h-5 text-purple-600 group-hover:rotate-12 transition-transform" />
                    )}
                </div>
                {/* Animated background */}
                <div className={`absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                </button>

                {/* Sign In Button */}
                <button className={`px-5 py-2.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                isDark 
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800' 
                    : 'text-slate-700 hover:text-slate-900 hover:bg-purple-50'
                }`}>
                Sign In
                </button>

                {/* Get Started Button with Advanced Effects */}
                <button className="relative group px-6 py-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/50">
                <div className="relative z-10 flex items-center space-x-2">
                    <span>Get Started</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
                {/* Shine effect */}
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700"></div>
                </button>
            </div>

            {/* Mobile Menu Button */}
            <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)} 
                className={`lg:hidden p-2 rounded-xl transition-all duration-300 z-[99] ${
                isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-purple-50 hover:bg-purple-100'
                } ${isMenuOpen ? 'rotate-90' : ''}`}
            >
                {isMenuOpen ? (
                <X className="w-6 h-6" />
                ) : (
                <Menu className="w-6 h-6" />
                )}
            </button>
            </div>
        </div>

        {/* Mobile Menu with Slide Animation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMenuOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
            <div className={`${isDark ? 'bg-slate-900/95' : 'bg-white/95'} border-t ${
            isDark ? 'border-slate-800' : 'border-purple-100'
            } backdrop-blur-xl`}>
            <div className="px-4 py-6 space-y-4">
                
                {/* Mobile Nav Links */}
                {navLinks.map((link, index) => (
                <div key={index} className="space-y-2">
                    <a 
                    href={link.href} 
                    className={`flex items-center justify-between py-3 px-4 rounded-xl font-medium transition-all duration-300 ${
                        isDark 
                        ? 'hover:bg-slate-800 text-slate-300' 
                        : 'hover:bg-purple-50 text-slate-700'
                    }`}
                    onClick={() => !link.hasDropdown && setIsMenuOpen(false)}
                    >
                    <span>{link.name}</span>
                    {link.hasDropdown && <ChevronDown className="w-4 h-4" />}
                    </a>

                    {/* Mobile Dropdown Items */}
                    {link.hasDropdown && link.dropdownItems.map((item, i) => (
                    <a
                        key={i}
                        href={item.href}
                        className={`flex items-center space-x-3 py-3 px-6 rounded-xl ml-4 transition-all duration-300 ${
                        isDark ? 'hover:bg-slate-800/50' : 'hover:bg-purple-50/50'
                        }`}
                        onClick={() => setIsMenuOpen(false)}
                    >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-4 h-4 text-white" />
                        </div>
                        <div className="flex-1">
                        <div className="text-sm font-semibold">{item.name}</div>
                        <div className={`text-xs ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
                            {item.desc}
                        </div>
                        </div>
                    </a>
                    ))}
                </div>
                ))}

                {/* Divider */}
                <div className={`border-t ${isDark ? 'border-slate-800' : 'border-purple-100'} my-4`}></div>

                {/* Mobile Theme Toggle */}
                <button
                onClick={toggleTheme}
                className={`w-full p-4 rounded-xl flex items-center justify-between transition-all duration-300 ${
                    isDark ? 'bg-slate-800 hover:bg-slate-700' : 'bg-purple-50 hover:bg-purple-100'
                }`}
                >
                <div className="flex items-center space-x-3">
                    {isDark ? (
                    <>
                        <Sun className="w-5 h-5 text-yellow-400" />
                        <span className="font-semibold">Light Mode</span>
                    </>
                    ) : (
                    <>
                        <Moon className="w-5 h-5 text-purple-600" />
                        <span className="font-semibold">Dark Mode</span>
                    </>
                    )}
                </div>
                <div className={`w-12 h-6 rounded-full transition-colors ${
                    isDark ? 'bg-purple-500' : 'bg-slate-300'
                } relative`}>
                    <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-lg transition-transform ${
                    isDark ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                </div>
                </button>

                {/* Mobile Action Buttons */}
                <div className="space-y-3 pt-2">
                <button className={`w-full px-6 py-3 rounded-xl font-semibold transition-all duration-300 border-2 ${
                    isDark 
                    ? 'border-slate-700 hover:bg-slate-800' 
                    : 'border-purple-200 hover:bg-purple-50'
                }`}>
                    Sign In
                </button>

                <button className="relative w-full px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl font-semibold overflow-hidden group">
                    <div className="relative z-10 flex items-center justify-center space-x-2">
                    <span>Get Started Free</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700"></div>
                </button>
                </div>

                {/* Mobile Footer Info */}
                <div className={`text-center pt-4 pb-2 text-sm ${isDark ? 'text-slate-500' : 'text-slate-600'}`}>
                <p>🚀 Start your 14-day free trial</p>
                </div>
            </div>
            </div>
        </div>

        <style jsx>{`
            @keyframes gradient {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            }
            
            @keyframes pulse-slow {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.6; }
            }
            
            @keyframes fade-in {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
            }
            
            .animate-gradient {
            animation: gradient 3s ease infinite;
            }
            
            .animate-pulse-slow {
            animation: pulse-slow 3s ease-in-out infinite;
            }
            
            .animate-fade-in {
            animation: fade-in 0.3s ease-out;
            }
        `}</style>
        </nav>
    );
};

export default NavBar;