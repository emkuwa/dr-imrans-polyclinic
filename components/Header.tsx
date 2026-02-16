import React, { useState, useEffect } from 'react';
import { Phone, Clock, Menu, X, Star } from 'lucide-react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Doctors', href: '#doctors' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Bar */}
      <div className="bg-blue-900 text-white py-2 px-4 md:px-8 hidden md:flex justify-between items-center text-sm font-medium border-b border-blue-800/30">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Phone size={14} className="text-teal-400" />
            <span>0685 722 200</span>
          </div>
          <div className="flex items-center gap-2 border-l border-blue-800 pl-6">
            <Clock size={14} className="text-teal-400" />
            <span>Open 24/7 Emergency Support</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Star size={14} className="fill-yellow-400 text-yellow-400" />
          <span>4.9 Google Rating (101 reviews)</span>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className={`transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg py-3' : 'bg-white/95 backdrop-blur-md py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
          <a href="#home" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-900 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg">I</div>
            <div className="flex flex-col">
              <span className="text-blue-900 font-extrabold text-xl leading-none">DR. IMRAN'S</span>
              <span className="text-teal-600 font-semibold text-xs tracking-widest uppercase">Polyclinic</span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-bold text-gray-600 hover:text-blue-900 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-blue-900 text-white px-6 py-2.5 rounded-full font-bold hover:bg-blue-800 transition-all transform hover:scale-105 shadow-md"
            >
              Book Appointment
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="lg:hidden p-2 text-blue-900"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-t border-gray-100 shadow-2xl p-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-semibold p-4 text-gray-700 hover:bg-gray-50 rounded-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-blue-900 text-white px-6 py-4 rounded-xl font-bold text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Book Appointment
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;