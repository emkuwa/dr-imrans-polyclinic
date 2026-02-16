
import React, { useEffect, useState } from 'react';

interface StatItemProps {
  end: number;
  suffix?: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ end, suffix = "", label }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return (
    <div className="text-center">
      <div className="text-5xl md:text-6xl font-extrabold text-teal-400 mb-3">
        {count}{suffix}
      </div>
      <div className="text-gray-300 font-semibold uppercase tracking-widest text-sm">
        {label}
      </div>
    </div>
  );
};

const Stats: React.FC = () => {
  return (
    <section className="relative py-24 bg-blue-900 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-800/20 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16">
          <StatItem end={24} suffix="/7" label="Emergency Support" />
          <StatItem end={100} suffix="+" label="Satisfied Patients" />
          <StatItem end={10} suffix="+" label="Years Experience" />
          <StatItem end={4} suffix=".9" label="Star Rating" />
        </div>
      </div>
    </section>
  );
};

export default Stats;
