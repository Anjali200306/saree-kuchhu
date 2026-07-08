import { useState, useEffect } from 'react';
import { fetchTestimonials, fetchStat } from '../api';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight, FaQuoteLeft } from 'react-icons/fa';
import heroBg from '../assets/hero-bg.jpg';
import { getAllProducts, getProductsByCategory, getRandomProduct } from '../data/products.js';
// WhatsApp config – single source of truth
import { WHATSAPP_NUMBER, WHATSAPP_MESSAGES, getWhatsAppLink } from '../config/whatsapp';

// Google Fonts added in index.html

// SVG sketch divider (hand-drawn look)
const SketchDivider = () => (
  <svg className="w-full h-8 my-8" viewBox="0 0 1200 40" preserveAspectRatio="none">
    <path
      d="M0,20 Q30,0 60,20 T120,20 T180,20 T240,20 T300,20 T360,20 T420,20 T480,20 T540,20 T600,20 T660,20 T720,20 T780,20 T840,20 T900,20 T960,20 T1020,20 T1080,20 T1140,20 T1200,20"
      stroke="#b8860b"
      strokeWidth="2"
      fill="none"
      strokeDasharray="4,4"
      className="opacity-40"
    />
    <path
      d="M0,20 Q15,10 30,20 T60,20 T90,20 T120,20 T150,20 T180,20 T210,20 T240,20 T270,20 T300,20 T330,20 T360,20 T390,20 T420,20 T450,20 T480,20 T510,20 T540,20 T570,20 T600,20 T630,20 T660,20 T690,20 T720,20 T750,20 T780,20 T810,20 T840,20 T870,20 T900,20 T930,20 T960,20 T990,20 T1020,20 T1050,20 T1080,20 T1110,20 T1140,20 T1170,20 T1200,20"
      stroke="#8b4513"
      strokeWidth="1.5"
      fill="none"
      opacity="0.3"
    />
  </svg>
);

