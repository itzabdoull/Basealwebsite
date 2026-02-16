
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SERVICES, ALL_CORE_SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Our Core Services</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Comprehensive HVAC Solutions</h2>
          <p className="text-gray-600 text-lg">
            From emergency repairs to precision installations, we offer a full suite of services to keep your air clean and your temperature perfect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {SERVICES.map((service) => (
            <div key={service.id} className="group bg-gray-50 p-8 rounded-3xl border border-transparent hover:border-blue-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <button className="flex items-center gap-2 text-blue-600 font-bold group-hover:translate-x-2 transition-transform">
                Get a Quote <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-blue-900 rounded-[3rem] p-8 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-50"></div>
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="lg:w-2/3">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">All Services We Provide:</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6">
                {ALL_CORE_SERVICES.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-blue-100">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                    <span className="text-sm md:text-base">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/3 flex flex-col gap-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/20 p-6 rounded-2xl">
                <p className="text-white font-medium mb-1">Residential & Commercial</p>
                <p className="text-blue-200 text-sm">We handle everything from single home units to large office HVAC systems.</p>
              </div>
              <a href="#contact" className="w-full py-4 bg-white text-blue-900 font-bold rounded-xl text-center shadow-lg hover:bg-blue-50 transition-colors">
                Book a Free Inspection
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
