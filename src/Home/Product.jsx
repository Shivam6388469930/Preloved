import React, { useState } from 'react';
import { motion } from 'framer-motion';
import '../Product.css'  

const products = [
  {
    id: 1,
    name: 'Premium Headphones',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    rating: 4.5,
    discount: 15,
  },
  {
    id: 2,
    name: 'Wireless Earbuds',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
    rating: 4.2,
    discount: 10,
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    rating: 4.7,
    discount: 20,
  },
  {
    id: 4,
    name: 'Bluetooth Speaker',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500',
    rating: 4.3,
    discount: 5,
  },
  {
    id: 5,
    name: '4K Camera',
    price: 599.99,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    rating: 4.8,
    discount: 25,
  },
  {
    id: 6,
    name: 'Gaming Keyboard',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500',
    rating: 4.4,
    discount: 12,
  },
];

const Product = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const [hoveredProduct, setHoveredProduct] = useState(null);

  const productsPerPage = 4;

  const nextSlide = () => {
    setDirection('right');
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex + productsPerPage >= products.length ? 0 : prevIndex + 1
      );
      setDirection(null);
    }, 100);
  };

  const prevSlide = () => {
    setDirection('left');
    setTimeout(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex - 1 < 0 ? products.length - productsPerPage : prevIndex - 1
      );
      setDirection(null);
    }, 100);
  };

  const visibleProducts = products.slice(currentIndex, currentIndex + productsPerPage);

  return (
    <div className="product-slider-container bg-black/5 ">
      <h2 className="slider-title">Featured <span className="text-orange-500">Products</span></h2>
      <div className="slider-controls">
        <button 
          onClick={prevSlide} 
          className="slider-button prev"
          aria-label="Previous products"
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z"/>
          </svg>
        </button>
        <button 
          onClick={nextSlide} 
          className="slider-button next"
          aria-label="Next products"
        >
          <svg viewBox="0 0 24 24" width="24" height="24">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </button>
      </div>

      <div className="product-slider">
        {visibleProducts.map((product) => (
          <motion.div
            key={product.id}
            className="product-card"
            initial={{ opacity: 0, x: direction === 'right' ? 100 : -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            onHoverStart={() => setHoveredProduct(product.id)}
            onHoverEnd={() => setHoveredProduct(null)}
          >
            <div className="product-badge">
              {product.discount}% OFF
            </div>
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-image"
              />
              {hoveredProduct === product.id && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="quick-view"
                >
                  Quick View
                </motion.div>
              )}
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <div className="product-rating">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill={i < Math.floor(product.rating) ? '#FFD700' : '#DDD'}
                  >
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                  </svg>
                ))}
                <span>({product.rating})</span>
              </div>
              <div className="product-price">
                <span className="original-price">
                  ${(product.price * 1.2).toFixed(2)}
                </span>
                <span className="discounted-price">
                  ${product.price.toFixed(2)}
                </span>
              </div>
             
            </div>
          </motion.div>
        ))}
      </div>

      <div className="slider-dots">
        {Array.from({ length: Math.ceil(products.length / productsPerPage) }).map((_, index) => (
          <button
            key={index}
            className={`dot ${currentIndex / productsPerPage === index ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index * productsPerPage)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Product;