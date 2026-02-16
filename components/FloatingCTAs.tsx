
import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const FloatingCTAs: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      {/* WhatsApp Button */}
      <a 
        href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="group flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 relative"
        aria-label="WhatsApp"
      >
        <MessageCircle size={30} />
        <span className="absolute right-full mr-3 bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
      </a>

      {/* Call Button */}
      <a 
        href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} 
        className="group flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 relative"
        aria-label="Call Us"
      >
        <Phone size={28} />
        <span className="absolute right-full mr-3 bg-white text-gray-900 px-3 py-1.5 rounded-lg text-sm font-bold shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Call Now
        </span>
      </a>
    </div>
  );
};

export default FloatingCTAs;
