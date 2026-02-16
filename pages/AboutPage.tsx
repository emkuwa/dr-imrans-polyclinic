
import React from 'react';
import { Target, Eye, Award, CheckCircle2 } from 'lucide-react';
import Stats from '../components/Stats';

const AboutPage: React.FC = () => {
  return (
    <div className="page-fade-in">
      {/* Header Section */}
      <section className="bg-blue-50 py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 mb-6">About Dr. Imran's Polyclinic</h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            A center of excellence providing world-class healthcare with a human touch to the communities in Tanzania.
          </p>
        </div>
      </section>

      {/* History/Vision Section */}
      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
              alt="Medical Team" 
              className="rounded-[3rem] shadow-2xl"
            />
            <div className="absolute -bottom-8 -right-8 bg-teal-500 text-white p-8 rounded-3xl hidden md:block">
              <p className="text-4xl font-extrabold mb-1">10+</p>
              <p className="font-semibold text-teal-100">Years of Trusted Care</p>
            </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bold text-blue-900 mb-4">Our Commitment to Health</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Founded with a vision to revolutionize primary healthcare in the region, Dr. Imran's Polyclinic has grown from a small consultation center into a comprehensive medical hub. We believe that everyone deserves access to high-quality, professional, and affordable medical care.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <Target className="text-teal-600 mb-4" size={32} />
                <h3 className="font-bold text-blue-900 text-xl mb-2">Our Mission</h3>
                <p className="text-gray-500 text-sm">To provide patient-centered healthcare through excellence in medical practice and advanced technology.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <Eye className="text-blue-900 mb-4" size={32} />
                <h3 className="font-bold text-blue-900 text-xl mb-2">Our Vision</h3>
                <p className="text-gray-500 text-sm">To be the most trusted healthcare provider in Tanzania, known for compassion and clinical accuracy.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Stats />

      {/* Features Grid */}
      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-4">Why Patients Trust Us</h2>
          <p className="text-gray-500">The core values that define our medical practice.</p>
        </div>
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { title: "Qualified Specialists", desc: "Our doctors are board-certified and highly experienced in their respective fields.", icon: <Award className="text-teal-600" /> },
            { title: "Modern Facilities", desc: "Equipped with the latest diagnostic tools for accurate medical screening.", icon: <CheckCircle2 className="text-teal-600" /> },
            { title: "Community Focused", desc: "We actively participate in local health awareness and community wellness programs.", icon: <CheckCircle2 className="text-teal-600" /> }
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center mb-6">
                {item.icon}
              </div>
              <h4 className="text-xl font-bold text-blue-900 mb-3">{item.title}</h4>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
