
import React from 'react';
import SectionWrapper from './SectionWrapper';

const Hero: React.FC = () => {
  return (
    <SectionWrapper id="hero" className="pt-40 md:pt-48 min-h-screen flex items-center bg-brand-off-white">
      <div className="w-full">
        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black uppercase tracking-tighter text-brand-dark leading-none">
          <span className="block">Purify.</span>
          <span className="block text-brand-green-700">Rebuild.</span>
          <span className="block">Thrive.</span>
        </h1>
        <p className="mt-8 max-w-2xl font-mono text-base md:text-lg text-brand-dark/80">
          We eradicate pests with scientific precision and renovate spaces with architectural vision. A foundation of safety for a future of growth.
        </p>
        <div className="mt-12">
          <a href="#contact" className="inline-block px-8 py-4 border-2 border-brand-dark text-brand-dark bg-brand-green-400 hover:bg-brand-green-500 font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1">
            Consult a Specialist
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Hero;
