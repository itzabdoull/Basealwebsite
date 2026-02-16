
import React from 'react';
import { CheckCircle2, ShieldCheck, Users, Award } from 'lucide-react';

const About: React.FC = () => {
  const highlights = [
    { icon: <ShieldCheck className="text-blue-600" />, title: "Certified Techs", desc: "Our team is fully trained and certified in all major HVAC brands." },
    { icon: <Users className="text-blue-600" />, title: "Customer Focused", desc: "We prioritize your comfort and satisfaction above all else." },
    { icon: <Award className="text-blue-600" />, title: "5-Star Service", desc: "Ranked as a top HVAC provider in Lagos with 265+ five-star reviews." },
    { icon: <CheckCircle2 className="text-blue-600" />, title: "Fast Response", desc: "Rapid dispatch to Pedro, Adeola St, and across the Lagos area." }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1621905251918-48416bd8575a?q=80&w=2069&auto=format&fit=crop" 
                alt="HVAC installation" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-0 right-0 bg-blue-600 text-white p-8 rounded-tl-3xl shadow-xl">
                <span className="text-4xl font-black block">10+</span>
                <span className="text-sm font-semibold uppercase tracking-wider">Years Experience</span>
              </div>
            </div>
            {/* Decorative background element */}
            <div className="absolute -z-10 -top-6 -left-6 w-32 h-32 bg-blue-200 rounded-full blur-3xl opacity-50"></div>
          </div>
          
          <div className="lg:w-1/2">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">About BASSEAL HVAC</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Your Most Trusted HVAC Partner in Lagos
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              At BASSEAL HVAC, we believe that climate control is more than just cooling; it's about creating a safe, healthy, and comfortable environment for your family and employees. With years of experience serving the Lagos community, we have built a reputation for excellence through transparent pricing and unmatched technical expertise.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
              <p className="italic text-gray-600 text-lg">
                "Our mission is to set a new standard for HVAC reliability in Nigeria. When you call Basseal, you're calling professionals who care about your comfort."
              </p>
              <div className="mt-4 font-bold text-gray-900">— The Basseal Team</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
