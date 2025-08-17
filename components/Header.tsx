
import React, { useState, useEffect } from 'react';
import { MenuIcon, CloseIcon } from './Icons';
import { useCMS } from '../contexts/CMSContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data } = useCMS();

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    if (!targetId) return;

    const element = document.querySelector(targetId);
    if (element) {
        const headerOffset = 80; // height of the header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    }

    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-brand-off-white/80 backdrop-blur-sm border-b-2 border-brand-dark">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex justify-between items-center h-20">
            <a href="#hero" className="text-xl md:text-2xl font-black tracking-tighter uppercase text-brand-dark hover:text-brand-green-700 transition-colors duration-300" onClick={handleNavClick}>
              {data.logoUrl ? (
                <img src={data.logoUrl} alt="Verdant Structural Logo" className="h-16 w-auto"/>
              ) : (
                'Verdant Structural'
              )}
            </a>
            
            <nav className="hidden md:flex items-center space-x-6 font-mono text-sm uppercase">
               <a href="#about" onClick={handleNavClick} className="hover:text-brand-green-700 transition-colors">About</a>
               <a href="#services" onClick={handleNavClick} className="hover:text-brand-green-700 transition-colors">Services</a>
               <a href="#portfolio" onClick={handleNavClick} className="hover:text-brand-green-700 transition-colors">Portfolio</a>
               <a href="#contact" onClick={handleNavClick} className="px-4 py-2 border-2 border-brand-dark text-brand-dark bg-transparent hover:bg-brand-dark hover:text-brand-off-white transition-all duration-300">
                 Contact Us
               </a>
            </nav>

            <div className="md:hidden">
              <button onClick={toggleMenu} aria-label="Toggle menu" className="p-2 -mr-2 text-brand-dark">
                {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>
      </header>
      
      <div className={`fixed inset-0 z-40 bg-brand-off-white transition-transform duration-300 ease-in-out md:hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col items-center justify-center h-full pt-20">
          <nav className="flex flex-col items-center space-y-8 font-mono text-xl uppercase text-center">
            <a href="#about" className="hover:text-brand-green-700 transition-colors" onClick={handleNavClick}>About</a>
            <a href="#services" className="hover:text-brand-green-700 transition-colors" onClick={handleNavClick}>Services</a>
            <a href="#portfolio" className="hover:text-brand-green-700 transition-colors" onClick={handleNavClick}>Portfolio</a>
            <a href="#contact" className="mt-4 px-6 py-3 border-2 border-brand-dark text-brand-dark bg-transparent hover:bg-brand-dark hover:text-brand-off-white transition-all duration-300" onClick={handleNavClick}>
              Contact Us
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

export default Header;