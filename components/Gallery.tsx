import React, { useState, useEffect } from 'react';
import SectionWrapper from './SectionWrapper';
import { useCMS } from '../contexts/CMSContext';
import { CloseIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';

interface PortfolioItem {
  images: string[];
  alt: string;
  label: string;
  location: string;
  description: string;
}

const ImageCard: React.FC<{ item: PortfolioItem; onClick: () => void }> = ({ item, onClick }) => (
  <button onClick={onClick} className="group relative border-2 border-brand-dark overflow-hidden w-full text-left">
    <img
      src={item.images[0] || 'https://placehold.co/800x600?text=No+Image'}
      alt={item.alt}
      className="w-full h-full object-cover aspect-[4/3] group-hover:scale-105 transition-transform duration-500"
    />
    <div className="absolute inset-0 bg-black/20"></div>
    <div className="absolute bottom-0 left-0 w-full p-4 bg-brand-dark/70 text-brand-off-white backdrop-blur-sm translate-y-full group-hover:translate-y-0 transition-transform duration-500">
      <h4 className="font-bold uppercase tracking-tight">{item.label}</h4>
      <p className="font-mono text-xs uppercase text-brand-green-400">{item.location}</p>
    </div>
  </button>
);

const PortfolioModal: React.FC<{ item: PortfolioItem; onClose: () => void }> = ({ item, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? item.images.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const nextSlide = (e: React.MouseEvent) => {
    e.stopPropagation();
    const isLastSlide = currentIndex === item.images.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prevSlide(e as any);
      if (e.key === 'ArrowRight') nextSlide(e as any);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex]);


  return (
    <div 
        className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        onClick={onClose}
    >
        <div 
            className="bg-brand-dark text-brand-off-white border-2 border-brand-green-900 w-full max-w-4xl h-full max-h-[90vh] rounded-lg overflow-hidden flex flex-col md:flex-row"
            onClick={e => e.stopPropagation()}
        >
            {/* Image Carousel */}
            <div className="w-full md:w-2/3 h-1/2 md:h-full bg-black relative group">
                {item.images.length > 0 ? (
                    <img src={item.images[currentIndex]} alt={`${item.alt} ${currentIndex + 1}`} className="w-full h-full object-contain"/>
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-brand-off-white/50">No Image</div>
                )}
                 {item.images.length > 1 && (
                    <>
                        <button onClick={prevSlide} className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><ChevronLeftIcon /></button>
                        <button onClick={nextSlide} className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><ChevronRightIcon /></button>
                    </>
                 )}
            </div>

            {/* Details Section */}
            <div className="w-full md:w-1/3 h-1/2 md:h-full flex flex-col">
                <div className="p-6 border-b border-brand-green-900">
                    <h3 className="text-2xl font-black uppercase tracking-tighter text-brand-green-400">{item.label}</h3>
                    <p className="font-mono text-sm uppercase text-brand-off-white/70">{item.location}</p>
                </div>
                <div className="p-6 overflow-y-auto flex-grow">
                    <p className="text-brand-off-white/80 whitespace-pre-wrap">{item.description}</p>
                </div>
            </div>

             <button onClick={onClose} className="absolute top-4 right-4 text-white bg-black/50 p-2 rounded-full"><CloseIcon /></button>
        </div>
    </div>
  );
};


const Gallery: React.FC = () => {
  const { data } = useCMS();
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  
  useEffect(() => {
    if (selectedItem) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [selectedItem]);


  return (
    <>
      <SectionWrapper id="portfolio" className="bg-brand-off-white">
        <div className="text-center">
          <h2 className="font-mono text-sm uppercase tracking-widest text-brand-green-800">Portfolio</h2>
          <h3 className="mt-2 text-3xl md:text-4xl font-black uppercase tracking-tighter text-brand-dark">
            Proof of Transformation
          </h3>
        </div>
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
          {data.portfolio.map((item, index) => (
            <ImageCard key={`${item.label}-${index}`} item={item} onClick={() => setSelectedItem(item)} />
          ))}
        </div>
      </SectionWrapper>
      
      {selectedItem && <PortfolioModal item={selectedItem} onClose={() => setSelectedItem(null)} />}
    </>
  );
};

export default Gallery;