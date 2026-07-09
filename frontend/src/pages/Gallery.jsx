import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaTimes, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { getAllProducts, getProductsByCategory } from '../data/products.js';
import gallery from '../assets/gallery.jpeg';

const categories = ['All', 'Bridal', 'Party Wear', 'Daily Wear', 'Custom Designs'];

const Gallery = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(
    categories.find(c => c.toLowerCase() === initialCategory.toLowerCase()) || 'All'
  );

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const filtered = activeCategory === 'All'
    ? getAllProducts
    : getProductsByCategory(activeCategory);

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
    <>
      {/* ===== GALLERY WITH VIBRANT BACKGROUND ===== */}
      <section
        className="pt-28 pb-16 bg-fixed bg-cover bg-center bg-no-repeat relative min-h-screen"
        style={{
          backgroundImage: `url(${gallery})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/30"></div>
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M50 10v10h10v10H50v10h-10V30H30V20h10V10h10zm-20 40v10h10v10H30v10h-10V60H10V50h10V40h10v10z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

        <div className="relative container mx-auto px-4 md:px-8 z-10">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-10">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
              Our Gallery
            </h1>
            <div className="flex justify-center mt-2">
              <svg width="120" height="6" viewBox="0 0 120 6">
                <path d="M10,3 Q30,1 60,3 T110,3" stroke="#fbbf24" strokeWidth="2" fill="none" strokeDasharray="2,2" />
              </svg>
            </div>
            <p className="text-gray-200 mt-4 text-lg font-light drop-shadow-md">
              Explore our curated collection of handcrafted saree kuchhu designs, from elegant daily wear to luxurious bridal sets.
            </p>
          </div>

          {/* Filter buttons – dark glass */}
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-6 py-2 rounded-full border transition ${
                  activeCategory === cat
                    ? 'bg-maroon text-white border-maroon shadow-lg'
                    : 'bg-black/20 backdrop-blur-sm text-white border-gold/30 hover:bg-black/40 hover:border-gold/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid – dark glass cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="bg-black/20 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-2xl transition duration-300 group cursor-pointer border border-gold/30 hover:border-gold/50 overflow-hidden"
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
                  <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold/40"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold/40"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-gold/40"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-gold/40"></div>
                </div>
                <div className="p-4">
                  <h4 className="font-playfair text-xl text-white drop-shadow-sm">{product.title}</h4>
                  <span className="text-sm text-gold">{product.category}</span>
                  <div className="mt-1 text-xs text-gray-300">
                    {product.images.length} angle{product.images.length > 1 ? 's' : ''}
                  </div>
                  <div className="mt-2 text-xs text-gray-400">ID: {product.id}</div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-gray-300 mt-10">No products in this category yet.</p>
          )}
        </div>
      </section>

      {/* ===== MODAL (kept white for readability) ===== */}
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
    </>
  );
};

export default Gallery;