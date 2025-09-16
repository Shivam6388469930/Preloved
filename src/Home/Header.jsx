import React, { useState } from 'react';
import {
  FaBars as Menu,
  FaSearch as Search,
  FaHeart as Heart,
  FaShoppingCart as ShoppingCart,
  FaUser as User
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const cartCount = 3; // Example cart count

  return (
    <>
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="bg-yellow-400 p-2 rounded-lg mr-3">
                <div className="w-6 h-6 bg-orange-500 rounded"></div>
              </div>
              <span className="text-2xl font-bold text-gray-900">PreLoved</span>
            </div>

            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <div className="bg-yellow-200  px-4 py-2 rounded-lg flex items-center hover:bg-yellow-300 transition-colors cursor-pointer">
                <Menu className="w-4 h-4 mr-2" />
                BROWSE CATEGORIES
              </div>
              {['Home', 'Shop', 'Blog', 'About', 'Sustainability'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-gray-700 hover:text-gray-900 flex items-center group"
                >
                  {item}
                  <span className="ml-1 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">+</span>
                </a>
              ))}
            </nav>

            {/* Right side icons */}
            <div className="flex items-center space-x-4">
              {isSearchVisible && (
                <input
                  type="search"
                  placeholder="Search Here"
                  className="border border-orange-400 px-3 py-1 rounded-md"
                />
              )}

              <Search
                className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 transition-colors"
                onClick={() => setIsSearchVisible(!isSearchVisible)}
              />
              
                <Link to="/wishlist">
              <Heart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 transition-colors" />
            </Link>
                <Link to="/cart">
                <ShoppingCart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 transition-colors" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
                </Link>
             
              <User
                className="w-5 h-5 text-gray-600 cursor-pointer hover:text-gray-900 transition-colors md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-white z-40 pt-16 px-4 overflow-y-auto">
          <div className="space-y-6 py-6">
            {['Home', 'Shop', 'Blog', 'About', 'Sustainability'].map((item) => (
              <a key={item} href="#" className="block text-lg font-medium text-gray-900">
                {item}
              </a>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <a href="#" className="block text-lg font-medium text-gray-900">
                Login / Register
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
