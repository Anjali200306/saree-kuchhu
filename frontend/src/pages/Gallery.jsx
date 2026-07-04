import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

const categories = ['All', 'Bridal', 'Party Wear', 'Daily Wear', 'Custom Designs'];

const designs = [
  { id: 1, category: 'Bridal', title: 'Golden bridal saree tassels', img: '🏅' },
  { id: 2, category: 'Party Wear', title: 'Crystal & pearl border', img: '💎' },
  { id: 3, category: 'Daily Wear', title: 'Simple cotton thread tassels', img: '🧵' },
  { id: 4, category: 'Custom Designs', title: 'Hand-painted beadwork', img: '🎨' },
  { id: 5, category: 'Bridal', title: 'Kanjeevaram silk tassels', img: '👰' },
  { id: 6, category: 'Party Wear', title: 'Festival special border', img: '🎉' },
];

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    categories.find(c => c.toLowerCase() === initialCategory.toLowerCase()) || 'All'
  );

  const filtered = activeCategory === 'All' ? designs : designs.filter(d => d.category === activeCategory);

  return (
    <div className="pt-28 pb-16">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="font-playfair text-4xl font-bold text-maroon text-center">Our Gallery</h1>
        <p className="text-center text-gray-600 mt-2 max-w-2xl mx-auto">
          Explore our curated collection of handcrafted saree kuchhu designs, from elegant daily wear to luxurious bridal sets.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition ${activeCategory === cat ? 'bg-maroon text-white border-maroon' : 'bg-white text-gray-600 border-gray-300 hover:border-maroon'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {filtered.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition">
              <div className="h-48 bg-gold-pale flex items-center justify-center text-6xl">{item.img}</div>
              <div className="p-4">
                <h4 className="font-playfair text-xl text-maroon">{item.title}</h4>
                <span className="text-sm text-gold">{item.category}</span>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No designs in this category yet.</p>
        )}
      </div>
    </div>
  );
};

export default Gallery;