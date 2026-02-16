
import React from 'react';
import { Star, Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';
import { NAV_LINKS, BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-blue-950 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 border-b border-white/10 pb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <span className="text-white font-black text-xl">B</span>
              </div>
              <span className="font-bold text-2xl">BASSEAL HVAC</span>
            </div>
            <p className="text-blue-100/70 leading-relaxed">
              Premium cooling and heating solutions for Lagos and neighboring areas. Certified excellence in every job since 2014.
            </p>
            <div className="flex items-center gap-2 text-yellow-500">
               {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
               <span className="text-sm font-bold text-white ml-2">5.0 (265 Reviews)</span>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-blue-100/70 hover:text-white transition-colors">{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold">Services</h4>
            <ul className="space-y-4 text-blue-100/70">
              <li>Residential A/C Repair</li>
              <li>Commercial HVAC Systems</li>
              <li>Split Unit Installation</li>
              <li>Internal Duct Cleaning</li>
              <li>Emergency Maintenance</li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="text-xl font-bold">Connect With Us</h4>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors">
                  <Icon size={20} />
                </a>
              ))}
            </div>
            <div className="mt-4 p-4 bg-white/5 rounded-2xl border border-white/10">
              <p className="text-sm font-bold text-blue-300 uppercase tracking-widest mb-1">Service Area</p>
              <p className="text-sm text-blue-100">Pedro, Adeola St, Ikeja, Lekki, Victoria Island, and all Lagos districts.</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-blue-100/50">
          <p>© {new Date().getFullYear()} BASSEAL HVAC. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            Made with <Heart size={14} className="text-red-500 fill-red-500" /> for the Lagos Community.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
