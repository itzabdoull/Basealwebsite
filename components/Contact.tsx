
import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock, Send } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Maintenance',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you ${formData.name}! Your request for ${formData.service} has been received. We will contact you shortly.`);
    setFormData({ name: '', email: '', phone: '', service: 'Maintenance', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Get In Touch</span>
            <h2 className="text-4xl font-extrabold text-gray-900 mb-8">Contact Us Today</h2>
            
            <div className="space-y-8">
              <div className="flex gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Our Location</h4>
                  <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Call Anytime</h4>
                  <a href={`tel:${BUSINESS_INFO.phone.replace(/\s/g, '')}`} className="text-gray-600 hover:text-blue-600 transition-colors text-xl font-medium">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <MessageCircle className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">WhatsApp Chat</h4>
                  <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-green-600 font-bold hover:underline">
                    Chat with an expert
                  </a>
                </div>
              </div>

              <div className="flex gap-5">
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center shrink-0">
                  <Clock className="text-blue-600" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-lg mb-1">Working Hours</h4>
                  <p className="text-gray-600 font-medium">{BUSINESS_INFO.hours}</p>
                  <p className="text-sm text-gray-400">Available for emergencies 24/7</p>
                </div>
              </div>
            </div>

            {/* Google Map Embed Placeholder */}
            <div className="mt-12 rounded-3xl overflow-hidden shadow-lg h-64 border border-gray-100 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.085816738947!2d3.3768461758866195!3d6.510842093481488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b8cf24702783d%3A0x5106744066269660!2s11%20Adeola%20St%2C%20Pedro%2C%20Lagos!5e0!3m2!1sen!2sng!4v1715000000000!5m2!1sen!2sng" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          <div className="lg:w-2/3">
            <div className="bg-gray-50 p-8 md:p-12 rounded-[3rem] border border-gray-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Request a Service Quote</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Enter your name" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="e.g. 0902 085 6177" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="example@email.com" 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Required Service</label>
                  <select 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                  >
                    <option>AC Maintenance</option>
                    <option>AC Repair</option>
                    <option>New Installation</option>
                    <option>Duct Cleaning</option>
                    <option>Commercial HVAC</option>
                  </select>
                </div>
                <div className="md:col-span-2 flex flex-col gap-2">
                  <label className="text-sm font-bold text-gray-700 ml-1">Additional Details</label>
                  <textarea 
                    rows={4} 
                    placeholder="Tell us about your HVAC needs..." 
                    className="w-full px-5 py-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                  ></textarea>
                </div>
                <div className="md:col-span-2">
                  <button 
                    type="submit" 
                    className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white py-5 rounded-xl font-bold text-xl shadow-xl transition-all"
                  >
                    <Send size={22} />
                    Send Request
                  </button>
                  <p className="text-center text-sm text-gray-400 mt-4 italic">
                    By submitting this form, you agree to be contacted by our HVAC specialists.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
