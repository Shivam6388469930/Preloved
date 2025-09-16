import React, { useState } from 'react';
import { FaHeart, FaTrash, FaShoppingCart, FaSearch, FaPlus, FaMinus } from 'react-icons/fa';

const WishlistPage = () => {
  // Sample wishlist data
  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      originalPrice: 129.99,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      inStock: true,
      quantity: 1
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      originalPrice: 249.99,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      inStock: true,
      quantity: 1
    },
    {
      id: 3,
      name: 'Gaming Keyboard',
      price: 79.99,
      originalPrice: 99.99,
      image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400',
      inStock: false,
      quantity: 1
    },
    {
      id: 4,
      name: 'Bluetooth Speaker',
      price: 59.99,
      originalPrice: 79.99,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      inStock: true,
      quantity: 1
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');

  // Filter items based on search term
  const filteredItems = wishlistItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Remove item from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id));
  };

  // Move to cart (you would implement your cart logic here)
  const moveToCart = (item) => {
    alert(`Added ${item.name} to cart!`);
    // Typically you would dispatch to your cart state here
  };

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setWishlistItems(wishlistItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Calculate total
  const total = wishlistItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Wishlist</h1>
          <p className="text-gray-600">Your favorite items all in one place</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative max-w-md mx-auto">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search your wishlist..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        {/* Wishlist Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Wishlist Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Wishlist Items ({wishlistItems.length})
              </h2>

              {filteredItems.length === 0 ? (
                <div className="text-center py-12">
                  <FaHeart className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                  <p className="text-gray-600">No items in your wishlist</p>
                  <p className="text-sm text-gray-500 mt-1">
                    {searchTerm ? 'Try a different search term' : 'Start adding some favorites!'}
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredItems.map((item) => (
                    <div key={item.id} className="flex items-center border-b border-gray-200 pb-4 last:border-b-0">
                      {/* Product Image */}
                      <div className="flex-shrink-0 w-20 h-20">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="ml-4 flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                        <div className="flex items-center mt-1">
                          <span className="text-xl font-bold text-gray-900">${item.price}</span>
                          {item.originalPrice > item.price && (
                            <span className="ml-2 text-sm text-gray-500 line-through">
                              ${item.originalPrice}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center mt-2">
                          <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                            item.inStock 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {item.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 rounded-md hover:bg-gray-100"
                        >
                          <FaMinus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 rounded-md hover:bg-gray-100"
                        >
                          <FaPlus className="h-3 w-3" />
                        </button>
                      </div>

                      {/* Action Buttons */}
                      <div className="ml-4 flex flex-col space-y-2">
                        <button
                          onClick={() => moveToCart(item)}
                          disabled={!item.inStock}
                          className={`flex items-center justify-center px-4 py-2 rounded-md text-sm font-medium ${
                            item.inStock
                              ? 'bg-blue-600 text-white hover:bg-blue-700'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          }`}
                        >
                          <FaShoppingCart className="h-4 w-4 mr-2" />
                          Add to Cart
                        </button>
                        <button
                          onClick={() => removeFromWishlist(item.id)}
                          className="flex items-center justify-center px-4 py-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded-md"
                        >
                          <FaTrash className="h-4 w-4 mr-2" />
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Wishlist Summary</h2>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items</span>
                  <span className="font-medium">{wishlistItems.length}</span>
                </div>
                
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Value</span>
                  <span className="font-bold text-xl text-blue-600">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 font-medium">
                  Add All to Cart
                </button>
                <button className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:bg-gray-50 font-medium">
                  Share Wishlist
                </button>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">Pro Tip</h3>
                <p className="text-sm text-blue-800">
                  Items in your wishlist are saved for 30 days. Add them to your cart when you're ready to purchase!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;