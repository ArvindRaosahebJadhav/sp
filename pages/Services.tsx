
import React from 'react';

const Services: React.FC = () => {
  return (
    <div className="bg-white">
      <div className="bg-amber-500 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Installation & Maintenance</h1>
          <p className="text-amber-100 text-lg">World-class after-sales support for your Mahindra DG sets.</p>
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-black text-blue-900 mb-4">Our Service Portfolio</h2>
             <p className="text-gray-500 max-w-2xl mx-auto">We provide end-to-end technical support to ensure your generator operates at peak efficiency for years.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
             <div className="bg-slate-50 p-12 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-2xl transition-all">
               <h3 className="text-2xl font-black text-blue-900 mb-6">AMC Plans (Annual Maintenance)</h3>
               <p className="text-gray-600 mb-8 leading-relaxed">Our preventive maintenance contracts are designed to catch potential issues before they cause downtime.</p>
               <ul className="space-y-4 mb-8 text-gray-700">
                 <li>• 4 Preventive Maintenance visits per year</li>
                 <li>• Priority breakdown support (2-4 hours response)</li>
                 <li>• Genuine Mahindra spare parts & lubricants</li>
                 <li>• Free technical training for your operators</li>
               </ul>
               <button className="text-blue-900 font-bold border-b-2 border-blue-900 hover:text-amber-500 hover:border-amber-500 transition">View AMC Plans →</button>
             </div>

             <div className="bg-slate-50 p-12 rounded-3xl border border-gray-100 hover:bg-white hover:shadow-2xl transition-all">
               <h3 className="text-2xl font-black text-blue-900 mb-6">Expert Installation</h3>
               <p className="text-gray-600 mb-8 leading-relaxed">Correct installation is key to generator longevity. Our certified engineers manage the entire process.</p>
               <ul className="space-y-4 mb-8 text-gray-700">
                 <li>• Site survey & load analysis</li>
                 <li>• RCC foundation design and casting</li>
                 <li>• Civil, mechanical, and electrical integration</li>
                 <li>• Liasioning with local electricity board (if required)</li>
               </ul>
               <button className="text-blue-900 font-bold border-b-2 border-blue-900 hover:text-amber-500 hover:border-amber-500 transition">Get Installation Guide →</button>
             </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Detailed load survey of your facility." },
              { step: "02", title: "Site Prep", desc: "Foundation and acoustic planning." },
              { step: "03", title: "Setup", desc: "Professional installation & cabling." },
              { step: "04", title: "Handover", desc: "Commissioning and user training." }
            ].map((s, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-black text-white/10 mb-4">{s.step}</div>
                <h4 className="text-xl font-bold mb-2">{s.title}</h4>
                <p className="text-blue-200">{s.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-10 -right-4 w-8 h-px bg-white/20"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
