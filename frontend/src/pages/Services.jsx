import { FaWhatsapp, FaGem, FaFeatherAlt, FaSpa, FaPaintBrush, FaBoxes, FaRocket } from 'react-icons/fa';
import serviceBg from '../assets/service_bg.jpeg';

const Services = () => {
  const whatsappNumber = '918600558578';
  const whatsappLink = (message) =>
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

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

  return (
    <div
      className="pt-28 pb-16 bg-cover bg-center bg-fixed bg-no-repeat relative min-h-screen"
      style={{ backgroundImage: `url(${serviceBg})` }}
    >
      {/* Dark overlay for readability */}
      <div className="absolute inset-0 bg-black/40"></div>
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'80\' height=\'80\' viewBox=\'0 0 80 80\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.1\'%3E%3Cpath d=\'M50 10v10h10v10H50v10h-10V30H30V20h10V10h10zm-20 40v10h10v10H30v10h-10V60H10V50h10V40h10v10z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }}></div>

      <div className="relative container mx-auto px-4 md:px-8 z-10">
        {/* Header – white text */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="font-playfair text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
            Our Services
          </h1>
          <div className="flex justify-center mt-2">
            <svg width="120" height="6" viewBox="0 0 120 6">
              <path d="M10,3 Q30,1 60,3 T110,3" stroke="#fbbf24" strokeWidth="2" fill="none" strokeDasharray="2,2" />
            </svg>
          </div>
          <p className="text-gray-200 mt-4 text-lg font-light drop-shadow-md">
            From heavy bridal embellishments to simple daily wear tassels, we provide comprehensive saree kuchhu services tailored to your needs.
          </p>
        </div>

        {/* Service Cards – dark glass (no white bg) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-black/20 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-2xl transition duration-300 p-6 flex flex-col border border-gold/30 hover:border-gold/50"
            >
              <div className="flex justify-center">{service.icon}</div>
              <h3 className="font-playfair text-2xl font-semibold text-white text-center mt-4 drop-shadow-sm">{service.title}</h3>
              <p className="text-gray-200 text-sm text-center mt-2 flex-grow">{service.description}</p>
              <ul className="mt-4 space-y-1 text-sm text-gray-300">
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

        {/* Bottom CTA – dark glass (no white bg) */}
        <div className="mt-16 text-center bg-black/20 backdrop-blur-sm rounded-2xl py-10 px-6 border border-gold/30 hover:border-gold/50 transition duration-300">
          <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white drop-shadow-sm">Have a specific requirement?</h2>
          <p className="text-gray-200 mt-2 max-w-xl mx-auto">Chat directly with our artisan to discuss your unique design needs.</p>
          <a
            href={whatsappLink('Hi Saree Kuchhu! I have a specific requirement for my saree.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] text-white px-8 py-3 rounded-full font-semibold mt-4 hover:bg-[#1da851] transition shadow-md"
          >
            <FaWhatsapp /> Chat Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default Services;