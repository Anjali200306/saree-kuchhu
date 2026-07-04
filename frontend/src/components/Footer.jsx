import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-[#2c2c2c] text-white/80 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-white/10">
          {/* Brand */}
          <div>
            <h3 className="font-playfair text-2xl font-bold text-white mb-3">
              Saree <span className="text-gold italic">Kuchhu</span>
            </h3>
            <p className="text-sm opacity-70 max-w-xs">
              Elevating traditional elegance with bespoke handcrafted kuchhu designs. Every thread tells a story.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold mb-4">Quick Links</h5>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-gold-light transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold-light transition">About Us</Link></li>
              <li><Link to="/services" className="hover:text-gold-light transition">Services</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-light transition">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold-light transition">Contact</Link></li>
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h5 className="text-white font-semibold mb-4">Collections</h5>
            <ul className="space-y-2 text-sm">
              <li><Link to="/gallery?category=bridal" className="hover:text-gold-light transition">Bridal Collection</Link></li>
              <li><Link to="/gallery?category=party" className="hover:text-gold-light transition">Party Wear</Link></li>
              <li><Link to="/gallery?category=daily" className="hover:text-gold-light transition">Daily Wear</Link></li>
              <li><Link to="/gallery?category=custom" className="hover:text-gold-light transition">Custom Designs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h5 className="text-white font-semibold mb-4">Contact Info</h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3"><FaMapMarkerAlt className="text-gold mt-1" /> 123 Silk Board Road, HSR Layout, Bangalore - 560102</li>
              <li className="flex items-center gap-3"><FaPhoneAlt className="text-gold" /> +91 98765 43210</li>
              <li className="flex items-center gap-3"><FaEnvelope className="text-gold" /> hello@sareekuchhu.com</li>
            </ul>
            <div className="flex gap-4 mt-4">
              <a href="https://instagram.com/sareekuchhu" target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition"><FaInstagram /></a>
              <a href="https://wa.me/919876543210" target="_blank" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition"><FaWhatsapp /></a>
            </div>
          </div>
        </div>

        <div className="pt-6 text-xs text-white/40 flex flex-col md:flex-row justify-between items-center gap-2">
          <span>© 2026 Saree Kuchhu. All rights reserved.</span>
          <span>Made with ❤️ in Bangalore</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;