
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Intro */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <img src="https://picsum.photos/seed/office/800/600" alt="Office" className="rounded-3xl shadow-2xl" />
            </div>
            <div className="lg:w-1/2">
              <h2 className="text-amber-500 font-bold mb-4 uppercase tracking-widest">About Super Power Systems</h2>
              <h1 className="text-4xl md:text-5xl font-black text-blue-900 mb-8 leading-tight">Your Trusted Power Partner Since 2012</h1>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Super Power Systems has established itself as a leader in the power backup industry. As an authorized Mahindra Powerol dealer, we represent the pinnacle of Indian engineering and reliability.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="border-l-4 border-amber-500 pl-4">
                  <div className="text-3xl font-black text-blue-900">12+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-tighter">Years Exp</div>
                </div>
                <div className="border-l-4 border-amber-500 pl-4">
                  <div className="text-3xl font-black text-blue-900">2000+</div>
                  <div className="text-sm text-gray-500 uppercase tracking-tighter">Units Installed</div>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                Our mission is to empower Indian businesses with green, silent, and efficient power solutions that drive growth without interruption.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-blue-900 mb-4">Why Mahindra Generators?</h2>
            <div className="w-20 h-1.5 bg-amber-500 mx-auto rounded-full"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-blue-900">
              <h3 className="text-xl font-bold mb-4">Fuel Efficiency</h3>
              <p className="text-gray-500">Industry-leading fuel economy ensures your operating costs remain the lowest in the segment.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-blue-900">
              <h3 className="text-xl font-bold mb-4">Low Maintenance</h3>
              <p className="text-gray-500">Mahindra engines are built for rugged Indian conditions, requiring minimal intervention.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-sm border-t-4 border-blue-900">
              <h3 className="text-xl font-bold mb-4">Eco-Friendly</h3>
              <p className="text-gray-500">Fully compliant with the latest CPCB norms for noise and emission levels.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
