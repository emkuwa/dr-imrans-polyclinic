
import React from 'react';
import Hero from '../components/Hero';
import QuickActions from '../components/QuickActions';
import Introduction from '../components/Introduction';
import Services from '../components/Services';
import Stats from '../components/Stats';
import Testimonials from '../components/Testimonials';
import CTA from '../components/CTA';

const HomePage: React.FC = () => {
  return (
    <div className="page-fade-in -mt-[104px] md:-mt-[136px]">
      <Hero />
      <QuickActions />
      <Introduction />
      <Services />
      <Stats />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default HomePage;
