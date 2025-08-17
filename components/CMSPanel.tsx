import React, { useState, useEffect } from 'react';
import { useCMS } from '../contexts/CMSContext';
import { CloseIcon, TrashIcon } from './Icons';

// --- Helper Components for the Panel ---
const CmsInput = (props: React.ComponentProps<'input'>) => (
  <input {...props} className="w-full p-2 bg-brand-dark border border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors" />
);

const CmsTextarea = (props: React.ComponentProps<'textarea'>) => (
  <textarea {...props} className="w-full p-2 bg-brand-dark border border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors" />
);

const CmsLabel = ({ children }: { children: React.ReactNode }) => (
  <label className="block font-mono text-sm uppercase text-brand-off-white/80 mb-2 mt-4">{children}</label>
);

const CmsSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="py-4 border-b-2 border-brand-green-900">
        <h3 className="text-xl font-black uppercase tracking-tighter text-brand-green-400">{title}</h3>
        <div className="mt-4">{children}</div>
    </div>
);


// --- Main CMS Panel Component ---
const CMSPanel: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const { data: cmsData, setData: setCmsData } = useCMS();
  const [localData, setLocalData] = useState(cmsData);

  useEffect(() => {
    setLocalData(cmsData);
  }, [cmsData, isOpen]);

  const handleSave = () => {
    setCmsData(localData);
    onClose();
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMultipleFilesChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64Files: string[]) => void) => {
    const files = e.target.files;
    if (files) {
      const filePromises = Array.from(files).map(file => {
        return new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(file);
        });
      });
      Promise.all(filePromises).then(callback);
    }
  };
  
  // --- Handler functions to update local state ---
  const handleAboutChange = (field: 'title' | 'body', value: string) => {
      const newBody = field === 'body' ? value.split('\n') : localData.about.body;
      const newTitle = field === 'title' ? value : localData.about.title;
      setLocalData(prev => ({ ...prev, about: { title: newTitle, body: newBody } }));
  };

  const handleServiceChange = (index: number, field: string, value: string | string[]) => {
      const newServices = [...localData.services];
      if (field === 'features') {
          newServices[index].features = (value as string).split('\n');
      } else {
          (newServices[index] as any)[field] = value;
      }
      setLocalData(prev => ({ ...prev, services: newServices }));
  }
  
  const handlePortfolioChange = (index: number, field: string, value: string) => {
      const newPortfolio = [...localData.portfolio];
      (newPortfolio[index] as any)[field] = value;
      setLocalData(prev => ({ ...prev, portfolio: newPortfolio }));
  }
  
  const handlePortfolioImagesChange = (itemIndex: number, images: string[]) => {
      const newPortfolio = [...localData.portfolio];
      newPortfolio[itemIndex].images = images;
      setLocalData(prev => ({ ...prev, portfolio: newPortfolio }));
  };

  const handleFooterChange = (value: string) => {
    setLocalData(prev => ({
        ...prev,
        footer: { ...prev.footer, copyright: value }
    }));
  };

  const addService = () => {
      setLocalData(prev => ({ ...prev, services: [...prev.services, { icon: 'fumigation', title: 'New Service', description: '', features: [] }]}));
  }

  const removeService = (index: number) => {
      setLocalData(prev => ({ ...prev, services: prev.services.filter((_, i) => i !== index) }));
  }

  const addPortfolioItem = () => {
      setLocalData(prev => ({ ...prev, portfolio: [...prev.portfolio, { images: [], alt: 'New Portfolio Image', label: 'New Project', location: 'Location', description: '' }]}));
  }

  const removePortfolioItem = (index: number) => {
      setLocalData(prev => ({ ...prev, portfolio: prev.portfolio.filter((_, i) => i !== index) }));
  }


  return (
    <>
      <div className={`fixed inset-0 bg-black/50 z-[99] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={onClose}></div>
      <div className={`fixed top-0 right-0 h-full w-full max-w-lg bg-brand-dark text-brand-off-white z-[100] transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-between items-center p-6 border-b-2 border-brand-green-900">
          <h2 className="text-2xl font-black uppercase">Content Manager</h2>
          <button onClick={onClose} aria-label="Close panel"><CloseIcon /></button>
        </div>
        
        <div className="p-6 overflow-y-auto h-[calc(100%-150px)]">
            {/* Header/Logo Section */}
            <CmsSection title="Header">
                <CmsLabel>Logo Image (PNG or JPEG)</CmsLabel>
                {localData.logoUrl && <img src={localData.logoUrl} alt="logo preview" className="w-32 h-auto my-2 bg-white p-1" />}
                <CmsInput type="file" accept="image/png, image/jpeg" onChange={e => handleFileChange(e, base64 => setLocalData(prev => ({...prev, logoUrl: base64})))} />
            </CmsSection>

            {/* About Section */}
            <CmsSection title="About Section">
                <CmsLabel>Title</CmsLabel>
                <CmsInput type="text" value={localData.about.title} onChange={e => handleAboutChange('title', e.target.value)} />
                <CmsLabel>Body (one paragraph per line)</CmsLabel>
                <CmsTextarea rows={6} value={localData.about.body.join('\n')} onChange={e => handleAboutChange('body', e.target.value)} />
            </CmsSection>

            {/* Services Section */}
            <CmsSection title="Services Section">
                {localData.services.map((service, index) => (
                    <div key={index} className="p-4 my-2 border border-brand-off-white/30 relative">
                        <button onClick={() => removeService(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-400 p-1"><TrashIcon/></button>
                        <h4 className="font-bold text-lg mb-2">Service #{index + 1}</h4>
                        <CmsLabel>Title</CmsLabel>
                        <CmsInput type="text" value={service.title} onChange={e => handleServiceChange(index, 'title', e.target.value)}/>
                        <CmsLabel>Description</CmsLabel>
                        <CmsInput type="text" value={service.description} onChange={e => handleServiceChange(index, 'description', e.target.value)}/>
                        <CmsLabel>Features (one per line)</CmsLabel>
                        <CmsTextarea rows={4} value={service.features.join('\n')} onChange={e => handleServiceChange(index, 'features', e.target.value)}/>
                    </div>
                ))}
                <button onClick={addService} className="mt-4 px-4 py-2 border-2 border-brand-green-400 text-brand-green-400 hover:bg-brand-green-400 hover:text-brand-dark transition-colors">Add Service</button>
            </CmsSection>
            
            {/* Portfolio Section */}
            <CmsSection title="Portfolio Section">
                 {localData.portfolio.map((item, index) => (
                    <div key={index} className="p-4 my-2 border border-brand-off-white/30 relative">
                        <button onClick={() => removePortfolioItem(index)} className="absolute top-2 right-2 text-red-500 hover:text-red-400 p-1"><TrashIcon/></button>
                         <div>
                            <CmsLabel>Label</CmsLabel>
                            <CmsInput type="text" value={item.label} onChange={e => handlePortfolioChange(index, 'label', e.target.value)}/>
                            <CmsLabel>Location</CmsLabel>
                            <CmsInput type="text" value={item.location} onChange={e => handlePortfolioChange(index, 'location', e.target.value)}/>
                            <CmsLabel>Description</CmsLabel>
                            <CmsTextarea rows={5} value={item.description} onChange={e => handlePortfolioChange(index, 'description', e.target.value)}/>
                            <CmsLabel>Images</CmsLabel>
                            <div className="grid grid-cols-3 gap-2 my-2">
                                {item.images.map((imgSrc, imgIndex) => (
                                    <div key={imgIndex} className="relative">
                                        <img src={imgSrc} alt={`upload preview ${imgIndex}`} className="w-full h-auto object-cover aspect-square"/>
                                        <button onClick={() => handlePortfolioImagesChange(index, item.images.filter((_, i) => i !== imgIndex))} className="absolute top-1 right-1 bg-red-600/80 text-white rounded-full p-0.5">
                                          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                                        </button>
                                    </div>
                                ))}
                            </div>
                             <CmsInput type="file" accept="image/*" multiple onChange={e => handleMultipleFilesChange(e, (newImages) => handlePortfolioImagesChange(index, [...item.images, ...newImages]))} />
                        </div>
                    </div>
                ))}
                <button onClick={addPortfolioItem} className="mt-4 px-4 py-2 border-2 border-brand-green-400 text-brand-green-400 hover:bg-brand-green-400 hover:text-brand-dark transition-colors">Add Portfolio Item</button>
            </CmsSection>

            {/* Footer Section */}
            <CmsSection title="Footer Section">
                <CmsLabel>Copyright Text</CmsLabel>
                <CmsInput
                    type="text"
                    value={localData.footer.copyright}
                    onChange={e => handleFooterChange(e.target.value)}
                />
            </CmsSection>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-6 bg-brand-dark border-t-2 border-brand-green-900">
          <button onClick={handleSave} className="w-full px-8 py-4 bg-brand-green-500 text-brand-dark font-bold uppercase tracking-widest hover:bg-brand-green-600 transition-colors">
            Save Changes
          </button>
        </div>
      </div>
    </>
  );
};

export default CMSPanel;