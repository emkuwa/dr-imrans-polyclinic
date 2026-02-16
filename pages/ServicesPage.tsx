
import React from 'react';
import Services from '../components/Services';
import CTA from '../components/CTA';
import { UserCheck, TestTube, Users, Activity, Scissors, ClipboardCheck, Microscope, Heart, Baby } from 'lucide-react';

const ServicesPage: React.FC = () => {
  const specializedServices = [
    { title: "Cardiac Health", desc: "Specialized screenings for heart health and cardiovascular management.", icon: <Heart className="text-red-500" /> },
    { title: "Pediatric Care", desc: "Expert medical care for infants, children, and adolescents.", icon: <Baby className="text-orange-500" /> },
    { title: "Diagnostic Imaging", desc: "Advanced ultrasound and imaging services for precise diagnosis.", icon: <Microscope className="text-blue-500" /> }
  ];

  return (
    <div className="page-fade-in">
      {/* Header */}
      <section className="bg-teal-600 py-16 md:py-24 px-4 text-white text-center">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Medical Expertise</h1>
          <p className="text-lg md:text-xl text-teal-50 max-w-2xl mx-auto">
            From routine checkups to specialized diagnostic services, we provide comprehensive care for your entire family.
          </p>
        </div>
      </section>

      {/* Main Services component */}
      <Services />

      {/* Specialized Section */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
            <div className="md:w-1/2">
              <h2 className="text-3xl font-bold text-blue-900 mb-6">Comprehensive Diagnostic Capabilities</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                Our clinic is equipped with a modern laboratory that allows us to perform a wide variety of tests in-house. This ensures that you get your results faster, leading to more timely and effective treatments.
              </p>
              <ul className="space-y-4">
                {['Blood Chemistry Analysis', 'Immunology and Serology', 'Microbiology Screening', 'Urinalysis and Parasitology'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700 font-medium">
                    <div className="w-6 h-6 bg-teal-100 rounded-full flex items-center justify-center text-teal-600 text-xs">✓</div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:w-1/2">
              <img 
                src="https://images.unsplash.com/photo-1579152276506-4446963e05f2?auto=format&fit=crop&q=80&w=800" 
                alt="Laboratory" 
                className="rounded-[2.5rem] shadow-xl"
              />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {specializedServices.map((service, idx) => (
              <div key={idx} className="bg-blue-50/50 p-8 rounded-3xl border border-blue-100 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-blue-900 mb-3">{service.title}</h4>
                <p className="text-gray-500">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
};

export default ServicesPage;
