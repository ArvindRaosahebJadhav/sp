
import React, { useState } from 'react';
import { CONTACT_INFO, ICONS } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Purchase',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! Our team will contact you shortly.");
    // In a real app, send to backend
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-slate-900 py-20 relative">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-black text-white mb-4">Contact Us</h1>
          <p className="text-gray-400 max-w-xl mx-auto">Get expert advice and instant quotes for your power needs.</p>
        </div>
      </div>

      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Details */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl">
                <h2 className="text-2xl font-bold mb-8">Branch Office</h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="bg-white/20 p-3 rounded-lg h-min">
                      <ICONS.Phone />
                    </div>
                    <div>
                      <div className="text-blue-200 text-xs font-bold uppercase mb-1">Call Us</div>
                      <div className="font-bold">{CONTACT_INFO.phone}</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/20 p-3 rounded-lg h-min">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                    </div>
                    <div>
                      <div className="text-blue-200 text-xs font-bold uppercase mb-1">Email Us</div>
                      <div className="font-bold">{CONTACT_INFO.email}</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="bg-white/20 p-3 rounded-lg h-min">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                    </div>
                    <div>
                      <div className="text-blue-200 text-xs font-bold uppercase mb-1">Our Location</div>
                      <div className="font-bold leading-tight">{CONTACT_INFO.address}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-100 p-8 rounded-3xl">
                <h3 className="text-lg font-bold mb-4">Business Hours</h3>
                <div className="flex justify-between text-gray-600 mb-2">
                  <span>Monday - Saturday</span>
                  <span className="font-semibold">9AM - 7PM</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Sunday</span>
                  <span className="text-red-500 font-bold">Closed</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white p-10 rounded-3xl shadow-2xl border border-gray-100">
                <h2 className="text-3xl font-black text-gray-900 mb-8">Send a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                      <input 
                        type="text" 
                        required 
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-900 outline-none transition" 
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                      <input 
                        type="tel" 
                        required 
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-900 outline-none transition" 
                        placeholder="+91 00000 00000"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Service Required</label>
                    <select 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-900 outline-none transition"
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                    >
                      <option>Purchase New Generator</option>
                      <option>Rental Services</option>
                      <option>AMC / Maintenance</option>
                      <option>Installation Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Your Message</label>
                    <textarea 
                      rows={5} 
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-900 outline-none transition" 
                      placeholder="Tell us about your power requirements..."
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                    ></textarea>
                  </div>
                  <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white py-4 rounded-xl font-black text-lg transition shadow-xl hover:scale-[1.02]">
                    SUBMIT INQUIRY
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[450px] w-full bg-gray-200">
        <iframe 
          title="Super Power Systems Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.0373846176374!2d77.5312!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzEnNTIuMyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
