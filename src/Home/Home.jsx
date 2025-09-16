


import React, { useState, useEffect } from "react";
import {
  Heart,
  ShoppingCart,
  Search,
  User,
  Menu,
  Star,
  Play,
  ArrowRight,
  Instagram,
  Twitter,
  Facebook,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import CategorySlider from "./CategorySlider";
import HeroComponent from "./HeroComponent";
import Placebrand from "./PLacebrand";
import ProductCard from "./ProductCard";
import { faker } from "@faker-js/faker";
import Subcategory from "./Subcategory";
import Product from "./Product";
import TopDeals from "./TopDeals";
import ProductGrid from "./ProductGrid";

// import { useContext } from "react";
// import userContext from "./Contextapi";

// Generate an array of 6 fake products
const generateFakeProducts = (count = 6) => {
  return Array.from({ length: count }).map(() => ({
    id: faker.string.uuid(),
    name: faker.commerce.productName(),
    description: faker.commerce.productDescription(),
    image: faker.image.urlLoremFlickr({ category: "fashion", width: 400, height: 300 }),
    price: faker.commerce.price(),
  }));
};

const PixioHomepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [likedProducts, setLikedProducts] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState([]);
    // const usecontext=useContext(userContext)

  // ✅ Define heroSlides here
  const heroSlides = [
    {
      title: "Sustainable Fashion",
      subtitle: "For The Planet",
      description: "Look good, feel good, do good.",
      offer: "Free shipping on all orders over $50!",
      image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f",
      bgColor: "from-green-100 to-blue-100",
      cta: "SHOP NOW"
    },
    {
      title: "Pre-Loved",
      subtitle: "But Like New",
      description: "Quality secondhand at first-hand prices.",
      offer: "30% off your first purchase with code PIXIO30",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5",
      bgColor: "from-purple-100 to-pink-100",
      cta: "BROWSE DEALS"
    },
    {
      title: "Trendy Styles",
      subtitle: "Without The Price Tag",
      description: "Curated vintage & contemporary pieces.",
      offer: "New arrivals every Thursday!",
      image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9",
      bgColor: "from-yellow-100 to-orange-100",
      cta: "EXPLORE TRENDS"
    }
  ];

  useEffect(() => {
    setProducts(generateFakeProducts(6));
  }, []);

  const toggleLike = (productId) => {
    setLikedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // ✅ Use heroSlides safely now
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <HeroComponent />
      <div className=" mt-2">
        <CategorySlider />
      </div>
      <div className="mt-2">
        <TopDeals/>
      </div>
      <div className="mt-2">
      <Subcategory/>
      </div>
      <div className="mt-2">
        <Product/>
      </div>
       <div className="mt-2">
        <ProductGrid/>
      </div>


        
     

        <Placebrand />
  
</div>
  );
};


export default PixioHomepage;
