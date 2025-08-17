
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { CMSProvider } from './contexts/CMSContext';
import CMSPanel from './components/CMSPanel';
import { CogIcon } from './components/Icons';

const App: React.FC = () => {
  const [isCmsOpen, setIsCmsOpen] = useState(false);

  return (
    <CMSProvider>
      <div className="bg-brand-off-white text-brand-dark font-sans antialiased">
        <Header />
        <main>
          <Hero />
          <About />
          <Services />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        
        <button
          onClick={() => setIsCmsOpen(true)}
          className="fixed bottom-6 right-6 z-50 p-3 bg-brand-dark text-brand-off-white rounded-full shadow-lg hover:bg-brand-green-700 transition-colors duration-300"
          aria-label="Open Content Manager"
        >
          <CogIcon />
        </button>

        <CMSPanel isOpen={isCmsOpen} onClose={() => setIsCmsOpen(false)} />
      </div>
    </CMSProvider>
  );
};

export default App;
