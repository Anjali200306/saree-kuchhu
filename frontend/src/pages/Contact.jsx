import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { getWhatsAppLink } from '../config/whatsapp';
import contactBg from '../assets/contact_bg.jpeg';

const Contact = () => {
  // Updated contact details (matching footer)
  const address = 'Koparkhairne, Navi Mumbai, Mumbai';
  const phone = '+91 86005 58578';
  const email = 'maheshawribhalkhede1982@gmail.com';
  const whatsappNumber = '918600558578';

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    occasion: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const inquiryMessage = `*New Inquiry from Saree Kuchhu Website*

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Occasion:* ${formData.occasion}
*Message:* ${formData.message}

— This message was sent from the contact form.`;

    const waLink = getWhatsAppLink(inquiryMessage);
    window.open(waLink, '_blank');

    setFormData({ name: '', phone: '', email: '', occasion: '', message: '' });
    setLoading(false);
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed bg-no-repeat py-20 relative"
      style={{ backgroundImage: `url(${contactBg})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M50 10v10h10v10H50v10h-10V30H30V20h10V10h10zm-20 40v10h10v10H30v10h-10V60H10V50h10V40h10v10z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      <div className="relative container mx-auto px-4 md:px-8 max-w-6xl z-10">
        {/* Page Header – white text */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase font-dancing bg-black/30 px-4 py-1.5 rounded-full backdrop-blur-sm border border-gold/30">
            Get in Touch
          </span>
          <h1 className="font-great-vibes text-4xl md:text-5xl font-bold text-white mt-2 drop-shadow-lg">
            We’d Love to Hear from You
          </h1>
          <div className="flex justify-center mt-2">
            <svg width="120" height="6" viewBox="0 0 120 6">
              <path d="M10,3 Q30,1 60,3 T110,3" stroke="#fbbf24" strokeWidth="2" fill="none" strokeDasharray="2,2" />
            </svg>
          </div>
          <p className="text-gray-200 mt-4 text-lg font-light drop-shadow-md">
            Drop us a message or visit our studio to discuss your custom designs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left – Contact Info & Quick Chat (dark glass) */}
          <div className="space-y-8">
            <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-8 shadow-md border border-gold/30 hover:border-gold/50 transition">
              <h2 className="font-playfair text-2xl font-bold text-white drop-shadow-md mb-6">Contact Information</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/20 flex items-center justify-center text-gold flex-shrink-0 mt-1 border border-gold/30">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="font-medium text-white">Our Studio</p>
                    <p className="text-gray-300 text-sm">{address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/20 flex items-center justify-center text-gold flex-shrink-0 border border-gold/30">
                    <FaPhone />
                  </div>
                  <div>
                    <p className="font-medium text-white">Phone</p>
                    <p className="text-gray-300 text-sm">{phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/20 flex items-center justify-center text-gold flex-shrink-0 border border-gold/30">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="font-medium text-white">Email</p>
                    <p className="text-gray-300 text-sm">{email}</p>
                  </div>
                </div>
              </div>

              {/* Quick Chat */}
              <div className="mt-8 pt-6 border-t border-gold/20">
                <a
                  href={getWhatsAppLink('Hello! I\'d like to know more about your beautiful saree kuchhu designs.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3.5 rounded-full font-semibold hover:bg-[#1DA851] transition shadow-lg hover:shadow-xl border border-white/30 hover:border-white"
                >
                  <FaWhatsapp className="text-lg" />
                  Quick Chat
                </a>
              </div>
            </div>
          </div>

          {/* Right – Contact Form (dark glass) */}
          <div className="bg-black/20 backdrop-blur-sm rounded-2xl p-8 shadow-md border border-gold/30 hover:border-gold/50 transition relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold to-maroon rounded-t-2xl"></div>

            <h2 className="font-playfair text-2xl font-bold text-white drop-shadow-md mb-6">Send an Inquiry</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none bg-white/10 backdrop-blur-sm text-white placeholder-gray-400"
                  placeholder="e.g., Anjali Bhaldee"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none bg-white/10 backdrop-blur-sm text-white placeholder-gray-400"
                  placeholder="+91 80875 90597"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none bg-white/10 backdrop-blur-sm text-white placeholder-gray-400"
                  placeholder="anjali@sigce.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">Occasion / Service Required</label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none bg-white/10 backdrop-blur-sm text-white"
                >
                  <option value="" className="text-gray-800 bg-white">Select an occasion</option>
                  <option value="Bridal" className="text-gray-800 bg-white">Bridal</option>
                  <option value="Party Wear" className="text-gray-800 bg-white">Party Wear</option>
                  <option value="Daily Wear" className="text-gray-800 bg-white">Daily Wear</option>
                  <option value="Custom Designs" className="text-gray-800 bg-white">Custom Designs</option>
                  <option value="Other" className="text-gray-800 bg-white">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-1">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none resize-none bg-white/10 backdrop-blur-sm text-white placeholder-gray-400"
                  placeholder="Tell us about your requirements..."
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-maroon text-white py-3.5 rounded-full font-semibold hover:bg-red-900 transition shadow-lg hover:shadow-xl border border-gold/30 hover:border-gold flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Opening WhatsApp...' : (
                  <>
                    Send via WhatsApp <FaWhatsapp className="text-lg" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;