import React, { useState } from 'react';
import { FaTrash, FaPlus, FaMinus, FaShoppingCart } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const CartPage = () => {
  // Sample cart data
  const [cartItems, setCartItems] = useState(
   [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 99.99,
    quantity: 1,
    image: "https://img.freepik.com/free-photo/modern-headphones-digital-device_23-2148206350.jpg", 
    inStock: true
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 199.99,
    quantity: 2,
    image: "https://img.freepik.com/free-photo/black-smartwatch-with-digital-screen_53876-96801.jpg", 
    inStock: true
  },
  {
    id: 3,
    name: "Laptop Backpack",
    price: 49.99,
    quantity: 1,
    image: "https://img.freepik.com/free-photo/black-school-backpack-isolated-white-background_1232-2983.jpg", 
    inStock: true
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    price: 79.99,
    quantity: 1,
    image: "https://img.freepik.com/free-photo/portable-wireless-speaker-isolated-white-background_93675-132729.jpg", 
    inStock: true
  },
  {
    id: 5,
    name: "DSLR Camera",
    price: 599.99,
    quantity: 1,
    image: "https://img.freepik.com/free-photo/professional-dslr-camera-isolated-white-background_93675-133027.jpg", 
    inStock: true
  }
]
);

  // Calculate totals
  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 5.99 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  // Update quantity
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ));
  };

  // Remove item from cart
  const removeItem = (id) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  // Empty cart
  const emptyCart = () => {
    setCartItems([]);
  };

  return (
    <div className=" bg-gray-50 py-8">
      <div className="  px-4 sm:px-6 lg:px-8">
        

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <FaShoppingCart className="text-6xl text-gray-300 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-gray-700 mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-6">Start shopping to add items to your cart</p>
            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Continue Shopping
            </button>
          </div>
        ) : (
         <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
             <div className="">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold">Cart Items ({cartItems.length})</h2>
                  <button
                    onClick={emptyCart}
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Clear Cart
                  </button>
                </div>

                <div className="space-y-6 ">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center  justify-center border-b pb-6 last:border-b-0 last:pb-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-cover rounded-lg mr-4"
                      />
                      
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">{item.name}</h3>
                        <p className="text-green-600 font-semibold">${item.price.toFixed(2)}</p>
                        {!item.inStock && (
                          <p className="text-red-500 text-sm">Out of Stock</p>
                        )}
                      </div>

                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                        >
                          <FaMinus className="text-sm" />
                        </button>
                        
                        <span className="w-10 text-center font-medium">{item.quantity}</span>
                        
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200"
                        >
                          <FaPlus className="text-sm" />
                        </button>
                      </div>

                      <div className="ml-6 text-right flex justify-center items-center gap-2">
                        <p className="text-lg font-semibold">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Order Summary */}
             <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-8">
                <h2 className="text-xl font-semibold mb-6">Order Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span>${shipping.toFixed(2)}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Tax</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  
                  <div className="border-t pt-4 mt-4">
                    <div className="flex justify-between text-lg font-semibold">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                  <Link to='/checkout'>
                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium mb-4">
                  Proceed to Checkout
                </button>
                </Link>
                <Link to='/products'>
                <button className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  Continue Shopping
                </button>
</Link>
                <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold text-blue-900 mb-2">Free Shipping</h3>
                  <p className="text-sm text-blue-700">
                    Get free shipping on orders over $100!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;