import { FaWhatsapp, FaCheckCircle, FaStar, FaHeart, FaUsers } from 'react-icons/fa';
import aboutBg from '../assets/about_bg.jpeg'; // ✅ import background image

const About = () => {
  // ✅ Correct WhatsApp number
  const whatsappNumber = '918600558578';
  const whatsappLink = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div
      className="pt-28 pb-16 bg-cover bg-center bg-fixed bg-no-repeat relative min-h-screen"
      style={{ backgroundImage: `url(${aboutBg})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M50 10v10h10v10H50v10h-10V30H30V20h10V10h10zm-20 40v10h10v10H30v10h-10V60H10V50h10V40h10v10z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      <div className="relative container mx-auto px-4 md:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Story */}
          <div>
            <span className="text-gold text-sm font-semibold tracking-widest uppercase bg-black/20 backdrop-blur-sm px-4 py-1.5 rounded-full inline-block border border-gold/30">
              Our Story
            </span>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white leading-tight mt-2 drop-shadow-lg">
              Perfecting the Craft <br />
              <span className="text-yellow-300 italic">for Over 6 Years</span>
            </h1>
            <div className="prose prose-lg text-gray-200 mt-4 space-y-4 drop-shadow-md">
              <p>Saree Kuchhu began as a passion project in a small sunlit room in Bangalore. What started as tying simple tassels for family members quickly blossomed into a dedicated artisan studio, driven by a love for intricate handwork and traditional Indian textiles.</p>
              <p>For the past 6 to 7 years, we have dedicated ourselves to the meticulous art of kuchhu making. We believe that the edge of a saree is its finishing touch—a detail that deserves as much attention and artistry as the weave itself.</p>
              <p>Every bead is hand-picked, and every silk thread is tied with precision and care. We don’t believe in mass production; we believe in handcrafted luxury that tells a story and honors the rich heritage of Indian handlooms.</p>
            </div>
          </div>

          {/* Right: Stats Card – transparent glass (no white bg) */}
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-gold/30 hover:border-gold/50 transition duration-300">
            <div className="text-center">
              <div className="text-7xl text-gold mb-4">🧵</div>
              <h3 className="font-playfair text-2xl text-white drop-shadow-md">Where every thread is tied with love.</h3>
              <p className="text-gray-300 mt-2">Premium handcrafted saree tassels for your special moments.</p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaCheckCircle /></div>
                <p className="font-bold text-white text-xl mt-1">100%</p>
                <p className="text-sm text-gray-300">Handcrafted Work</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaStar /></div>
                <p className="font-bold text-white text-xl mt-1">Premium</p>
                <p className="text-sm text-gray-300">Materials Used</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaHeart /></div>
                <p className="font-bold text-white text-xl mt-1">500+</p>
                <p className="text-sm text-gray-300">Happy Brides</p>
              </div>
              <div className="text-center">
                <div className="flex justify-center text-3xl text-gold"><FaUsers /></div>
                <p className="font-bold text-white text-xl mt-1">6+</p>
                <p className="text-sm text-gray-300">Years Experience</p>
              </div>
            </div>
            <div className="mt-6 text-center">
              <a
                href={whatsappLink('Hi Saree Kuchhu! I want to know more about your craft.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1da851] transition shadow-md"
              >
                <FaWhatsapp /> Chat Now
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Quote – transparent glass (no white bg) */}
        <div className="mt-20 bg-black/20 backdrop-blur-sm rounded-2xl py-12 px-6 text-center border border-gold/30 hover:border-gold/50 transition duration-300">
          <blockquote className="font-playfair text-xl md:text-2xl italic text-white drop-shadow-md max-w-3xl mx-auto">
            “Lovely, soft, and comfortable, this is a saree that is perfect for any occasion. The intricate embroidery and the use of high-quality materials make this saree a true work of art.”
          </blockquote>
          <p className="text-gold font-semibold mt-4">— A satisfied bride</p>
        </div>
      </div>
    </div>
  );
};

export default About;