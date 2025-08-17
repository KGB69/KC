import React, { createContext, useState, useEffect, useContext } from 'react';

// --- Data Structures ---
interface Service {
  icon: 'fumigation' | 'renovation';
  title: string;
  description: string;
  features: string[];
}

interface PortfolioItem {
  images: string[];
  alt: string;
  label: string;
  location: string;
  description: string;
}

interface CmsData {
  logoUrl: string;
  about: {
    title: string;
    body: string[];
  };
  services: Service[];
  portfolio: PortfolioItem[];
  footer: {
    copyright: string;
  };
}

interface CMSContextType {
  data: CmsData;
  setData: React.Dispatch<React.SetStateAction<CmsData>>;
}

// --- Default Content ---
const defaultCMSData: CmsData = {
  logoUrl: '',
  about: {
    title: 'From Foundation to Finish',
    body: [
      'Verdant Structural operates on a core principle: a truly revitalized space must be both structurally sound and biologically safe. We recognized a critical gap between pest control and construction—a disconnect that often leads to recurring issues and incomplete solutions.',
      "Our integrated approach ensures that when we renovate, we're not just covering up problems. We're building on a foundation that's been meticulously cleared of any threats. This dual expertise in fumigation and renovation allows us to deliver holistic, lasting results, transforming compromised properties into secure, healthy, and beautifully crafted environments.",
    ],
  },
  services: [
    {
      icon: 'fumigation',
      title: 'Structural Fumigation',
      description: 'Comprehensive eradication of wood-destroying insects and other pests. We ensure complete structural integrity and safety.',
      features: ['Termite & Borer Control', 'Pre-Construction Soil Treatment', 'Container & Commodity Fumigation', 'ISPM-15 Export Compliance'],
    },
    {
      icon: 'renovation',
      title: 'Building Renovation',
      description: 'Transforming spaces with a focus on durability, function, and minimalist aesthetics. From single rooms to full-scale remodels.',
      features: ['Structural Repairs & Reinforcement', 'Interior & Exterior Remodeling', 'Custom Carpentry & Finishes', 'Project Management'],
    },
  ],
  portfolio: [
    { 
      images: ['https://picsum.photos/seed/renovate1/800/600'], 
      alt: 'Modern kitchen renovation', 
      label: 'Kitchen Overhaul', 
      location: 'Downtown Loft',
      description: 'Complete overhaul of a downtown loft kitchen, focusing on open-concept design and industrial-grade appliances. Custom concrete countertops were poured on-site, and bespoke cabinetry was installed to maximize storage. The project also involved rerouting plumbing and electrical to accommodate the new layout, ensuring full compliance with city codes.'
    },
    { 
      images: ['https://picsum.photos/seed/renovate2/800/600'], 
      alt: 'Structural beam repair', 
      label: 'Structural Fortification', 
      location: 'Heritage Building',
      description: 'Reinforcement of primary support beams in a century-old heritage building. After a thorough structural analysis, we sistered new LVL beams alongside the original timber and secured them with high-tensile steel bolts. All work was performed with minimal disruption to the building\'s historical facade.'
    },
    { 
      images: ['https://picsum.photos/seed/renovate3/800/600'], 
      alt: 'Exterior facade update', 
      label: 'Facade Modernization', 
      location: 'Suburban Office',
      description: 'Modernization of a 1980s office building exterior. The project involved stripping the original facade, upgrading insulation, and installing a new, energy-efficient composite paneling system. New double-glazed windows were fitted to improve thermal performance.'
    },
    { 
      images: ['https://picsum.photos/seed/renovate4/800/600'], 
      alt: 'Minimalist bathroom design', 
      label: 'Bathroom Sanctum', 
      location: 'Residential Home',
      description: 'Transformation of a cramped, outdated bathroom into a minimalist, spa-like sanctum. Features include a curbless walk-in shower with a linear drain, wall-mounted fixtures to create a sense of space, and large-format porcelain tiles for a seamless look. A custom floating vanity provides storage without visual bulk.'
    },
  ],
  footer: {
    copyright: 'Verdant Structural Inc.',
  },
};


// --- Context Definition ---
const CMSContext = createContext<CMSContextType | undefined>(undefined);


// --- Provider Component ---
export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [data, setData] = useState<CmsData>(defaultCMSData);

  // Load data from localStorage on initial render
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('cmsData');
      if (savedData) {
        // Merge saved data with default data to prevent crashes if structure changed
        const parsedData = JSON.parse(savedData);
        setData(prevData => ({ ...defaultCMSData, ...parsedData }));
      }
    } catch (error) {
      console.error("Failed to load CMS data from localStorage", error);
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('cmsData', JSON.stringify(data));
    } catch (error) {
      console.error("Failed to save CMS data to localStorage", error);
    }
  }, [data]);

  return (
    <CMSContext.Provider value={{ data, setData }}>
      {children}
    </CMSContext.Provider>
  );
};

// --- Custom Hook for easy context access ---
export const useCMS = (): CMSContextType => {
  const context = useContext(CMSContext);
  if (context === undefined) {
    throw new Error('useCMS must be used within a CMSProvider');
  }
  return context;
};