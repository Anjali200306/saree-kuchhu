import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const categories = ['All', 'Bridal', 'Party Wear', 'Daily Wear', 'Custom Designs'];

// ----- Folder and product mapping -----
const categoryFolders = {
  Bridal: 'bridal_bridal',
  'Party Wear': 'party_party',
  'Daily Wear': 'daily_daily',
  'Custom Designs': 'custom_custom',
};

const productPrefixes = {
  Bridal: 'BRD',
  'Party Wear': 'PRT',
  'Daily Wear': 'DLY',
  'Custom Designs': 'CSM',
};

// Only generate a limited set for Bridal and Party
const productRanges = {
  Bridal: { start: 1, end: 16 },    // Only BRD001–BRD016
  'Party Wear': { start: 1, end: 14 }, // Only PRT001–PRT014
  'Daily Wear': { start: 1, end: 14 }, // Keep all 14
  'Custom Designs': { start: 1, end: 10 }, // Keep all 10
};

const pad = (num, size = 3) => String(num).padStart(size, '0');

// Generate all products dynamically
const allProducts = [];
Object.entries(productPrefixes).forEach(([category, prefix]) => {
  const range = productRanges[category];
  const folder = categoryFolders[category];
  for (let i = range.start; i <= range.end; i++) {
    const id = `${prefix}${pad(i)}`;
    const images = [
      `/images/${folder}/${id}.jpeg`,
      `/images/${folder}/${id}zoom1.jpeg`,
      `/images/${folder}/${id}zoom2.jpeg`,
    ];
    allProducts.push({
      id,
      category,
      title: `${category} Design ${id}`,
      images,
    });
  }
});

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    categories.find(c => c.toLowerCase() === initialCategory.toLowerCase()) || 'All'
  );

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Filter products based on active category – show ALL, no pagination
  const filtered = activeCategory === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === activeCategory);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
  };

  const openModal = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProduct(null);
    document.body.style.overflow = 'auto';
  };

  const nextImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProduct.images.length);
    }
  };

  const prevImage = () => {
    if (selectedProduct) {
      setCurrentImageIndex((prev) => (prev - 1 + selectedProduct.images.length) % selectedProduct.images.length);
    }
  };

  const handleImageError = (e) => {
    e.target.onerror = null;
    e.target.src = '';
    e.target.className = 'w-full h-full object-cover bg-gold-pale';
    e.target.alt = '📷';
    const parent = e.target.parentElement;
    if (!parent.querySelector('.placeholder-icon')) {
      const div = document.createElement('div');
      div.className = 'placeholder-icon absolute inset-0 flex items-center justify-center text-6xl text-gray-300 bg-gold-pale';
      div.textContent = '📷';
      parent.appendChild(div);
    }
    e.target.style.display = 'none';
  };

  return (
    <div className="pt-28 pb-16">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="font-playfair text-4xl font-bold text-maroon text-center">Our Gallery</h1>
        <p className="text-center text-gray-600 mt-2 max-w-2xl mx-auto">
          Explore our curated collection of handcrafted saree kuchhu designs, from elegant daily wear to luxurious bridal sets.
        </p>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-6 py-2 rounded-full border transition ${
                activeCategory === cat
                  ? 'bg-maroon text-white border-maroon'
                  : 'bg-white text-gray-600 border-gray-300 hover:border-maroon'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {filtered.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition group cursor-pointer"
              onClick={() => openModal(product)}
            >
              <div className="h-64 overflow-hidden bg-gold-pale relative">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  loading="lazy"
                  onError={handleImageError}
                />
              </div>
              <div className="p-4">
                <h4 className="font-playfair text-xl text-maroon">{product.title}</h4>
                <span className="text-sm text-gold">{product.category}</span>
                <div className="mt-1 text-xs text-gray-400">
                  {product.images.length} angle{product.images.length > 1 ? 's' : ''}
                </div>
                <div className="mt-2 text-xs text-gray-400">ID: {product.id}</div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 mt-10">No products in this category yet.</p>
        )}
      </div>

      {/* ===== MODAL ===== */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          onClick={closeModal}
        >
          <div
            className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-maroon transition text-2xl z-10"
            >
              <FaTimes />
            </button>

            <h2 className="font-playfair text-2xl font-bold text-maroon mb-4 pr-8">
              {selectedProduct.title}
            </h2>

            <div className="relative group bg-gray-100 rounded-lg min-h-[300px] flex items-center justify-center">
              <img
                src={selectedProduct.images[currentImageIndex]}
                alt={`${selectedProduct.title} - view ${currentImageIndex + 1}`}
                className="w-full h-auto max-h-[60vh] object-contain rounded-lg"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '';
                  e.target.className = 'w-full h-auto max-h-[60vh] object-contain rounded-lg';
                  e.target.alt = '📷';
                  const parent = e.target.parentElement;
                  if (!parent.querySelector('.modal-placeholder')) {
                    const div = document.createElement('div');
                    div.className = 'modal-placeholder absolute inset-0 flex items-center justify-center text-6xl text-gray-300';
                    div.textContent = '📷';
                    parent.appendChild(div);
                  }
                  e.target.style.display = 'none';
                }}
              />

              {selectedProduct.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-maroon p-2 rounded-full shadow-lg transition"
                  >
                    <FaChevronLeft />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-maroon p-2 rounded-full shadow-lg transition"
                  >
                    <FaChevronRight />
                  </button>
                </>
              )}
            </div>

            {selectedProduct.images.length > 1 && (
              <div className="flex gap-3 mt-4 overflow-x-auto pb-2 justify-center flex-wrap">
                {selectedProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                      idx === currentImageIndex
                        ? 'border-maroon shadow-md'
                        : 'border-gray-200 hover:border-gold'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = '';
                        e.target.className = 'w-full h-full object-cover bg-gold-pale flex items-center justify-center text-2xl';
                        e.target.alt = '📷';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="inline-block bg-gold-pale text-maroon text-sm px-4 py-1 rounded-full">
                {selectedProduct.category}
              </span>
              <span className="text-sm text-gray-400">ID: {selectedProduct.id}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;