
import React from 'react';
import SectionWrapper from './SectionWrapper';
import { FumigationIcon, RenovationIcon } from './Icons';
import { useCMS } from '../contexts/CMSContext';

const serviceIcons = {
  fumigation: <FumigationIcon />,
  renovation: <RenovationIcon />,
};

const ServiceCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}> = ({ icon, title, description, features }) => (
  <div className="bg-brand-off-white border-2 border-brand-dark p-8 h-full flex flex-col">
    <div className="w-12 h-12 text-brand-green-700 mb-6">{icon}</div>
    <h3 className="text-2xl font-black uppercase tracking-tighter">{title}</h3>
    <p className="font-mono text-brand-dark/80 mt-4 mb-6 flex-grow">{description}</p>
    <ul className="font-mono text-sm space-y-2">
      {features.map((feature) => (
        <li key={feature} className="flex items-start">
          <span className="text-brand-green-700 mr-2">■</span>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
    <a href="#contact" className="mt-8 inline-block font-bold uppercase self-start text-brand-dark hover:text-brand-green-700 group transition-colors duration-300">
      Request Service
      <span className="block max-w-0 group-hover:max-w-full transition-all duration-300 h-0.5 bg-brand-green-700"></span>
    </a>
  </div>
);

const Services: React.FC = () => {
  const { data } = useCMS();
  
  return (
    <SectionWrapper id="services" className="bg-brand-green-100">
      <div className="text-center">
        <h2 className="font-mono text-sm uppercase tracking-widest text-brand-green-800">Core Expertise</h2>
        <h3 className="mt-2 text-3xl md:text-4xl font-black uppercase tracking-tighter text-brand-dark">
          Integrated Solutions
        </h3>
      </div>
      <div className="mt-16 grid md:grid-cols-2 gap-8">
        {data.services.map((service) => (
          <ServiceCard 
            key={service.title} 
            {...service}
            icon={serviceIcons[service.icon]}
          />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Services;
