
import React from 'react';

const CTA: React.FC = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000" 
          alt="Clinic priority" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-blue-900/85 backdrop-blur-[2px]"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
          Your Health Is <span className="text-teal-400 underline decoration-teal-400/30 underline-offset-8">Our Priority</span>
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto">
          We are here to support you and your family with 24/7 medical care and expert guidance. Schedule your consultation today.
        </p>
        <a 
          href="#contact" 
          className="inline-block bg-teal-500 text-white px-10 py-5 rounded-full font-extrabold text-xl hover:bg-white hover:text-blue-900 transition-all shadow-2xl transform hover:-translate-y-1"
        >
          Book Your Appointment Today
        </a>
      </div>
    </section>
  );
};

export default CTA;
