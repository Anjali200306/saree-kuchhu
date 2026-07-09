import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaWhatsapp, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const address = 'Koparkhairne, Navi Mumbai, Mumbai';
  const phone = '+91 8600558578';
  const email = 'maheshawribhalkhede1982@gmail.com';
  const instagramUrl = 'https://instagram.com/tasselsbymaheshwarii';
  const whatsappUrl = 'https://wa.me/918600558578?text=Hi%20Saree%20Kuchhu!';

  return (
    <footer className="bg-[#1a1a1a] text-white/80 pt-16 pb-8 relative overflow-hidden">
      {/* Subtle gold top border with glow */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent opacity-40"></div>

      {/* Decorative background pattern (very subtle) */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23c8a165\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-white/10">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-3xl font-bold text-white mb-4">
              Saree <span className="text-gold italic">Kuchhu</span>
            </h3>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Elevating traditional elegance with bespoke handcrafted kuchhu designs. Every thread tells a story.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
              <span className="w-8 h-px bg-gold/40"></span>
              <span>Est. 2018</span>
              <span className="w-8 h-px bg-gold/40"></span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-5 relative inline-block">
              Quick Links
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
            </h5>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">About Us</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Services</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Contact</Link></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-5 relative inline-block">
              Collections
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
            </h5>
            <ul className="space-y-3 text-sm">
              <li><Link to="/gallery?category=bridal" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Bridal Collection</Link></li>
              <li><Link to="/gallery?category=party" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Party Wear</Link></li>
              <li><Link to="/gallery?category=daily" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Daily Wear</Link></li>
              <li><Link to="/gallery?category=custom" className="text-gray-400 hover:text-gold transition-colors duration-300 hover:translate-x-1 inline-block">Custom Designs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-5 relative inline-block">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-gold/50 rounded-full"></span>
            </h5>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3 group">
                <FaMapMarkerAlt className="text-gold mt-1 flex-shrink-0 group-hover:scale-110 transition" />
                <span className="text-gray-400">{address}</span>
              </li>
              <li className="flex items-center gap-3 group">
                <FaPhoneAlt className="text-gold flex-shrink-0 group-hover:scale-110 transition" />
                <a href={`tel:${phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-gold transition">{phone}</a>
              </li>
              <li className="flex items-center gap-3 group">
                <FaEnvelope className="text-gold flex-shrink-0 group-hover:scale-110 transition" />
                <a href={`mailto:${email}`} className="text-gray-400 hover:text-gold transition">{email}</a>
              </li>
            </ul>

            {/* Social Icons with labels */}
            <div className="mt-6">
              <p className="text-xs text-gray-500 mb-3 tracking-wider">FOLLOW US</p>
              <div className="flex gap-4">
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-gray-400 hover:text-gold transition"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg group-hover:bg-gold/20 group-hover:scale-110 transition duration-300 border border-white/10 group-hover:border-gold/40">
                    <FaInstagram />
                  </span>
                  <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">Instagram</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 text-gray-400 hover:text-gold transition"
                >
                  <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-lg group-hover:bg-gold/20 group-hover:scale-110 transition duration-300 border border-white/10 group-hover:border-gold/40">
                    <FaWhatsapp />
                  </span>
                  <span className="text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300">WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-3">
          <span>© {new Date().getFullYear()} Saree Kuchhu. All rights reserved.</span>
          <span className="flex items-center gap-1">
            Made with <FaHeart className="text-red-400 text-xs animate-pulse" /> in Mumbai
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;