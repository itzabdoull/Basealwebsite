
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Star } from 'lucide-react';
import { NAV_LINKS, BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-2 rounded-lg">
              <span className="text-white font-black text-xl">B</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-bold text-xl leading-none ${isScrolled ? 'text-gray-900' : 'text-white'}`}>BASSEAL</span>
              <span className={`text-xs font-semibold tracking-widest ${isScrolled ? 'text-blue-600' : 'text-blue-300'}`}>HVAC SERVICES</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                className={`font-medium transition-colors hover:text-blue-600 ${isScrolled ? 'text-gray-700' : 'text-white'}`}
              >
                {link.label}
              </a>
            ))}
            <a 
              href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} 
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-full font-bold shadow-lg transition-transform hover:scale-105"
            >
              <Phone size={18} />
              {BUSINESS_INFO.phone}
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className={isScrolled ? 'text-gray-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-gray-900' : 'text-white'} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-white z-[60] lg:hidden transition-transform duration-300 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full p-6">
          <div className="flex justify-between items-center mb-10">
            <span className="font-bold text-2xl text-blue-600">BASSEAL HVAC</span>
            <button onClick={() => setIsOpen(false)}><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-6">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.href} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-bold text-gray-800 border-b border-gray-100 pb-2"
              >
                {link.label}
              </a>
            ))}
            <a 
              href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} 
              className="flex items-center justify-center gap-3 bg-blue-600 text-white py-4 rounded-xl font-bold text-xl shadow-xl mt-4"
            >
              <Phone size={24} />
              Call Now
            </a>
          </div>
          <div className="mt-auto flex flex-col items-center gap-4 text-center">
            <div className="flex items-center gap-1 text-yellow-500">
               {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="text-gray-600 font-medium">5.0 Rated with 265+ Reviews</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
