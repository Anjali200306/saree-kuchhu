import { useState } from 'react';
import axios from 'axios';
import { FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', occasion: '', message: '' });
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', msg: '' });
    try {
      const res = await axios.post('/api/contact', form);
      setStatus({ type: 'success', msg: 'Message sent successfully! We\'ll get back to you soon.' });
      setForm({ name: '', phone: '', email: '', occasion: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', msg: 'Something went wrong. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-16">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="font-playfair text-4xl font-bold text-maroon text-center">Get in Touch</h1>
        <p className="text-center text-gray-600 mt-2 max-w-2xl mx-auto">
          We'd love to hear from you. Drop us a message or visit our studio to discuss your custom designs.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-12">
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <h3 className="font-playfair text-2xl text-maroon">Contact Information</h3>
              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-4"><FaMapMarkerAlt className="text-gold mt-1" /><div><p className="font-medium">Our Studio</p><p className="text-gray-500 text-sm">123 Silk Board Road, HSR Layout, Bangalore - 560102</p></div></div>
                <div className="flex items-start gap-4"><FaPhoneAlt className="text-gold mt-1" /><div><p className="font-medium">Phone</p><p className="text-gray-500 text-sm">+91 98765 43210</p></div></div>
                <div className="flex items-start gap-4"><FaEnvelope className="text-gold mt-1" /><div><p className="font-medium">Email</p><p className="text-gray-500 text-sm">hello@sareekuchhu.com</p></div></div>
              </div>
              <div className="mt-6">
                <a href="https://wa.me/919876543210" target="_blank" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1da851] transition"><FaWhatsapp /> Quick Chat</a>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm">
            <h3 className="font-playfair text-2xl text-maroon mb-4">Send an Inquiry</h3>
            {status.msg && (
              <div className={`p-3 rounded-lg mb-4 ${status.type === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {status.msg}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Your Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-maroon focus:border-maroon" placeholder="e.g. Priya Sharma" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange} required className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-maroon focus:border-maroon" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-maroon focus:border-maroon" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Occasion / Service Required</label>
                <input type="text" name="occasion" value={form.occasion} onChange={handleChange} className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-maroon focus:border-maroon" placeholder="e.g. Bridal Saree, Party Wear" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Message</label>
                <textarea name="message" value={form.message} onChange={handleChange} rows="4" required className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-maroon focus:border-maroon" placeholder="Tell us about your requirements, preferred colors, or design ideas..."></textarea>
              </div>
              <button type="submit" disabled={loading} className="w-full bg-maroon text-white py-3 rounded-full font-semibold hover:bg-maroon-dark transition disabled:opacity-50">
                {loading ? 'Sending...' : 'Send via WhatsApp & Email'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;