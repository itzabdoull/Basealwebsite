
import React from 'react';
import { Star, Phone, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1581094288338-2314dddb7bc3?q=80&w=2070&auto=format&fit=crop" 
          alt="HVAC Technician at work" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-blue-600/20 backdrop-blur-md border border-blue-400/30 text-blue-100 px-4 py-2 rounded-full mb-6">
            <div className="flex gap-0.5 text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <span className="text-sm font-bold uppercase tracking-wider">Top Rated in Lagos ({BUSINESS_INFO.reviewsCount} Reviews)</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Expert HVAC Solutions for <span className="text-blue-400 underline decoration-blue-500/50 underline-offset-8">Lagos Homes</span> & Offices
          </h1>
          
          <p className="text-lg md:text-xl text-blue-50 mb-10 leading-relaxed max-w-2xl">
            Stay cool with Basseal HVAC. We provide professional A/C maintenance, repair, and installation services across Lagos with a guaranteed 5-star experience.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <a 
              href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} 
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-white text-blue-900 hover:bg-blue-50 px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all transform hover:-translate-y-1"
            >
              <Phone size={22} className="text-blue-600" />
              Call Now
            </a>
            <a 
              href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-2xl transition-all transform hover:-translate-y-1"
            >
              <MessageCircle size={22} />
              WhatsApp Us
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6 text-white/70">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">5.0</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Google Rating</span>
            </div>
            <div className="h-10 w-[1px] bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">24/7</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Emergency Support</span>
            </div>
            <div className="h-10 w-[1px] bg-white/20"></div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">100%</span>
              <span className="text-xs uppercase tracking-widest font-semibold">Quality Guarantee</span>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
