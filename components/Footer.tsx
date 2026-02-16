import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-xl">I</div>
              <div className="flex flex-col">
                <span className="text-white font-extrabold text-xl leading-none">DR. IMRAN'S</span>
                <span className="text-teal-400 font-semibold text-xs tracking-widest uppercase">Polyclinic</span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              Leading the way in medical excellence with professional staff and modern equipment in Tanzania.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center hover:bg-teal-500 hover:border-teal-500 transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Navigation</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#home" className="hover:text-teal-400 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-teal-400 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-teal-400 transition-colors">Medical Services</a></li>
              <li><a href="#doctors" className="hover:text-teal-400 transition-colors">Our Doctors</a></li>
              <li><a href="#contact" className="hover:text-teal-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Our Services</h4>
            <ul className="space-y-4 text-gray-400">
              {['General Consultation', 'Laboratory Services', 'Family Medicine', 'Chronic Care', 'Minor Surgery'].map((item) => (
                <li key={item}><a href="#services" className="hover:text-teal-400 transition-colors">› {item}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold mb-8">Get In Touch</h4>
            <div className="space-y-6">
              <div className="flex gap-4"><MapPin className="text-teal-500 shrink-0" size={20} /><span className="text-gray-400">Arusha/Dar es Salaam, Tanzania</span></div>
              <div className="flex gap-4"><Phone className="text-teal-500 shrink-0" size={20} /><span className="text-gray-400">0685 722 200</span></div>
              <div className="flex gap-4"><Mail className="text-teal-500 shrink-0" size={20} /><span className="text-gray-400">care@drimranclinic.com</span></div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Dr. Imran's Polyclinic. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;