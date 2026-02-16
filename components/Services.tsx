import React from 'react';
import { UserCheck, TestTube, Users, Activity, Scissors, ClipboardCheck } from 'lucide-react';

const services = [
  {
    title: 'General Consultation',
    desc: 'Expert medical advice and comprehensive check-ups for all health concerns.',
    icon: <UserCheck className="w-8 h-8" />,
  },
  {
    title: 'Laboratory Services',
    desc: 'Full-range diagnostic tests with quick turnaround and accurate results.',
    icon: <TestTube className="w-8 h-8" />,
  },
  {
    title: 'Family Medicine',
    desc: 'Dedicated healthcare for patients of all ages, focusing on whole-family wellness.',
    icon: <Users className="w-8 h-8" />,
  },
  {
    title: 'Chronic Disease Management',
    desc: 'Specialized care for long-term conditions like diabetes and hypertension.',
    icon: <Activity className="w-8 h-8" />,
  },
  {
    title: 'Minor Surgical Procedures',
    desc: 'Safe and sterile environment for outpatient surgical needs and treatments.',
    icon: <Scissors className="w-8 h-8" />,
  },
  {
    title: 'Preventive Health Checkups',
    desc: 'Regular screenings and proactive health assessments to stay ahead of illness.',
    icon: <ClipboardCheck className="w-8 h-8" />,
  },
];

const Services: React.FC = () => {
  return (
    <div className="bg-slate-50 py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">Our Medical Services</h2>
          <p className="text-gray-500 text-lg">
            We provide a wide range of medical services tailored to meet the diverse needs of our local community in Tanzania.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx} 
              className="group bg-white p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-teal-100 flex flex-col h-full"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-4">{service.title}</h3>
              <p className="text-gray-500 leading-relaxed mb-8 flex-grow">
                {service.desc}
              </p>
              <a href="#contact" className="text-teal-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
                Learn More <span>→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;