
import React from 'react';
import { Link } from 'react-router-dom';
import { ICONS, CONTACT_INFO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[650px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 opacity-50">
          <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1920" alt="Industrial Diesel Generator" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 via-blue-900/70 to-red-900/20"></div>
        
        <div className="container mx-auto px-4 relative z-10 text-white">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8 animate-in slide-in-from-left-4 duration-700">
              <span className="bg-red-600 text-white text-xs font-black px-4 py-1.5 rounded-sm uppercase tracking-[0.2em]">
                Authorized Dealer
              </span>
              <span className="h-0.5 w-16 bg-red-600"></span>
              <span className="text-white font-bold tracking-tight text-sm uppercase">Mahindra Powerol</span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black mb-8 leading-[1] tracking-tighter animate-in slide-in-from-left-6 duration-1000">
              Power That <span className="text-red-600">Drives</span> The Nation.
            </h1>
            <p className="text-xl md:text-2xl mb-12 text-gray-200 leading-relaxed font-medium max-w-2xl animate-in slide-in-from-left-8 duration-1200">
              Leading the industrial energy sector with high-performance Mahindra Powerol Diesel Generators. Reliable. Efficient. Unstoppable.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 animate-in slide-in-from-bottom-10 duration-1500">
              <Link to="/products" className="bg-red-600 hover:bg-red-700 text-white px-10 py-5 rounded-lg font-black text-xl shadow-2xl flex items-center justify-center gap-3 transition-all hover:-translate-y-1">
                OUR PRODUCTS <ICONS.ChevronRight />
              </Link>
              <Link to="/contact" className="bg-white/5 hover:bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white px-10 py-5 rounded-lg font-black text-xl flex items-center justify-center gap-2 transition-all hover:-translate-y-1">
                GET QUOTE
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stat Card */}
        <div className="hidden lg:block absolute bottom-16 right-16 bg-white p-10 rounded-sm border-l-8 border-red-600 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.5)] max-w-xs animate-in zoom-in-50 duration-1000">
          <div className="text-blue-900 font-black text-sm uppercase tracking-widest mb-2">Service Excellence</div>
          <div className="text-4xl font-black text-gray-900 mb-6 tracking-tighter">24/7 SUPPORT</div>
          <p className="text-gray-500 font-medium leading-relaxed mb-6">Zero downtime commitment with round-the-clock maintenance and breakdown engineers.</p>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-3">
              {[1,2,3,4].map(i => <img key={i} src={`https://i.pravatar.cc/150?u=${i+10}`} className="w-10 h-10 rounded-full border-2 border-white object-cover" />)}
            </div>
            <div className="text-xs font-black text-blue-900 bg-blue-50 px-3 py-1.5 rounded-full">5k+ HAPPY CLIENTS</div>
          </div>
        </div>
      </section>

      {/* Trust Badge Section */}
      <section className="bg-white py-16 border-b border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-12 opacity-80 grayscale hover:grayscale-0 transition-all duration-500">
             <img src="https://upload.wikimedia.org/wikipedia/commons/e/e0/Mahindra_Powerol_logo.png" alt="Mahindra Powerol" className="h-14 object-contain" />
             <div className="flex items-center gap-3 text-blue-900 font-black text-2xl tracking-tighter">
               <svg className="w-12 h-12 text-red-600" viewBox="0 0 24 24" fill="currentColor"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/></svg>
               ISO 9001:2015
             </div>
             <div className="text-3xl font-black text-blue-900 tracking-tight">SINCE 2012</div>
             <div className="text-xl font-black flex items-center gap-3 text-gray-400">
                <span className="text-red-600 font-black">★★★★★</span>
                4.9 RATING
             </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-32 bg-slate-50 relative">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto mb-20">
            <h2 className="text-red-600 font-black tracking-[0.3em] uppercase text-sm mb-6">Our Capabilities</h2>
            <h3 className="text-5xl md:text-6xl font-black text-blue-900 mb-8 leading-tight tracking-tighter">Industrial Power Solutions For Every Scale</h3>
            <p className="text-gray-600 text-xl font-medium leading-relaxed">We deliver engineering excellence across the entire lifecycle of power generation systems.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { title: "Genset Sales", desc: "Premium Mahindra Powerol models (15-625 kVA) with zero-mile reliability.", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
              { title: "Rental Fleet", desc: "Flexible mobile acoustic DG sets for industrial projects and events.", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              { title: "Expert Setup", desc: "Turnkey installation, civil foundations, and electrical commissioning.", icon: "M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" },
              { title: "Full AMC", desc: "Preventive maintenance and genuine OEM parts to maximize uptime.", icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
            ].map((s, i) => (
              <div key={i} className="group bg-white p-10 rounded-xl shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-blue-50 text-red-600 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-red-600 group-hover:text-white transition-all duration-300 transform group-hover:rotate-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={s.icon}></path></svg>
                </div>
                <h4 className="text-2xl font-black text-gray-900 mb-5">{s.title}</h4>
                <p className="text-gray-500 font-medium leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Red Alert CTA Section */}
      <section className="bg-red-600 py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-16">
            <div className="max-w-3xl text-center lg:text-left">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">STOP POWER LOSS TODAY</h2>
              <p className="text-red-50 text-xl font-medium leading-relaxed">Secure your business continuity with Super Power Systems. Our engineers are ready for your site assessment.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
              <Link to="/contact" className="bg-white hover:bg-gray-100 text-red-600 px-12 py-5 rounded-lg font-black text-xl shadow-2xl transition-all active:scale-95 text-center">
                REQUEST A QUOTE
              </Link>
              <a href={`tel:${CONTACT_INFO.phone}`} className="bg-blue-900 hover:bg-blue-800 text-white px-12 py-5 rounded-lg font-black text-xl shadow-2xl transition-all flex items-center justify-center gap-3 active:scale-95">
                <ICONS.Phone /> CALL OUR EXPERTS
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
