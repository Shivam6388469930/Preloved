import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import '../Topdeal.css';

const steps = [
  {
    id: 1,
    text: 'List in 30 Seconds',
    img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    icon: '⏱️',
    bg: 'bg-blue-50'
  },
  {
    id: 2,
    text: 'Doorstep Pickup, Deliver all over India',
    img: 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?w=500',
    icon: '🚚',
    bg: 'bg-green-50'
  },
  {
    id: 3,
    text: 'Easy & Safe Payments',
    img: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=500',
    icon: '💳',
    bg: 'bg-purple-50'
  },
];

const features = [
  {
    text: '10,000 ARRIVALS DAILY',
    icon: '📦',
    color: 'text-purple-600',
    bg: 'bg-purple-100'
  },
  {
    text: 'CASH ON DELIVERY AVAILABLE',
    icon: '💰',
    color: 'text-green-600',
    bg: 'bg-green-100'
  },
  {
    text: 'EASY RESELL OR RETURN',
    icon: '🔄',
    color: 'text-pink-600',
    bg: 'bg-pink-100'
  },
];

const brands = [
  { name: 'ZARA', logo: 'https://logo.clearbit.com/zara.com' },
  { name: 'VERO MODA', logo: 'https://logo.clearbit.com/veromoda.com' },
  { name: 'BIBA', logo: 'https://logo.clearbit.com/biba.in' },
  { name: 'SHEIN', logo: 'https://logo.clearbit.com/shein.com' },
  { name: 'FOREVER 21', logo: 'https://logo.clearbit.com/forever21.com' },
  { name: 'TOKYO TALKIES', logo: 'https://logo.clearbit.com/tokyotalkies.com' },
  { name: 'H&M', logo: 'https://logo.clearbit.com/hm.com' },
  { name: 'DRESSBERRY', logo: 'https://logo.clearbit.com/dressberry.com' },
  { name: 'ADIDAS', logo: 'https://logo.clearbit.com/adidas.com' },
  { name: 'MANGO', logo: 'https://logo.clearbit.com/mango.com' },
  { name: 'MAC', logo: 'https://logo.clearbit.com/maccosmetics.com' },
  { name: 'NIKE', logo: 'https://logo.clearbit.com/nike.com' },
  { name: 'PUMA', logo: 'https://logo.clearbit.com/puma.com' },
  { name: 'FABINDIA', logo: 'https://logo.clearbit.com/fabindia.com' },
  { name: 'M&S', logo: 'https://logo.clearbit.com/marksandspencer.com' },
  { name: 'MICHAEL KORS', logo: 'https://logo.clearbit.com/michaelkors.com' }
];

const Placebrand = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  const brandSliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 6,
    slidesToScroll: 2,
    autoplay: true,
    autoplaySpeed: 2000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <div className="top-deals-container bg-black/5 pb-[2rem] pt-[2rem] ">
      {/* Step Section - Now in one row */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-8 mb-16">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition duration-300 ${step.bg}`}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="relative">
              <img
                src={step.img}
                alt={step.text}
                className="w-full h-48 object-cover"
              />
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-full w-12 h-12 flex items-center justify-center shadow-md text-2xl">
                {step.icon}
              </div>
            </div>
            <div className="py-8 px-4 text-center">
              <p className="text-gray-800 font-semibold text-lg md:text-xl">{step.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Header */}
      <h2 
        className="text-3xl md:text-4xl font-bold text-center mb-12 text-gray-800" 
        data-aos="fade-up"
      >
        Buy Like-New Items at <span className='text-orange-500'>Unbeatable Prices</span> 
      </h2>

      {/* Features Section - Now in one row */}
      <div className="grid grid-cols-3 md:grid-cols-3 gap-6 mb-16">
        {features.map((feature, idx) => (
          <div 
            key={idx} 
            className={`flex items-center justify-center space-x-3 px-6 py-4 rounded-full ${feature.bg}`}
            data-aos="zoom-in" 
            data-aos-delay={idx * 100}
          >
            <span className="text-2xl">{feature.icon}</span>
            <p className={`font-semibold text-sm md:text-base ${feature.color}`}>{feature.text}</p>
          </div>
        ))}
      </div>

      {/* Brand Slider */}
      <div className="mb-16" data-aos="fade-up">
        <h3 className="text-center text-xl font-semibold text-gray-600 mb-6">TRUSTED BY TOP BRANDS</h3>
        <div className="px-8">
          <Slider {...brandSliderSettings}>
            {brands.map((brand, index) => (
              <div key={index} className="px-2">
                <div className="bg-black/5/20 p-4 rounded-lg shadow-sm hover:shadow-md transition h-24 flex items-center justify-center">
                  {brand.logo ? (
                    <img 
                      src={brand.logo} 
                      alt={brand.name} 
                      className="max-h-full max-w-full "
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
                          `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="50" viewBox="0 0 100 50">
                            <rect width="100" height="50" fill="#f5f5f5" />
                            <text x="50" y="26" font-family="Arial" font-size="12" text-anchor="middle" fill="#333">${brand.name}</text>
                          </svg>`
                        )}`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-400 rounded">
                      <span className="text-xs font-medium text-gray-600">{brand.name}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center mb-8" data-aos="fade-up">
        <button className="px-8 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold hover:from-orange-600 hover:to-orange-700 transition shadow-lg hover:shadow-xl">
          Start Selling Now
        </button>
      </div>
    </div>
  );
};

export default Placebrand;