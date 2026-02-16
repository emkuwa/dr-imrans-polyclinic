import React from 'react';
import { Star, ShieldCheck, Microscope, HeartPulse, Clock } from 'lucide-react';

const Introduction: React.FC = () => {
  return (
    <div className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <div className="flex items-center gap-2 text-teal-600 font-bold tracking-widest uppercase text-sm mb-4">
            <span className="w-8 h-[2px] bg-teal-600"></span>
            About the Polyclinic
          </div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-8 leading-tight">
            Welcome to Dr. Imran's Polyclinic
          </h2>
          <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
            <p>
              At Dr. Imran's Polyclinic, we are dedicated to providing the highest quality of healthcare with a deep focus on compassion and patient wellbeing. Based in the heart of Tanzania, our facility is equipped with state-of-the-art medical technology to ensure accurate diagnosis and effective treatments.
            </p>
            <p>
              Our team consists of highly experienced medical professionals who are committed to a patient-centered approach. Whether you're visiting for a routine check-up or specialized care, we prioritize your comfort and health outcomes.
            </p>
          </div>
          
          <div className="mt-10 flex flex-wrap gap-6 items-center">
            <div className="flex items-center gap-4 bg-blue-50 px-6 py-4 rounded-2xl border border-blue-100">
              <div className="flex flex-col">
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                  <Star className="fill-current w-5 h-5" />
                </div>
                <span className="text-blue-900 font-bold">4.9/5 Rating</span>
              </div>
            </div>
            <p className="text-sm font-semibold text-gray-500 max-w-[200px]">
              Trusted by 1,000+ families across the region.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-900 mb-6">
              <HeartPulse size={32} />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Patient Care</h4>
            <p className="text-gray-500 text-sm">Personalized treatment plans for every individual.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 mt-8 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center text-teal-600 mb-6">
              <Microscope size={32} />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Modern Labs</h4>
            <p className="text-gray-500 text-sm">Advanced diagnostics for precise medical insights.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6">
              <ShieldCheck size={32} />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Trusted Team</h4>
            <p className="text-gray-500 text-sm">Experienced specialists with a track record of excellence.</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 mt-8 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform">
            <div className="w-16 h-16 bg-blue-900 rounded-2xl flex items-center justify-center text-white mb-6">
              <Clock size={32} />
            </div>
            <h4 className="text-xl font-bold text-blue-900 mb-2">Always Open</h4>
            <p className="text-gray-500 text-sm">24/7 emergency support for when you need it most.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;