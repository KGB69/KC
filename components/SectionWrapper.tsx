
import React from 'react';

interface SectionWrapperProps {
  id: string;
  className?: string;
  children: React.ReactNode;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ id, className = '', children }) => {
  return (
    <section id={id} className={`w-full py-16 md:py-24 px-6 md:px-12 lg:px-24 scroll-mt-20 ${className}`}>
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export default SectionWrapper;
