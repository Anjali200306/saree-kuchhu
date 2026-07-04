import { FaWhatsapp, FaCheckCircle, FaStar, FaHeart, FaUsers } from 'react-icons/fa';

const About = () => {
  return (
    <div className="pt-28 pb-16 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">Our Story</span>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-maroon leading-tight mt-2">
              Perfecting the Craft <br />
              <span className="text-gold italic">for Over 6 Years</span>
            </h1>
            <div className="prose prose-lg text-gray-600 mt-4 space-y-4">
              <p>Saree Kuchhu began as a passion project in a small sunlit room in Bangalore. What started as tying simple tassels for family members quickly blossomed into a dedicated artisan studio, driven by a love for intricate handwork and traditional Indian textiles.</p>
              <p>For the past 6 to 7 years, we have dedicated ourselves to the meticulous art of kuchhu making. We believe that the edge of a saree is its finishing touch—a detail that deserves as much attention and artistry as the weave itself.</p>
              <p>Every bead is hand-picked, and every silk thread is tied with precision and care. We don’t believe in mass production; we believe in handcrafted luxury that tells a story and honors the rich heritage of Indian handlooms.</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gold/10">
            <div className="text-center">
              <div className="text-7xl text-gold mb-4">🧵</div>
              <h3 className="font-playfair text-2xl text-maroon">Where every thread is tied with love.</h3>
              <p className="text-gray-500 mt-2">Premium handcrafted saree tassels for your special moments.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaCheckCircle /></div>
                <p className="font-bold text-maroon text-xl mt-1">100%</p>
                <p className="text-sm text-gray-500">Handcrafted Work</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaStar /></div>
                <p className="font-bold text-maroon text-xl mt-1">Premium</p>
                <p className="text-sm text-gray-500">Materials Used</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaHeart /></div>
                <p className="font-bold text-maroon text-xl mt-1">500+</p>
                <p className="text-sm text-gray-500">Happy Brides</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaUsers /></div>
                <p className="font-bold text-maroon text-xl mt-1">6+</p>
                <p className="text-sm text-gray-500">Years Experience</p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <a href="https://wa.me/919876543210?text=Hi%20Saree%20Kuchhu!%20I%20want%20to%20know%20more%20about%20your%20craft." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1da851] transition"><FaWhatsapp /> Chat Now</a>
            </div>
          </div>
        </div>
        <div className="mt-20 bg-gold-pale rounded-2xl py-12 px-6 text-center">
          <blockquote className="font-playfair text-xl md:text-2xl italic text-maroon max-w-3xl mx-auto">
            “Lovely, soft, and comfortable, this is a saree that is perfect for any occasion. The intricate embroidery and the use of high-quality materials make this saree a true work of art.”
          </blockquote>
          <p className="text-gold font-semibold mt-4">— A satisfied bride</p>
        </div>
      </div>
    </div>
  );
};

export default About;