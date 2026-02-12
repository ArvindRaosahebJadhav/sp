
import React, { useState } from 'react';

const Products: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', '15-30 kVA', '32-125 kVA', '160-625 kVA'];
  
  const products = [
    { id: 1, name: "Mahindra 15 kVA", kva: "15", range: "15-30 kVA", engine: "Mahindra 2-Cyl", image: "https://picsum.photos/seed/p1/400/300" },
    { id: 2, name: "Mahindra 25 kVA", kva: "25", range: "15-30 kVA", engine: "Mahindra 3-Cyl", image: "https://picsum.photos/seed/p2/400/300" },
    { id: 3, name: "Mahindra 32.5 kVA", kva: "32.5", range: "32-125 kVA", engine: "Mahindra Turbo", image: "https://picsum.photos/seed/p3/400/300" },
    { id: 4, name: "Mahindra 62.5 kVA", kva: "62.5", range: "32-125 kVA", engine: "Mahindra Turbo Charged", image: "https://picsum.photos/seed/p4/400/300" },
    { id: 5, name: "Mahindra 125 kVA", kva: "125", range: "32-125 kVA", engine: "Mahindra CRDe", image: "https://picsum.photos/seed/p5/400/300" },
    { id: 6, name: "Mahindra 250 kVA", kva: "250", range: "160-625 kVA", engine: "Mahindra Heavy Duty", image: "https://picsum.photos/seed/p6/400/300" },
    { id: 7, name: "Mahindra 500 kVA", kva: "500", range: "160-625 kVA", engine: "Mahindra V-Series", image: "https://picsum.photos/seed/p7/400/300" },
    { id: 8, name: "Mahindra 625 kVA", kva: "625", range: "160-625 kVA", engine: "Mahindra Flagship", image: "https://picsum.photos/seed/p8/400/300" },
  ];

  const filteredProducts = filter === 'All' ? products : products.filter(p => p.range === filter);

  return (
    <div className="bg-white">
      {/* Page Header */}
      <div className="bg-blue-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Our Generator Range</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Explore our collection of reliable Mahindra Powerol diesel generators designed for efficiency and long-lasting performance.
          </p>
        </div>
      </div>

      {/* Product List */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-8 py-3 rounded-full font-bold transition-all border-2 ${
                  filter === cat 
                  ? 'bg-blue-900 border-blue-900 text-white shadow-lg' 
                  : 'bg-white border-gray-200 text-gray-600 hover:border-blue-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map(p => (
              <div key={p.id} className="group bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-2xl transition-all">
                <div className="relative overflow-hidden h-56">
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 right-4 bg-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase">
                    {p.kva} kVA
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{p.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                    <svg className="w-4 h-4 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                    <span>{p.engine}</span>
                  </div>
                  <button className="w-full bg-blue-900 text-white py-3 rounded-lg font-bold hover:bg-blue-800 transition shadow-md">
                    INQUIRE NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