// SVG corner flourish (sketch style)
const CornerFlourish = () => (
  <svg className="absolute top-0 left-0 w-24 h-24 text-gold/20" viewBox="0 0 100 100" fill="none">
    <path d="M10,10 Q30,5 45,20 Q60,35 55,55 Q50,75 30,80 Q10,85 5,65 Q0,45 15,30 Q30,15 10,10Z" stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M15,15 Q25,12 35,25 Q45,38 40,55 Q35,72 20,75 Q5,78 3,60 Q1,42 12,30 Q23,18 15,15Z" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [happyBrides, setHappyBrides] = useState(500);
  const [loading, setLoading] = useState(true);

  const totalDesigns = getAllProducts.length;
  const bridalCount = getProductsByCategory('Bridal').length;
  const partyCount = getProductsByCategory('Party Wear').length;
  const dailyCount = getProductsByCategory('Daily Wear').length;
  const customCount = getProductsByCategory('Custom Designs').length;

  const bridalFeatured = getRandomProduct('Bridal');
  const customFeatured = getRandomProduct('Custom Designs');
  const dailyFeatured = getRandomProduct('Daily Wear');

  const fallbackProduct = (category) => ({
    images: ['/images/placeholder.jpg'],
    title: `${category} Collection`,
  });

  const featuredProducts = [
    {
      category: 'Bridal',
      product: bridalFeatured || fallbackProduct('Bridal'),
      emoji: '👰',
      description: 'Heavy embellishments with silk threads, gold beads and stones – perfect for your big day.',
      link: '/gallery?category=bridal',
    },
    {
      category: 'Custom Designs',
      product: customFeatured || fallbackProduct('Custom Designs'),
      emoji: '🎨',
      description: 'Personalised consultation, unique patterns, and material selection – your vision, our craft.',
      link: '/gallery?category=custom',
    },
    {
      category: 'Daily Wear',
      product: dailyFeatured || fallbackProduct('Daily Wear'),
      emoji: '🧵',
      description: 'Simple, neat, durable cotton or silk thread tassels designed for everyday elegance.',
      link: '/gallery?category=daily',
    },
  ];

  useEffect(() => {
    const loadData = async () => {
      try {
        const [testRes, statRes] = await Promise.all([
          fetchTestimonials(),
          fetchStat('happyBrides'),
        ]);
        setTestimonials(testRes.data);
        setHappyBrides(statRes.data.value);
      } catch (error) {
        console.error('Error loading home data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  // ✅ No local waNumber – using imported config everywhere

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        className="relative min-h-screen flex items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-black/55"></div>

        <CornerFlourish />
        <CornerFlourish className="absolute top-0 right-0 transform rotate-90" />
        <CornerFlourish className="absolute bottom-0 left-0 transform -rotate-90" />
        <CornerFlourish className="absolute bottom-0 right-0 transform rotate-180" />

        <div className="relative container mx-auto px-4 md:px-8 text-center max-w-4xl">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full border border-white/30 shadow-lg">
            <span className="text-gold text-lg">🧵</span>
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase font-dancing">
              Premium Handcrafted Studio
            </span>
          </div>

          <h1 className="font-great-vibes text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.2] mt-6">
            Where Every Thread is
            <br />
            <span className="text-yellow-300 italic">Tied with Love</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto mt-6 leading-relaxed font-light">
            Exquisite handmade saree kuchhu and beadwork for your most cherished moments.
            <br className="hidden md:block" />
            Crafted by artisans with over 6 years of expertise.
          </p>

          <div className="flex justify-center mt-4">
            <svg width="200" height="10" viewBox="0 0 200 10">
              <path d="M10,5 Q50,2 100,5 T190,5" stroke="#fbbf24" strokeWidth="2" fill="none" strokeDasharray="3,3" opacity="0.6" />
            </svg>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Link to="/contact" className="bg-maroon text-white px-10 py-3.5 rounded-full font-semibold hover:bg-red-900 transition shadow-lg border border-gold/30 hover:border-gold">
              Book Appointment
            </Link>
            <Link to="/gallery" className="border-2 border-white text-white px-10 py-3.5 rounded-full font-semibold hover:bg-white hover:text-maroon transition">
              View Collection
            </Link>
            <a
              href={getWhatsAppLink(WHATSAPP_MESSAGES.general)}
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

      {/* ===== STATS ===== */}
      <section className="py-16 bg-white relative">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%239C27B0\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 md:px-8 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-gold-pale/30 rounded-full flex items-center justify-center text-maroon text-2xl group-hover:scale-110 transition border border-gold/20">
                <span>🧵</span>
              </div>
              <p className="font-playfair text-4xl font-bold text-maroon mt-2">{totalDesigns}+</p>
              <p className="text-sm text-gray-500 mt-1 font-medium">Unique Designs</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-gold-pale/30 rounded-full flex items-center justify-center text-maroon text-2xl group-hover:scale-110 transition border border-gold/20">
                <span>✋</span>
              </div>
              <p className="font-playfair text-4xl font-bold text-maroon mt-2">100%</p>
              <p className="text-sm text-gray-500 mt-1 font-medium">Handcrafted</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-gold-pale/30 rounded-full flex items-center justify-center text-maroon text-2xl group-hover:scale-110 transition border border-gold/20">
                <span>⏳</span>
              </div>
              <p className="font-playfair text-4xl font-bold text-maroon mt-2">6+</p>
              <p className="text-sm text-gray-500 mt-1 font-medium">Years Experience</p>
            </div>
            <div className="text-center group">
              <div className="w-16 h-16 mx-auto bg-gold-pale/30 rounded-full flex items-center justify-center text-maroon text-2xl group-hover:scale-110 transition border border-gold/20">
                <span>👑</span>
              </div>
              <p className="font-playfair text-4xl font-bold text-maroon mt-2">{bridalCount + partyCount}+</p>
              <p className="text-sm text-gray-500 mt-1 font-medium">Bridal &amp; Party</p>
            </div>
          </div>
        </div>
      </section>

      <SketchDivider />

      {/* ===== FEATURED COLLECTIONS ===== */}
      <section className="py-20 bg-gradient-to-b from-gold-pale/30 to-white relative">
        <div className="absolute top-0 left-0 w-full h-full opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23b8860b\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M50 10v10h10v10H50v10h-10V30H30V20h10V10h10zm-20 40v10h10v10H30v10h-10V60H10V50h10V40h10v10z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 md:px-8 relative">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase font-dancing">Explore</span>
            <h2 className="font-great-vibes text-4xl md:text-5xl font-bold text-maroon mt-2">
              Featured Collections
            </h2>
            <div className="flex justify-center mt-2">
              <svg width="120" height="6" viewBox="0 0 120 6">
                <path d="M10,3 Q30,1 60,3 T110,3" stroke="#b8860b" strokeWidth="2" fill="none" strokeDasharray="2,2" />
              </svg>
            </div>
            <p className="text-gray-600 mt-4 text-lg font-light">
              Discover our most loved traditional and contemporary designs, meticulously handcrafted for elegance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {featuredProducts.map((item) => (
              <div
                key={item.category}
                className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition duration-300 border border-gold/10 hover:border-gold/30 overflow-hidden"
              >
                <div className="absolute inset-0 pointer-events-none border-2 border-gold/10 rounded-2xl group-hover:border-gold/30 transition" style={{ borderStyle: 'dashed' }}></div>

                <div className="h-64 overflow-hidden bg-gold-pale relative">
                  <img
                    src={item.product.images?.[0] || '/images/placeholder.jpg'}
                    alt={item.category}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = '';
                      e.target.className = 'w-full h-full object-cover bg-gold-pale';
                      const parent = e.target.parentElement;
                      if (!parent.querySelector('.placeholder-icon')) {
                        const div = document.createElement('div');
                        div.className = 'placeholder-icon absolute inset-0 flex items-center justify-center text-6xl text-gray-300';
                        div.textContent = item.emoji;
                        parent.appendChild(div);
                      }
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-gold/40"></div>
                  <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-gold/40"></div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-gold/40"></div>
                  <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-gold/40"></div>
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-2xl font-bold text-maroon">{item.category}</h3>
                  <p className="text-gray-500 text-sm mt-2 leading-relaxed">{item.description}</p>
                  {item.product && item.product.id && (
                    <p className="text-xs text-gold mt-1 font-medium">✨ {item.product.title}</p>
                  )}
                  <div className="mt-4 flex items-center text-sm font-medium text-gold">
                    <Link to={item.link} className="inline-flex items-center gap-1 hover:gap-2 transition-all group-hover:text-maroon">
                      Explore <FaArrowRight className="text-xs" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 bg-maroon text-white px-8 py-3.5 rounded-full font-semibold hover:bg-maroon-dark transition shadow-lg hover:shadow-xl border border-gold/30 hover:border-gold"
            >
              View All Collections <FaArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <SketchDivider />

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-gold-pale/30 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold-pale/20 rounded-full translate-x-1/3 translate-y-1/3"></div>

        <div className="relative container mx-auto px-4 md:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase font-dancing">Testimonials</span>
            <h2 className="font-great-vibes text-4xl md:text-5xl font-bold text-maroon mt-2">
              What Our Brides Say
            </h2>
            <div className="flex justify-center mt-2">
              <svg width="120" height="6" viewBox="0 0 120 6">
                <path d="M10,3 Q30,1 60,3 T110,3" stroke="#b8860b" strokeWidth="2" fill="none" strokeDasharray="2,2" />
              </svg>
            </div>
            <p className="text-gray-600 mt-4 text-lg font-light">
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
                style={{ borderStyle: 'dashed' }}
              >
                <FaQuoteLeft className="text-gold/20 text-4xl absolute top-4 right-6" />
                <div className="text-yellow-400 text-xl mb-3">
                  {'★'.repeat(t.rating)}
                  {'☆'.repeat(5 - t.rating)}
                </div>
                <p className="text-gray-700 italic text-sm leading-relaxed">“{t.text}”</p>
                <div className="mt-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-pale flex items-center justify-center text-maroon font-bold text-lg border border-gold/20">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-maroon">{t.name}</p>
                    <p className="text-xs text-gray-400">Happy Bride</p>
                  </div>
                </div>
                <div className="absolute top-2 left-2 w-4 h-4 border-t border-l border-gold/30"></div>
                <div className="absolute top-2 right-2 w-4 h-4 border-t border-r border-gold/30"></div>
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b border-l border-gold/30"></div>
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b border-r border-gold/30"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SketchDivider />

      {/* ===== FINAL CTA ===== */}
      <section className="py-16 bg-maroon text-white relative">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100\' height=\'100\' viewBox=\'0 0 100 100\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cpath d=\'M10 10 L90 10 L90 90 L10 90 Z\' stroke=\'white\' stroke-width=\'1\' fill=\'none\' stroke-dasharray=\'4,4\' /%3E%3C/svg%3E")' }}></div>
        <div className="container mx-auto px-4 md:px-8 text-center relative">
          <div className="inline-block p-6 border-2 border-gold/30 rounded-2xl border-dashed">
            <h2 className="font-great-vibes text-3xl md:text-4xl font-bold">
              Share your saree picture with us, <br />
              <span className="text-gold-light">and we’ll craft the perfect matching kuchhu design</span> exclusively for you.
            </h2>
          </div>
          <a
            href={getWhatsAppLink(WHATSAPP_MESSAGES.custom)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-maroon-dark px-8 py-3.5 rounded-full font-semibold mt-6 hover:bg-gold-light transition shadow-lg border border-white/30 hover:border-white"
          >
            <FaWhatsapp /> Chat with Artisan
          </a>
        </div>
      </section>

      {/* ===== FLOATING WHATSAPP BUTTON ===== */}
      <a
        href={getWhatsAppLink(WHATSAPP_MESSAGES.floating)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 border-2 border-white/30 hover:border-white flex items-center justify-center group"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="text-3xl" />
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-60"></span>
        <span className="absolute right-full mr-4 px-3 py-1.5 bg-white text-maroon text-sm font-semibold rounded-full shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Chat with us 💬
        </span>
      </a>
    </>
  );
};

export default Home;