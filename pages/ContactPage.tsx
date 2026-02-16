
import React from 'react';
import Contact from '../components/Contact';

const ContactPage: React.FC = () => {
  return (
    <div className="page-fade-in">
      <section className="bg-slate-50 py-16 md:py-24 px-4 text-center">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-blue-900 mb-6">Book an Appointment</h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            We're here to help you. Schedule a visit or get in touch for emergency medical assistance.
          </p>
        </div>
      </section>

      <Contact />

      {/* FAQ or Additional Info */}
      <section className="pb-24 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-blue-900 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Do you accept insurance?", a: "Yes, we accept major health insurance providers in Tanzania. Please contact us to confirm your specific provider." },
              { q: "What should I bring for my first visit?", a: "Please bring a valid ID, your insurance card (if applicable), and any previous medical records or prescriptions." },
              { q: "Is the laboratory open on weekends?", a: "Yes, our lab services are available during our Saturday working hours (9 AM - 2 PM) and for emergencies on Sundays." }
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                <h4 className="font-bold text-blue-900 mb-3">{faq.q}</h4>
                <p className="text-gray-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
