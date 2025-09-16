import React, { useRef, useState, useEffect } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import '../ProductGrid.css';

const categories = [
  { name: "Cloth", image: "/category/cloth.jpg" },
  { name: "Watch", image: "/category/watch.jpg" },
  { name: "Shoes", image: "/category/shoe.jpg" },
  { name: "Purse", image: "/category/purse.jpg" },
  { name: "Wallet", image: "/category/wallet.jpg" },
  { name: "Men Accessories", image: "/category/mens.jpg" },
  { name: "Women Accessories", image: "/category/women.jpg" },
  { name: "Jewelry", image: "/category/jewelry.jpg" },
  { name: "Bags", image: "/category/bags.jpg" },
  { name: "Sunglasses", image: "/category/sunglasses.jpg" },
];

const CategorySlider = () => {
  const scrollRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScrollPosition = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const scroll = (direction) => {
    const scrollAmount = 300;
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    const currentRef = scrollRef.current;
    currentRef?.addEventListener("scroll", checkScrollPosition);
    return () => {
      currentRef?.removeEventListener("scroll", checkScrollPosition);
    };
  }, []);

  const handleCategoryClick = (categoryName) => {
    console.log(`Category clicked: ${categoryName}`);
    // Add your category click logic here
  };

  return (
    <div className="product-grid-container bg-black/5">
      <h2 className="slider-title">Top<span className="text-orange-500"> Categories</span></h2>
      {/* <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-gray-800">
        Shop by Categories
      </h2> */}

      <div className="relative">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll("left")}
            className="absolute left-0 z-10 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll left"
          >
            <FaChevronLeft className="text-gray-700" />
          </motion.button>
        )}

        {/* Scrollable Category List */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 px-2 py-4 scrollbar-hide scroll-smooth"
        >
          {categories.map((category, index) => (
            <Link to='/products'>
            <motion.div
              key={index}
              className="flex-shrink-0 w-36 sm:w-44 flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
            >
              <div
                className="relative w-36 sm:w-44 h-36 sm:h-44 rounded-full overflow-hidden flex items-center justify-center cursor-pointer border-4 border-yellow-400 shadow-md hover:shadow-xl transition-all duration-300 group"
                onClick={() => handleCategoryClick(category.name)}
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-full" />
              </div>
              <div className="mt-4 text-center font-semibold text-base sm:text-lg text-gray-800">
                {category.name}
              </div>
            </motion.div>
            </Link>
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll("right")}
            className="absolute right-0 z-10 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label="Scroll right"
          >
            <FaChevronRight className="text-gray-700" />
          </motion.button>
        )}
      </div>
    </div>
  );
};

export default CategorySlider;