import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../Topdeal.css';
import { Link } from 'react-router-dom';

const TopDeals = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 8,
    minutes: 23,
    seconds: 47
  });

  const deals = [
    {
      id: 1,
      title: 'Wireless Noise-Canceling Headphones',
      originalPrice: 299.99,
      discountPrice: 199.99,
      discount: 33,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
      rating: 4.7,
      sold: 82,
      total: 100
    },
    {
      id: 2,
      title: 'Smart Fitness Watch',
      originalPrice: 179.99,
      discountPrice: 129.99,
      discount: 28,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
      rating: 4.5,
      sold: 64,
      total: 100
    },
    {
      id: 3,
      title: '4K Ultra HD Smart TV',
      originalPrice: 899.99,
      discountPrice: 699.99,
      discount: 22,
      image: 'https://images.unsplash.com/photo-1577979749830-f1d742b96791?w=500',
      rating: 4.8,
      sold: 45,
      total: 60
    },
    {
      id: 4,
      title: 'Professional Blender',
      originalPrice: 149.99,
      discountPrice: 89.99,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1573521193826-58c7dc2e13e3?w=500',
      rating: 4.4,
      sold: 38,
      total: 50
    },
    {
      id: 5,
      title: 'Wireless Charging Pad',
      originalPrice: 49.99,
      discountPrice: 29.99,
      discount: 40,
      image: 'https://images.unsplash.com/photo-1587033411394-4b47bc15e0e3?w=500',
      rating: 4.2,
      sold: 92,
      total: 120
    },
    {
      id: 6,
      title: 'Ergonomic Office Chair',
      originalPrice: 249.99,
      discountPrice: 179.99,
      discount: 28,
      image: 'https://images.unsplash.com/photo-1517705008128-361805f42e86?w=500',
      rating: 4.6,
      sold: 28,
      total: 40
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        const newTime = { ...prevTime };
        
        if (newTime.seconds > 0) {
          newTime.seconds -= 1;
        } else {
          newTime.seconds = 59;
          if (newTime.minutes > 0) {
            newTime.minutes -= 1;
          } else {
            newTime.minutes = 59;
            if (newTime.hours > 0) {
              newTime.hours -= 1;
            } else {
              // Deal expired
              clearInterval(timer);
            }
          }
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="top-deals-container bg-black/5">
      <div className="deals-header">
        <h2>Today's Top Deals</h2>
        <div className="deal-countdown">
          <span>Ends in:</span>
          <div className="countdown-timer">
            <div className="countdown-segment">
              <span className="countdown-value">{timeLeft.hours.toString().padStart(2, '0')}</span>
              <span className="countdown-label">HRS</span>
            </div>
            <div className="countdown-segment">
              <span className="countdown-value">{timeLeft.minutes.toString().padStart(2, '0')}</span>
              <span className="countdown-label">MIN</span>
            </div>
            <div className="countdown-segment">
              <span className="countdown-value">{timeLeft.seconds.toString().padStart(2, '0')}</span>
              <span className="countdown-label">SEC</span>
            </div>
          </div>
        </div>
      </div>

      <div className="deals-grid">
        {deals.map((deal) => (
          <Link to='/product'>
          <motion.div 
            key={deal.id}
            className="deal-card"
            whileHover={{ y: -5 }}
            transition={{ duration: 0.2 }}
          >
            <div className="deal-badge">-{deal.discount}%</div>
            <div className="deal-image-container">
              <img src={deal.image} alt={deal.title} className="deal-image" />
              <div className="deal-sold-bar">
                <div 
                  className="deal-sold-progress" 
                  style={{ width: `${(deal.sold / deal.total) * 100}%` }}
                ></div>
                <span className="deal-sold-text">{deal.sold} sold</span>
              </div>
            </div>
            <div className="deal-info">
              <h3 className="deal-title">{deal.title}</h3>
              <div className="deal-rating">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill={i < Math.floor(deal.rating) ? '#FFD700' : '#DDD'}
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
                <span>({deal.rating})</span>
              </div>
              <div className="deal-prices">
                <span className="deal-original-price">${deal.originalPrice.toFixed(2)}</span>
                <span className="deal-discount-price">${deal.discountPrice.toFixed(2)}</span>
              </div>
            
            </div>
          </motion.div>
          </Link>
        ))}
      </div>

      <button className="view-all-button rounded-full">
        View All Deals
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
        </svg>
      </button>
      
    </div>
  );
};

export default TopDeals;