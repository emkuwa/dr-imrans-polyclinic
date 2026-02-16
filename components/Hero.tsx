
import React from 'react';
import { ChevronRight, PhoneCall } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Medical Center" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-2xl text-white">
          <div className="inline-flex items-center gap-2 bg-teal-500/20 backdrop-blur-md border border-teal-500/30 px-4 py-2 rounded-full mb-6 text-teal-300 font-semibold text-sm animate-bounce-slow">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
            Accepting New Patients
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Compassionate & <br />
            <span className="text-teal-400">Professional</span> Medical Care
          </h1>
          <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed max-w-xl">
            Providing trusted healthcare services with excellence and dedication to patient wellbeing. Your health is our primary mission in Tanzania.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href="#contact" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white text-blue-900 px-8 py-4 rounded-full font-extrabold text-lg hover:bg-teal-400 hover:text-white transition-all transform hover:-translate-y-1 shadow-xl"
            >
              Book Appointment
              <ChevronRight size={20} />
            </a>
            <a 
              href="tel:0685722200" 
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-teal-600/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all"
            >
              <PhoneCall size={20} />
              Emergency Contact
            </a>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-10 left-0 right-0 z-10 hidden md:block">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex gap-12 text-white/60 font-medium">
            <div className="flex items-center gap-2">
              <span className="text-teal-400 font-bold">✓</span> 24/7 Availability
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 pl-12">
              <span className="text-teal-400 font-bold">✓</span> Modern Facilities
            </div>
            <div className="flex items-center gap-2 border-l border-white/10 pl-12">
              <span className="text-teal-400 font-bold">✓</span> Expert Specialists
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
