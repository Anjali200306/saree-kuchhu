import { FaWhatsapp, FaGem, FaFeatherAlt, FaSpa, FaPaintBrush, FaBoxes, FaRocket } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <FaGem className="text-5xl text-gold" />,
      title: 'Bridal Sets',
      description:
        'Luxurious, heavy embellishments using premium silk threads, gold beads, and stones to perfectly complement bridal sarees like Kanjeevaram, Banarasi...',
      features: ['Custom color matching', 'Premium beads & stones', 'Intricate heavy designs'],
    },
    {
      id: 2,
      icon: <FaFeatherAlt className="text-5xl text-gold" />,
      title: 'Party Wear',
      description:
        'Elegant and stylish designs perfect for receptions, festivals, and parties. Adds a touch of sophistication without being overly heavy.',
      features: ['Contemporary styles', 'Crystal & pearl work', 'Medium weight designs'],
    },
    {
      id: 3,
      icon: <FaSpa className="text-5xl text-gold" />,
      title: 'Daily Wear',
      description:
        'Simple, neat, and durable cotton or silk thread tassels designed for everyday sarees. Lightweight and elegant.',
      features: ['Durable threading', 'Lightweight', 'Minimalist beadwork'],
    },
    {
      id: 4,
      icon: <FaPaintBrush className="text-5xl text-gold" />,
      title: 'Custom Designs',
      description:
        'Have a specific vision? Share your ideas and we will craft a unique kuchhu pattern tailored to your taste and saree fabric.',
      features: ['Personalised consultation', 'Unique patterns', 'Material selection'],
    },
    {
      id: 5,
      icon: <FaBoxes className="text-5xl text-gold" />,
      title: 'Bulk Orders',
      description:
        'We handle bulk orders for boutiques, designers, and large family weddings with assured quality and timely delivery.',
      features: ['Wholesale pricing', 'Consistent quality', 'Dedicated timeline'],
    },
    {
      id: 6,
      icon: <FaRocket className="text-5xl text-gold" />,
      title: 'Express Delivery',
      description:
        'Need it urgently? We offer express handwork services to meet tight deadlines without compromising on craftsmanship.',
      features: ['Priority handling', 'Fast turnaround', 'Premium finish'],
    },
  ];

  const whatsappLink = (message) =>
    `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;

  return (
    <div className="pt-28 pb-16 bg-cream">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-maroon">Our Services</h1>
          <p className="text-gray-600 text-lg mt-3">
            From heavy bridal embellishments to simple daily wear tassels, we provide comprehensive saree kuchhu services tailored to your needs.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service) => (
            <div key={service.id} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 flex flex-col border border-gold/10">
              <div className="flex justify-center">{service.icon}</div>
              <h3 className="font-playfair text-2xl font-semibold text-maroon text-center mt-4">{service.title}</h3>
              <p className="text-gray-600 text-sm text-center mt-2 flex-grow">{service.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-gray-700">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 justify-center">
                    <span className="text-gold">✦</span> {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6 text-center">
                <a
                  href={whatsappLink(`Hi Saree Kuchhu! I'm interested in your "${service.title}" service. Can you share more details?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-maroon text-white px-6 py-2.5 rounded-full font-semibold hover:bg-maroon-dark transition shadow-md"
                >
                  <FaWhatsapp /> Enquire Now
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center bg-gold-pale rounded-2xl py-10 px-6">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-maroon">Have a specific requirement?</h2>
          <p className="text-gray-600 mt-2 max-w-xl mx-auto">Chat directly with our artisan to discuss your unique design needs.</p>
          <a href="https://wa.me/919876543210?text=Hi%20Saree%20Kuchhu!%20I%20have%20a%20specific%20requirement%20for%20my%20saree." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold mt-4 hover:bg-[#1da851] transition"><FaWhatsapp /> Chat Now</a>
        </div>
      </div>
    </div>
  );
};

export default Services;