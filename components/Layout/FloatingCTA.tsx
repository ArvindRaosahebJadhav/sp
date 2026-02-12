
import React from 'react';
import { CONTACT_INFO, ICONS } from '../../constants';

const FloatingCTA: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-4">
      {/* Call Button (Mobile Only) */}
      <a 
        href={`tel:${CONTACT_INFO.phone}`} 
        className="md:hidden bg-red-600 text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
        aria-label="Call Us"
      >
        <ICONS.Phone />
      </a>

      {/* WhatsApp Button */}
      <a 
        href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=Hi Super Power Systems, I need a quotation for a Mahindra Powerol Generator.`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white w-14 h-14 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <ICONS.WhatsApp />
      </a>
    </div>
  );
};

export default FloatingCTA;
