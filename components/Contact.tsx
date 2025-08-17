import React from 'react';
import SectionWrapper from './SectionWrapper';
import { WhatsappIcon } from './Icons';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
    (e.target as HTMLFormElement).reset();
  };

  return (
    <SectionWrapper id="contact" className="bg-brand-dark text-brand-off-white">
      <div className="grid md:grid-cols-2 gap-16">
        {/* Left Column: Info & WhatsApp */}
        <div className="flex flex-col justify-center">
          <h2 className="font-mono text-sm uppercase tracking-widest text-brand-green-400">Let's Connect</h2>
          <h3 className="mt-2 text-4xl md:text-5xl font-black uppercase tracking-tighter">
            Have a Project in Mind?
          </h3>
          <p className="mt-6 text-lg text-brand-off-white/80">
            Fill out the form to send us a message, or if you prefer a more direct approach, reach out via WhatsApp. We're ready to discuss your fumigation and renovation needs.
          </p>
           <div className="mt-8 font-mono text-sm uppercase text-brand-off-white">
            <span className="text-brand-green-400">Hours:</span> Mon-Fri, 8:00 AM - 6:00 PM
          </div>
          <a
            href="https://wa.me/1234567890" // Placeholder number
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center gap-3 px-8 py-4 border-2 border-brand-green-500 bg-brand-green-500 text-brand-dark self-start font-bold uppercase tracking-widest transition-all duration-300 transform hover:-translate-y-1 hover:bg-brand-green-600 hover:border-brand-green-600"
          >
            <div className="w-6 h-6"><WhatsappIcon /></div>
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Right Column: Contact Form */}
        <div>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="name" className="block font-mono text-sm uppercase text-brand-off-white/80 mb-2">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full p-3 bg-brand-dark border-2 border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-mono text-sm uppercase text-brand-off-white/80 mb-2">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full p-3 bg-brand-dark border-2 border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="service" className="block font-mono text-sm uppercase text-brand-off-white/80 mb-2">Service of Interest</label>
              <select
                id="service"
                name="service"
                required
                className="w-full p-3 bg-brand-dark border-2 border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%234ade80' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: 'right 0.5rem center',
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '1.5em 1.5em',
                }}
              >
                <option>Fumigation</option>
                <option>Renovation</option>
                <option>Both</option>
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block font-mono text-sm uppercase text-brand-off-white/80 mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full p-3 bg-brand-dark border-2 border-brand-off-white/30 focus:border-brand-green-400 focus:outline-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="w-full px-8 py-4 border-2 border-brand-green-400 bg-transparent text-brand-green-400 hover:bg-brand-green-400 hover:text-brand-dark font-bold uppercase tracking-widest transition-all duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Contact;