
import React from 'react';

export const COLORS = {
  primary: 'blue-900', // Deep Navy Blue from logo
  secondary: 'red-600', // Energetic Red from lightning bolt
  accent: 'slate-100',
};

export const CONTACT_INFO = {
  phone: '+91 98765 43210',
  whatsapp: '919876543210',
  email: 'sales@superpowersystems.com',
  address: 'Plot No. 45, Industrial Area Phase II, Bangalore, Karnataka - 560058',
  hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
};

// Logo image path - assuming the uploaded image is named logo.png in the root
export const BRAND_ASSETS = {
  logo: 'https://storage.googleapis.com/a1aa/image/logo_placeholder.png', // Fallback placeholder if local not found, but user should provide actual path
};

export const ICONS = {
  Phone: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  WhatsApp: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 fill-current" viewBox="0 0 24 24">
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.89 4.44-9.892 9.886 0 2.125.593 3.302 1.558 4.983l-.994 3.635 3.728-.978zm9.958-6.733c-.269-.135-1.594-.786-1.841-.876-.246-.09-.427-.135-.607.135-.18.271-.696.876-.853 1.057-.157.181-.314.204-.583.069-.27-.135-1.138-.419-2.169-1.338-.802-.716-1.343-1.6-1.501-1.871-.158-.271-.017-.417.118-.552.122-.122.271-.317.407-.475.136-.158.181-.271.271-.452.09-.181.045-.339-.022-.475-.067-.136-.607-1.462-.831-2.004-.219-.527-.44-.455-.607-.464-.157-.008-.337-.01-.517-.01-.18 0-.472.068-.719.339-.247.271-.944.927-.944 2.26s.966 2.622 1.101 2.804c.135.181 1.901 2.903 4.606 4.069.643.277 1.146.442 1.538.567.646.205 1.234.176 1.7.106.519-.078 1.594-.651 1.819-1.282.225-.63.225-1.171.157-1.282-.068-.112-.248-.18-.517-.315z"/>
    </svg>
  ),
  ChevronRight: () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  ),
};
