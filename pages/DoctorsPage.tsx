
import React from 'react';
import { Mail, Linkedin, Phone } from 'lucide-react';
import Testimonials from '../components/Testimonials';

const doctors = [
  {
    name: "Dr. Imran H. Khan",
    role: "Lead Physician & Specialist",
    specialty: "General Medicine & Chronic Disease",
    bio: "Over 15 years of experience in managing complex medical cases with a focus on patient-centered recovery.",
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dr. Sarah M. Juma",
    role: "Senior Consultant",
    specialty: "Family Health & Preventive Care",
    bio: "Dedicated to improving community health standards through proactive screening and family wellness programs.",
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Dr. Alex B. Mollel",
    role: "Medical Officer",
    specialty: "Emergency & Minor Surgery",
    bio: "Expert in emergency response and outpatient surgical procedures with a high success rate.",
    img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400"
  }
];

const DoctorsPage: React.FC = () => {
  return (
    <div className="page-fade-in">
      <section className="bg-blue-900 py-16 md:py-24 px-4 text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6">Our Expert Medical Team</h1>
          <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
            Meet the dedicated professionals committed to your health and recovery.
          </p>
        </div>
      </section>

      <section className="py-24 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {doctors.map((doctor, idx) => (
            <div key={idx} className="group flex flex-col">
              <div className="relative overflow-hidden rounded-[2.5rem] mb-6">
                <img 
                  src={doctor.img} 
                  alt={doctor.name} 
                  className="w-full h-[400px] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 backdrop-blur-md rounded-2xl flex justify-center gap-6 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  <a href="#" className="text-blue-900 hover:text-teal-500"><Linkedin size={20} /></a>
                  <a href="#" className="text-blue-900 hover:text-teal-500"><Mail size={20} /></a>
                  <a href="tel:0685722200" className="text-blue-900 hover:text-teal-500"><Phone size={20} /></a>
                </div>
              </div>
              <h3 className="text-2xl font-bold text-blue-900 mb-1">{doctor.name}</h3>
              <p className="text-teal-600 font-bold text-sm uppercase tracking-wider mb-4">{doctor.specialty}</p>
              <p className="text-gray-500 leading-relaxed italic">"{doctor.bio}"</p>
            </div>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="bg-blue-50 py-24 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 mb-6">Join Our Medical Team</h2>
          <p className="text-gray-600 mb-10">We are always looking for passionate medical professionals to join our growing clinic.</p>
          <a href="mailto:careers@drimranclinic.com" className="inline-block bg-white border-2 border-blue-900 text-blue-900 px-8 py-3 rounded-full font-bold hover:bg-blue-900 hover:text-white transition-all">
            View Career Openings
          </a>
        </div>
      </section>
    </div>
  );
};

export default DoctorsPage;
