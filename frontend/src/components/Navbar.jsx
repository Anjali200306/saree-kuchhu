import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBars, FaTimes, FaInstagram, FaWhatsapp } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Updated Instagram handle (exact match from your screenshot)
  const instagramUrl = 'https://instagram.com/tasselsbymaheshwarii';
  const whatsappUrl = 'https://wa.me/918600558578?text=Hi%20Saree%20Kuchhu!';

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-cream/90 backdrop-blur-md border-b border-gold/20">
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link to="/" className="font-playfair text-2xl md:text-4xl font-bold text-maroon">
          Saree <span className="text-gold italic">Kuchhu</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-lg font-medium">
          <ul className="flex items-center gap-10">
            <li><NavLink to="/" className={({ isActive }) => isActive ? 'text-maroon' : 'hover:text-maroon transition'}>Home</NavLink></li>
            <li><NavLink to="/gallery" className={({ isActive }) => isActive ? 'text-maroon' : 'hover:text-maroon transition'}>Gallery</NavLink></li>
            <li><NavLink to="/services" className={({ isActive }) => isActive ? 'text-maroon' : 'hover:text-maroon transition'}>Services</NavLink></li>
            <li><NavLink to="/about" className={({ isActive }) => isActive ? 'text-maroon' : 'hover:text-maroon transition'}>About</NavLink></li>
            <li><NavLink to="/contact" className="bg-maroon text-white px-8 py-2.5 rounded-full hover:bg-maroon-dark transition">Contact</NavLink></li>
          </ul>

          {/* Social Icons – Desktop */}
          <div className="flex items-center gap-4 ml-4 border-l border-gold/20 pl-4">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-maroon hover:text-gold transition text-2xl"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-maroon hover:text-gold transition text-2xl"
              aria-label="WhatsApp"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button onClick={toggleMenu} className="md:hidden text-2xl text-maroon">
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-b border-gold/20 px-4 py-6">
          <ul className="flex flex-col items-center gap-5 text-base font-medium">
            <li><Link to="/" onClick={closeMenu}>Home</Link></li>
            <li><Link to="/gallery" onClick={closeMenu}>Gallery</Link></li>
            <li><Link to="/services" onClick={closeMenu}>Services</Link></li>
            <li><Link to="/about" onClick={closeMenu}>About</Link></li>
            <li><Link to="/contact" onClick={closeMenu} className="bg-maroon text-white px-6 py-2 rounded-full">Contact</Link></li>
            {/* Social Icons – Mobile */}
            <li className="flex gap-6 mt-2 text-2xl">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon hover:text-gold transition"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-maroon hover:text-gold transition"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;