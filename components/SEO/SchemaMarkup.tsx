
import React from 'react';
import { CONTACT_INFO } from '../../constants';

const SchemaMarkup: React.FC = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Super Power Systems",
    "image": "https://picsum.photos/seed/sps-logo/800/600",
    "@id": "https://superpowersystems.com",
    "url": "https://superpowersystems.com",
    "telephone": CONTACT_INFO.phone,
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Industrial Area Phase II",
      "addressLocality": "Bangalore",
      "addressRegion": "Karnataka",
      "postalCode": "560058",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.9716,
      "longitude": 77.5946
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "19:00"
    },
    "sameAs": [
      "https://www.facebook.com/superpowersystems",
      "https://www.linkedin.com/company/superpowersystems"
    ],
    "priceRange": "$$$"
  };

  return (
    <script type="application/ld+json">
      {JSON.stringify(schema)}
    </script>
  );
};

export default SchemaMarkup;
