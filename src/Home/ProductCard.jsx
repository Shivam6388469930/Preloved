import React from 'react';
import { FaHeart } from 'react-icons/fa';

const ProductCard = ({ product, isLiked, onLikeToggle }) => {
  return (
    <div
      className="relative max-w-sm w-full rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-transform duration-300 bg-[url('/textures/card-bg.png')] bg-cover bg-center text-gray-800"
    >
      {/* Heart Icon */}
      <button
        onClick={onLikeToggle}
        className={`absolute top-3 right-3 bg-white rounded-full p-2 shadow transition-colors duration-300 ${
          isLiked ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
        }`}
        aria-label={isLiked ? 'Remove from wishlist' : 'Add to wishlist'}
      >
        <FaHeart size={18} />
      </button>

      {/* Product Image */}
      <div className="overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-52 object-cover transition-transform duration-500 ease-in-out hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-4 bg-white bg-opacity-90 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-1">{product.name}</h3>
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>

       
        
      </div>
    </div>
  );
};

export default ProductCard;
