
import React from 'react';
import { Quote, Star } from 'lucide-react';

const reviews = [
  {
    name: "Amani Juma",
    role: "Regular Patient",
    text: "The care I received at Dr. Imran's Polyclinic was exceptional. The doctors took their time to explain everything to me, and the staff was very welcoming.",
    img: "https://picsum.photos/id/64/100/100"
  },
  {
    name: "Neema Mollel",
    role: "Family Care Patient",
    text: "I trust Dr. Imran's for my entire family. Their laboratory results are quick and the treatment plans actually work. Best clinic in the region!",
    img: "https://picsum.photos/id/65/100/100"
  },
  {
    name: "Said Hamis",
    role: "Corporate Client",
    text: "Highly professional environment and very clean facilities. Their 24/7 emergency service gave me peace of mind when I needed it most.",
    img: "https://picsum.photos/id/91/100/100"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">What Our Patients Say</h2>
        <p className="text-gray-500 max-w-xl mx-auto">Hear directly from the people who have experienced our professional medical services.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="bg-white p-10 rounded-3xl border border-gray-100 shadow-lg shadow-blue-900/5 relative flex flex-col">
            <Quote className="text-teal-500/20 absolute top-8 right-8 w-12 h-12" />
            
            <div className="flex items-center gap-1 text-yellow-500 mb-6">
              {[...Array(5)].map((_, i) => <Star key={i} className="fill-current w-4 h-4" />)}
            </div>
            
            <p className="text-gray-600 italic mb-8 leading-relaxed flex-grow">
              "{review.text}"
            </p>
            
            <div className="flex items-center gap-4">
              <img src={review.img} alt={review.name} className="w-14 h-14 rounded-full object-cover border-2 border-blue-50" />
              <div>
                <h4 className="font-bold text-blue-900">{review.name}</h4>
                <p className="text-sm text-gray-400 font-medium">{review.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
