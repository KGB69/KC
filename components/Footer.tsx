
import React from 'react';
import { useCMS } from '../contexts/CMSContext';

const Footer: React.FC = () => {
  const { data } = useCMS();

  return (
    <footer className="bg-brand-dark text-brand-off-white/50 border-t-2 border-brand-green-900">
      <div className="max-w-7xl mx-auto py-8 px-6 md:px-12 lg:px-24 flex justify-between items-center">
        <p className="font-mono text-xs uppercase">
          &copy; {new Date().getFullYear()} {data.footer.copyright}
        </p>
        <p className="font-mono text-xs uppercase">
          All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;