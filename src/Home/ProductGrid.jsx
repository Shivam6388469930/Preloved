import React from 'react';
import { motion } from 'framer-motion';
import '../ProductGrid.css';
import '../Product.css' 
import {Link} from 'react-router-dom'

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 129.99,
    originalPrice: 179.99,
    discount: 28,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    rating: 4.5,
    isNew: true
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 199.99,
    originalPrice: 249.99,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500',
    rating: 4.7,
    isNew: false
  },
  {
    id: 3,
    name: 'Bluetooth Speaker',
    price: 79.99,
    originalPrice: 99.99,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=500',
    rating: 4.3,
    isNew: true
  },
  {
    id: 4,
    name: '4K Action Camera',
    price: 249.99,
    originalPrice: 299.99,
    discount: 17,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500',
    rating: 4.8,
    isNew: false
  },
  {
    id: 5,
    name: 'Wireless Keyboard',
    price: 59.99,
    originalPrice: 79.99,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500',
    rating: 4.4,
    isNew: false
  },
  {
    id: 6,
    name: 'Noise Cancelling Earbuds',
    price: 149.99,
    originalPrice: 199.99,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500',
    rating: 4.6,
    isNew: true
  },
  {
    id: 7,
    name: 'Fitness Tracker',
    price: 89.99,
    originalPrice: 119.99,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=500',
    rating: 4.2,
    isNew: false
  },
  {
    id: 8,
    name: 'Portable SSD 1TB',
    price: 129.99,
    originalPrice: 159.99,
    discount: 19,
    image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=500',
    rating: 4.9,
    isNew: true
  },
  {
    id: 9,
    name: 'Gaming Mouse',
    price: 49.99,
    originalPrice: 69.99,
    discount: 29,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    rating: 4.5,
    isNew: false
  },
  {
    id: 10,
    name: 'Wireless Charger',
    price: 29.99,
    originalPrice: 39.99,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1587033411394-4b47bc15e0e3?w=500',
    rating: 4.1,
    isNew: false
  }
];

const ProductGrid = () => {
  return (
    <div className="product-grid-container bg-black/5">
      <h2 className="grid-title">Buy Now <span className="text-orange-500">Products</span> </h2>
      
      <div className="product-grid">
        {products.map((product) => (
           <Link to='/product'>
          <motion.div 
            key={product.id}
            className="product-card"
            whileHover={{ y: -5, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="product-badges">
              {product.discount > 0 && (
                <span className="discount-badge">-{product.discount}%</span>
              )}
              {product.isNew && (
                <span className="new-badge">New</span>
              )}
            </div>
            
            <div className="product-image-container">
              <img 
                src={product.image} 
                alt={product.name}
                className="product-image"
              />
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
              
              <div className="product-pricing">
                {product.originalPrice && (
                  <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                )}
                <span className="current-price">${product.price.toFixed(2)}</span>
              </div>
              
             
            </div>
          </motion.div>
          
          </Link>
        ))}
        
      </div>
      <div>
        <Link to='/products'>
      <button className="view-all-button rounded-full ">
        View All Product
        <svg viewBox="0 0 24 24" width="16" height="16">
          <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
        </svg>
      </button>
      </Link>
    </div>
      
    </div>
  );
};

export default ProductGrid;