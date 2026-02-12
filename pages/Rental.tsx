
import React from 'react';
import { Link } from 'react-router-dom';

const Rental: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-blue-900 py-24 relative overflow-hidden">
         <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6">Power On Demand</h1>
            <p className="text-blue-100 text-xl max-w-2xl mx-auto">Short-term and long-term rental solutions for your emergency backup and event needs.</p>
         </div>
         <div className="absolute top-0 left-0 w-full h-full opacity-10">
           <img src="https://picsum.photos/seed/rental/1920/600" className="w-full h-full object-cover" />
         </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-amber-500 font-bold mb-4 uppercase">Reliable Fleet</h2>
              <h3 className="text-4xl font-black text-gray-900 mb-8">24/7 Rental Support</h3>
              <ul className="space-y-6">
                {[
                  "Mobile acoustic DG sets from 15 kVA to 500 kVA",
                  "Expert team for onsite cabling and setup",
                  "Immediate dispatch for emergency breakdown",
                  "Fuel management services included",
                  "Competitive daily, weekly, and monthly rates"
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-start">
                    <div className="bg-green-100 text-green-600 p-1 rounded-full mt-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-12">
                <Link to="/contact" className="bg-blue-900 text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-blue-800 transition">
                  REQUEST RENTAL QUOTE
                </Link>
              </div>
            </div>
            <div className="relative">
              <img src="https://picsum.photos/seed/genset-rental/800/600" alt="Generator Rental" className="rounded-3xl shadow-2xl" />
              <div className="absolute -bottom-6 -left-6 bg-amber-500 text-white p-8 rounded-2xl shadow-xl max-w-[200px]">
                <div className="text-4xl font-black mb-1">50+</div>
                <div className="text-sm font-bold uppercase leading-tight">Gensets in our fleet</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rental;
