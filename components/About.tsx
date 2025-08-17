
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { useCMS } from '../contexts/CMSContext';

const About: React.FC = () => {
  const { data } = useCMS();
  const { title, body } = data.about;

  return (
    <SectionWrapper id="about" className="bg-brand-dark text-brand-off-white">
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2">
          <h2 className="font-mono text-sm uppercase tracking-widest text-brand-green-400">Our Philosophy</h2>
          <h3 className="mt-2 text-3xl md:text-4xl font-black uppercase tracking-tighter">
            {title}
          </h3>
        </div>
        <div className="md:col-span-3 text-lg md:text-xl font-light text-brand-off-white/80 space-y-6">
          {body.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default About;
