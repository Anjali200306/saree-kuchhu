import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { getWhatsAppLink } from '../config/whatsapp';

const Contact = () => {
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

    // Build a structured message with all form fields
    const inquiryMessage = `*New Inquiry from Saree Kuchhu Website*

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Occasion:* ${formData.occasion}
*Message:* ${formData.message}

— This message was sent from the contact form.`;

    // Open WhatsApp with the pre‑filled message
    const waLink = getWhatsAppLink(inquiryMessage);
    window.open(waLink, '_blank');

    // Reset form and loading state (optional)
    setFormData({ name: '', phone: '', email: '', occasion: '', message: '' });
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-gold text-sm font-semibold tracking-[0.2em] uppercase font-dancing">Get in Touch</span>
          <h1 className="font-great-vibes text-4xl md:text-5xl font-bold text-maroon mt-2">
            We’d Love to Hear from You
          </h1>
          <div className="flex justify-center mt-2">
            <svg width="120" height="6" viewBox="0 0 120 6">
              <path d="M10,3 Q30,1 60,3 T110,3" stroke="#b8860b" strokeWidth="2" fill="none" strokeDasharray="2,2" />
            </svg>
          </div>
          <p className="text-gray-600 mt-4 text-lg font-light">
            Drop us a message or visit our studio to discuss your custom designs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left – Contact Info & Quick Chat */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl p-8 shadow-md border border-gold/10 hover:border-gold/30 transition">
              <h2 className="font-playfair text-2xl font-bold text-maroon mb-6">Contact Information</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/50 flex items-center justify-center text-maroon flex-shrink-0 mt-1">
                    <FaMapMarkerAlt />
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Our Studio</p>
                    <p className="text-gray-500 text-sm">123 Silk Board Road, HSR Layout, Bangalore - 560102</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/50 flex items-center justify-center text-maroon flex-shrink-0">
                    <FaPhone />
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Phone</p>
                    <p className="text-gray-500 text-sm">+91 86005 58578</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-gold-pale/50 flex items-center justify-center text-maroon flex-shrink-0">
                    <FaEnvelope />
                  </div>
                  <div>
                    <p className="font-medium text-gray-700">Email</p>
                    <p className="text-gray-500 text-sm">hello@sareekuchhu.com</p>
                  </div>
                </div>
              </div>

              {/* Quick Chat – styled like Chat Now */}
              <div className="mt-8 pt-6 border-t border-gold/10">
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

            {/* Decorative sketch corners */}
            <div className="hidden lg:block relative">
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-gold/20"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-gold/20"></div>
            </div>
          </div>

          {/* Right – Contact Form */}
          <div className="bg-white rounded-2xl p-8 shadow-md border border-gold/10 hover:border-gold/30 transition relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-gold to-maroon rounded-t-2xl"></div>

            <h2 className="font-playfair text-2xl font-bold text-maroon mb-6">Send an Inquiry</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none"
                  placeholder="e.g., Anjali Bhaldee"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none"
                  placeholder="+91 80875 90597"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none"
                  placeholder="anjali@sigce.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Occasion / Service Required</label>
                <select
                  name="occasion"
                  value={formData.occasion}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none bg-white"
                >
                  <option value="">Select an occasion</option>
                  <option value="Bridal">Bridal</option>
                  <option value="Party Wear">Party Wear</option>
                  <option value="Daily Wear">Daily Wear</option>
                  <option value="Custom Designs">Custom Designs</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-gold focus:ring-2 focus:ring-gold/20 transition outline-none resize-none"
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