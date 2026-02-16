
import React from 'react';
import { Calendar, Ambulance, UserRoundCheck } from 'lucide-react';

const QuickActions: React.FC = () => {
  const actions = [
    {
      title: 'Book Appointment',
      desc: 'Schedule your visit online',
      icon: <Calendar className="w-10 h-10 mb-4" />,
      bg: 'bg-blue-900',
      hover: 'hover:bg-blue-800',
      href: '#contact'
    },
    {
      title: 'Emergency',
      desc: 'Immediate 24/7 care',
      icon: <Ambulance className="w-10 h-10 mb-4" />,
      bg: 'bg-orange-600',
      hover: 'hover:bg-orange-700',
      href: 'tel:0685722200'
    },
    {
      title: 'Meet Our Doctors',
      desc: 'Top-tier medical specialists',
      icon: <UserRoundCheck className="w-10 h-10 mb-4" />,
      bg: 'bg-teal-600',
      hover: 'hover:bg-teal-700',
      href: '#doctors'
    }
  ];

  return (
    <div className="relative z-20 -mt-16 md:-mt-20 max-w-7xl mx-auto px-4 md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-2xl overflow-hidden shadow-2xl">
        {actions.map((action, idx) => (
          <a
            key={idx}
            href={action.href}
            className={`${action.bg} ${action.hover} transition-all p-10 text-white flex flex-col items-center md:items-start text-center md:text-left`}
          >
            {action.icon}
            <h3 className="text-2xl font-extrabold mb-2">{action.title}</h3>
            <p className="text-white/80 font-medium">{action.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
