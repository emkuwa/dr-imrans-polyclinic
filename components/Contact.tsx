
import React from 'react';
import { Phone, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you! Your request has been sent. We will contact you shortly.');
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-extrabold text-blue-900 mb-4">Contact Information</h2>
          <p className="text-gray-500 mb-10 text-lg">Have questions? Reach out to our team or visit us at our clinic in Tanzania.</p>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-14 h-14 bg-blue-50 text-blue-900 rounded-2xl flex items-center justify-center shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-900 mb-1">Phone Number</h4>
                <p className="text-gray-600 font-semibold text-xl">0685 722 200</p>
                <p className="text-teal-600 text-sm font-bold">24/7 Emergency Hotline</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-teal-50 text-teal-600 rounded-2xl flex items-center justify-center shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-900 mb-1">Our Location</h4>
                <p className="text-gray-600">Arusha/Dar es Salaam Area</p>
                <p className="text-gray-600">Tanzania</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-2xl flex items-center justify-center shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg text-blue-900 mb-1">Working Hours</h4>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-gray-600">
                  <span>Mon – Fri:</span> <span className="font-semibold">8:00 AM – 6:00 PM</span>
                  <span>Saturday:</span> <span className="font-semibold">9:00 AM – 2:00 PM</span>
                  <span>Sunday:</span> <span className="font-teal-600 font-bold">Emergency Only</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 h-64 w-full bg-gray-100 rounded-3xl overflow-hidden grayscale hover:grayscale-0 transition-all border border-gray-200 shadow-inner">
            <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 gap-2">
              <MapPin size={40} />
              <p className="font-bold">Google Maps Integration Placeholder</p>
              <p className="text-xs">Dr. Imran's Polyclinic, Tanzania</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 md:p-12 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-gray-100">
          <h3 className="text-3xl font-bold text-blue-900 mb-2">Book Your Visit</h3>
          <p className="text-gray-500 mb-8">Fill out the form below and we'll confirm your appointment.</p>
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-900 ml-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe" 
                  required
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-teal-400 focus:bg-white transition-all outline-none"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-blue-900 ml-1">Phone Number</label>
                <input 
                  type="tel" 
                  placeholder="0XXX XXX XXX" 
                  required
                  className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-teal-400 focus:bg-white transition-all outline-none"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-900 ml-1">Service Required</label>
              <select className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-teal-400 focus:bg-white transition-all outline-none appearance-none">
                <option>General Consultation</option>
                <option>Laboratory Services</option>
                <option>Family Medicine</option>
                <option>Surgery</option>
                <option>Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-blue-900 ml-1">Message (Optional)</label>
              <textarea 
                rows={4} 
                placeholder="Tell us about your health concerns..." 
                className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-transparent focus:border-teal-400 focus:bg-white transition-all outline-none resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              className="w-full bg-blue-900 text-white font-bold py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-blue-800 transition-all shadow-xl hover:shadow-blue-900/20"
            >
              Confirm Appointment
              <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
