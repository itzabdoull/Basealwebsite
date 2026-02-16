
import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS, BUSINESS_INFO } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
          <div className="lg:w-1/2">
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4 block">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">What Our Customers Say</h2>
            <p className="text-gray-600 text-lg">
              We take pride in our work, and it shows in our reviews. Join hundreds of satisfied customers in Lagos.
            </p>
          </div>
          <div className="flex flex-col items-center bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
            <div className="flex gap-1 text-yellow-500 mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <span className="text-3xl font-black text-gray-900">5.0 / 5.0</span>
            <span className="text-sm font-bold text-gray-500 uppercase tracking-widest">Based on {BUSINESS_INFO.reviewsCount} Reviews</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((review) => (
            <div key={review.id} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all">
              <Quote size={40} className="text-blue-50 absolute top-8 right-8" />
              <div className="flex gap-0.5 text-yellow-400 mb-6">
                {[...Array(review.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
              </div>
              <p className="text-gray-700 text-lg mb-8 italic relative z-10">
                "{review.text}"
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-bold text-blue-600 text-xl">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.name}</h4>
                  <span className="text-xs text-gray-400 uppercase font-semibold">{review.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href="#" 
            className="inline-flex items-center gap-2 text-gray-900 font-bold border-b-2 border-blue-600 pb-1 hover:text-blue-600 transition-colors"
          >
            Read more reviews on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
