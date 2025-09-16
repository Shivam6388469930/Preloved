
import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";

const categories = [
  { title: "Men's Shirt", img: "https://picsum.photos/seed/shirtmen/200/200" },
  { title: "Men's Pant", img: "https://picsum.photos/seed/pantsmen/200/200" },
  { title: "Men's T-Shirt", img: "https://picsum.photos/seed/tshirtmen/200/200" },
  { title: "Men's Jeans", img: "https://picsum.photos/seed/jeansmen/200/200" },
  { title: "Men's Shorts", img: "https://picsum.photos/seed/shortsmen/200/200" },
  { title: "Men's Blazer", img: "https://picsum.photos/seed/blazermen/200/200" },
  { title: "Men's Suit", img: "https://picsum.photos/seed/suitmen/200/200" },
  { title: "Men's Kurta", img: "https://picsum.photos/seed/kurtamen/200/200" },
  { title: "Men's Innerwear", img: "https://picsum.photos/seed/innerwearmen/200/200" },

  { title: "Women's Top", img: "https://picsum.photos/seed/topwomen/200/200" },
  { title: "Women's Dress", img: "https://picsum.photos/seed/dresswomen/200/200" },
  { title: "Women's Kurti", img: "https://picsum.photos/seed/kurtiwomen/200/200" },
  { title: "Women's Saree", img: "https://picsum.photos/seed/sareewomen/200/200" },
  { title: "Women's Jeans", img: "https://picsum.photos/seed/jeanswomen/200/200" },
  { title: "Women's Leggings", img: "https://picsum.photos/seed/leggingswomen/200/200" },
  { title: "Women's Skirt", img: "https://picsum.photos/seed/skirtwomen/200/200" },
  { title: "Women's Nightwear", img: "https://picsum.photos/seed/nightwearwomen/200/200" },
  { title: "Women's Innerwear", img: "https://picsum.photos/seed/innerwearwomen/200/200" },

  { title: "Ladies Handbag", img: "https://picsum.photos/seed/handbag/200/200" },
  { title: "Tote Bag", img: "https://picsum.photos/seed/totebag/200/200" },
  { title: "Shoulder Bag", img: "https://picsum.photos/seed/shoulderbag/200/200" },
  { title: "Sling Bag", img: "https://picsum.photos/seed/slingbag/200/200" },
  { title: "Backpack", img: "https://picsum.photos/seed/backpack/200/200" },
  { title: "Laptop Bag", img: "https://picsum.photos/seed/laptopbag/200/200" },
  { title: "Messenger Bag", img: "https://picsum.photos/seed/messengerbag/200/200" },
  { title: "Duffel Bag", img: "https://picsum.photos/seed/duffelbag/200/200" },

  { title: "Men's Watch", img: "https://picsum.photos/seed/watchmen/200/200" },
  { title: "Men's Wallet", img: "https://picsum.photos/seed/walletmen/200/200" },
  { title: "Men's Belt", img: "https://picsum.photos/seed/beltmen/200/200" },
  { title: "Men's Sunglasses", img: "https://picsum.photos/seed/sunglassesmen/200/200" },
  { title: "Men's Cap", img: "https://picsum.photos/seed/capmen/200/200" },
  { title: "Men's Shoes", img: "https://picsum.photos/seed/shoesmen/200/200" },

  { title: "Women's Watch", img: "https://picsum.photos/seed/watchwomen/200/200" },
  { title: "Women's Earrings", img: "https://picsum.photos/seed/earrings/200/200" },
  { title: "Women's Necklace", img: "https://picsum.photos/seed/necklace/200/200" },
  { title: "Women's Bracelet", img: "https://picsum.photos/seed/bracelet/200/200" },
  { title: "Women's Sunglasses", img: "https://picsum.photos/seed/sunglasseswomen/200/200" },
  { title: "Women's Hair Accessories", img: "https://picsum.photos/seed/hairaccessories/200/200" },
  { title: "Women's Footwear", img: "https://picsum.photos/seed/footwearwomen/200/200" },
];

const CategoryCard = ({ title, img }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="min-w-[150px] sm:min-w-[170px] md:min-w-[190px] h-56 flex-shrink-0 bg-white rounded-xl shadow-md hover:shadow-lg overflow-hidden cursor-pointer transition-all duration-300"
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={img}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      </div>
      <div className="p-3 text-center">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-1">{title}</h3>
        <p className="text-xs text-gray-500 mt-1">Shop Now</p>
      </div>
    </motion.div>
  );
};

export default function Subcategory() {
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

  const scroll = (dir) => {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = 400;
    container.scrollBy({
      left: dir === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });

    // Check scroll position after animation completes
    setTimeout(checkScrollPosition, 500);
  };

  return (
    <div className=" product-grid-container bg-black/5">
       <h2 className="slider-title">Shop by <span className="text-orange-500">Trending Categories</span></h2>
      <div className="relative max-w-7xl mx-auto">
        {/* Left Arrow */}
        {showLeftArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll("left")}
            className="absolute z-10 left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </motion.button>
        )}

        {/* Scrollable Slider */}
        <div
          ref={scrollRef}
          onScroll={checkScrollPosition}
          className="flex overflow-x-auto scrollbar-hide gap-5  scroll-smooth"
          style={{
            WebkitOverflowScrolling: "touch",
            scrollBehavior: "smooth",
          }}
        >
          {categories.map((cat, index) => (
            <Link to='/products'>
            <CategoryCard key={index} title={cat.title} img={cat.img} />
            </Link>
          ))}
        </div>

        {/* Right Arrow */}
        {showRightArrow && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => scroll("right")}
            className="absolute z-10 right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow-lg hover:bg-gray-100 transition-all"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </motion.button>
        )}
      </div>
    </div>
  );
}
