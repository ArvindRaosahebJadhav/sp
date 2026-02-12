
import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-20 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Bio */}
          <div>
            <div className="mb-8">
              <img 
                src="https://storage.googleapis.com/a1aa/image/S8N9e1uM8pI_RkYt0x3p6nFqY8rV2s9-vS9e1uM8pI.png" 
                alt="Super Power Systems" 
                className="h-16 brightness-0 invert object-contain"
              />
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Leading Authorized Mahindra Powerol dealer. Providing high-performance, eco-friendly, and reliable diesel generator solutions for diverse industrial needs.
            </p>
            <div className="flex gap-4">
              <a href="#" className="bg-blue-800 p-3 rounded-lg hover:bg-red-600 transition-colors duration-300">
                <span className="sr-only">Facebook</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/></svg>
              </a>
              <a href="#" className="bg-blue-800 p-3 rounded-lg hover:bg-red-600 transition-colors duration-300">
                <span className="sr-only">LinkedIn</span>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z"/></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-black mb-8 border-b-2 border-red-600 pb-2 inline-block">Our Range</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link to="/products" className="hover:text-red-500 transition">Small DG Sets (15-30 kVA)</Link></li>
              <li><Link to="/products" className="hover:text-red-500 transition">Medium DG Sets (32-125 kVA)</Link></li>
              <li><Link to="/products" className="hover:text-red-500 transition">Heavy Duty (160-625 kVA)</Link></li>
              <li><Link to="/rental" className="hover:text-red-500 transition">Rental Fleet</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-black mb-8 border-b-2 border-red-600 pb-2 inline-block">Expert Care</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li><Link to="/services" className="hover:text-red-500 transition">Precision Installation</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition">Comprehensive AMC</Link></li>
              <li><Link to="/services" className="hover:text-red-500 transition">24/7 Breakdown Support</Link></li>
              <li><Link to="/contact" className="hover:text-red-500 transition">OEM Spare Parts</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xl font-black mb-8 border-b-2 border-red-600 pb-2 inline-block">Office</h4>
            <ul className="space-y-5 text-gray-400">
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                <span className="font-medium">{CONTACT_INFO.address}</span>
              </li>
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                <span className="font-bold">{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex gap-4">
                <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                <span className="font-medium">{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-10 flex flex-col md:flex-row justify-between items-center text-sm font-bold text-gray-500 uppercase tracking-widest">
          <p>© 2024 Super Power Systems. Designed for Industrial Excellence.</p>
          <p className="mt-4 md:mt-0 text-red-600">Authorized Mahindra Powerol Dealer</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
