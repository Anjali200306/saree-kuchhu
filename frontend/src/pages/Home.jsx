import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import heroBg from '../assets/hero-bg.jpg';

const Home = () => {
  return (
    <>
      {/* ===== FULL-SCREEN HERO ===== */}
      <section
        className="relative min-h-screen flex items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/55"></div>
        <div className="relative container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <span className="inline-block text-gold text-sm font-semibold tracking-[0.2em] uppercase bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20">
            Premium Handcrafted Studio
          </span>
          <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.15] mt-6">
            Where Every Thread is
            <br />
            <span className="text-yellow-300 italic">Tied with Love</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mt-6 leading-relaxed">
            Exquisite handmade saree kuchhu and beadwork for your most cherished moments.
            <br className="hidden md:block" />
            Crafted by artisans with over 6 years of expertise.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/contact" className="bg-maroon text-white px-10 py-3.5 rounded-full font-semibold hover:bg-red-900 transition shadow-lg">
              Book Appointment
            </Link>
            <Link to="/gallery" className="border-2 border-white text-white px-10 py-3.5 rounded-full font-semibold hover:bg-white hover:text-maroon transition">
              View Collection
            </Link>
            <a
              href="https://wa.me/919876543210?text=Hi%20Saree%20Kuchhu!%20I'd%20like%20to%20know%20more."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white px-10 py-3.5 rounded-full font-semibold inline-flex items-center gap-2 hover:bg-[#1DA851] transition shadow-lg"
            >
              <FaWhatsapp className="text-lg" />
              Chat Now
            </a>
          </div>
        </div>
      </section>

      {/* ===== STATS SECTION ===== */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <p className="font-playfair text-4xl font-bold text-maroon">500+</p>
              <p className="text-sm text-gray-500 mt-1">Happy Brides</p>
            </div>
            <div className="text-center">
              <p className="font-playfair text-4xl font-bold text-maroon">100%</p>
              <p className="text-sm text-gray-500 mt-1">Handcrafted</p>
            </div>
            <div className="text-center">
              <p className="font-playfair text-4xl font-bold text-maroon">6+</p>
              <p className="text-sm text-gray-500 mt-1">Years Experience</p>
            </div>
            <div className="text-center">
              <p className="font-playfair text-4xl font-bold text-maroon">100+</p>
              <p className="text-sm text-gray-500 mt-1">Unique Designs</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED COLLECTIONS WITH CORRECT PATHS ===== */}
      <section className="py-20 bg-gradient-to-b from-gold-pale/30 to-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">Explore</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-maroon mt-2">
              Featured Collections
            </h2>
            <p className="text-gray-600 mt-4 text-lg">
              Discover our most loved traditional and contemporary designs, meticulously handcrafted for elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Bridal */}
            <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 overflow-hidden border border-gold/10 hover:border-gold/30">
              <div className="h-64 overflow-hidden bg-gold-pale relative">
                <img
                  src="/images/bridal_bridal/BRD001.jpeg"
                  alt="Bridal Collection"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '';
                    e.target.className = 'w-full h-full object-cover bg-gold-pale';
                    const parent = e.target.parentElement;
                    if (!parent.querySelector('.placeholder-icon')) {
                      const div = document.createElement('div');
                      div.className = 'placeholder-icon absolute inset-0 flex items-center justify-center text-6xl text-gray-300';
                      div.textContent = '👰';
                      parent.appendChild(div);
                    }
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-2xl font-bold text-maroon">Bridal</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Heavy embellishments with silk threads, gold beads and stones – perfect for your big day.
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-gold">
                  <Link to="/gallery?category=bridal" className="inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Explore <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Custom */}
            <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 overflow-hidden border border-gold/10 hover:border-gold/30">
              <div className="h-64 overflow-hidden bg-gold-pale relative">
                <img
                  src="/images/custom_custom/CSM001.jpeg"
                  alt="Custom Designs"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '';
                    e.target.className = 'w-full h-full object-cover bg-gold-pale';
                    const parent = e.target.parentElement;
                    if (!parent.querySelector('.placeholder-icon')) {
                      const div = document.createElement('div');
                      div.className = 'placeholder-icon absolute inset-0 flex items-center justify-center text-6xl text-gray-300';
                      div.textContent = '🎨';
                      parent.appendChild(div);
                    }
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-2xl font-bold text-maroon">Custom Designs</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Personalised consultation, unique patterns, and material selection – your vision, our craft.
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-gold">
                  <Link to="/gallery?category=custom" className="inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Explore <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Daily */}
            <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 overflow-hidden border border-gold/10 hover:border-gold/30">
              <div className="h-64 overflow-hidden bg-gold-pale relative">
                <img
                  src="/images/daily_daily/DLY001.jpeg"
                  alt="Daily Wear"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = '';
                    e.target.className = 'w-full h-full object-cover bg-gold-pale';
                    const parent = e.target.parentElement;
                    if (!parent.querySelector('.placeholder-icon')) {
                      const div = document.createElement('div');
                      div.className = 'placeholder-icon absolute inset-0 flex items-center justify-center text-6xl text-gray-300';
                      div.textContent = '🧵';
                      parent.appendChild(div);
                    }
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="p-6">
                <h3 className="font-playfair text-2xl font-bold text-maroon">Daily Wear</h3>
                <p className="text-gray-500 text-sm mt-2 leading-relaxed">
                  Simple, neat, durable cotton or silk thread tassels designed for everyday elegance.
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-gold">
                  <Link to="/gallery?category=daily" className="inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Explore <FaArrowRight className="text-xs" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-maroon text-white px-8 py-3.5 rounded-full font-semibold hover:bg-maroon-dark transition shadow-lg hover:shadow-xl"
            >
              View All Collections <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== ENHANCED TESTIMONIALS ===== */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gold-pale/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-pale/20 rounded-full translate-x-1/3 translate-y-1/3"></div>

        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase">Testimonials</span>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-maroon mt-2">
              What Our Brides Say
            </h2>
            <p className="text-gray-600 mt-4 text-lg">
              Real stories from the women who trusted us with their special day.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: 'Priya S.',
                text: 'The golden tassels perfectly matched my Kanjeevaram silk. The attention to detail is truly unmatched!',
                rating: 5,
                initials: 'PS',
              },
              {
                name: 'Ananya M.',
                text: 'I loved the custom design they made for my reception saree. Very professional and delivered exactly on time.',
                rating: 5,
                initials: 'AM',
              },
              {
                name: 'Deepa K.',
                text: 'Such beautiful beadwork! It completely transformed my simple saree into a designer piece.',
                rating: 5,
                initials: 'DK',
              },
            ].map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-2xl transition duration-300 border border-gold/10 hover:border-gold/30 relative"
              >
                <FaQuoteLeft className="text-gold/20 text-4xl absolute top-4 right-6" />
                <div className="text-yellow-400 text-xl mb-3">
                  {'★'.repeat(t.rating)}
                  {'☆'.repeat(5 - t.rating)}
                </div>
                <p className="text-gray-700 italic text-sm leading-relaxed">“{t.text}”</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-pale flex items-center justify-center text-maroon font-bold text-lg">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-maroon">{t.name}</p>
                    <p className="text-xs text-gray-400">Happy Bride</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="py-16 bg-maroon text-white">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="font-playfair text-3xl md:text-4xl font-bold">
            Share your saree picture with us, <br />
            <span className="text-gold-light">and we’ll craft the perfect matching kuchhu design</span> exclusively for you.
          </h2>
          <a
            href="https://wa.me/919876543210?text=Hi%20Saree%20Kuchhu!%20I%20have%20a%20saree%20picture%20to%20share."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-maroon-dark px-8 py-3.5 rounded-full font-semibold mt-6 hover:bg-gold-light transition shadow-lg"
          >
            <FaWhatsapp /> Chat with Artisan
          </a>
        </div>
      </section>
    </>
  );
};

export default Home;