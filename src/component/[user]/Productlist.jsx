import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';


// Mock product data
const mockProducts = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 89.99,
    category: 'electronics',
    rating: 4.5,
    image: 'https://img.freepik.com/free-photo/wireless-headphones-digital-device_23-2149122320.jpg',
    inStock: true,
    brand: 'SoundMax'
  },
  {
    id: 2,
    name: 'Running Shoes',
    price: 129.99,
    category: 'clothing',
    rating: 4.2,
    image: 'https://img.freepik.com/free-photo/sport-running-shoes_1203-3412.jpg',
    inStock: true,
    brand: 'RunFast'
  },
  {
    id: 3,
    name: 'Smart Watch',
    price: 199.99,
    category: 'electronics',
    rating: 4.7,
    image: 'https://img.freepik.com/free-photo/modern-smartwatch-digital-device_53876-96804.jpg',
    inStock: false,
    brand: 'TechTime'
  },
  {
    id: 4,
    name: 'Coffee Maker',
    price: 59.99,
    category: 'home',
    rating: 4.0,
    image: 'https://img.freepik.com/free-photo/modern-coffee-machine_144627-26558.jpg',
    inStock: true,
    brand: 'BrewMaster'
  },
  {
    id: 5,
    name: 'Backpack',
    price: 49.99,
    category: 'accessories',
    rating: 4.3,
    image: 'https://img.freepik.com/free-photo/backpack_144627-38160.jpg',
    inStock: true,
    brand: 'TravelGear'
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 34.99,
    category: 'home',
    rating: 3.9,
    image: 'https://img.freepik.com/free-photo/stylish-desk-lamp_144627-30242.jpg',
    inStock: true,
    brand: 'HomeGlow'
  },
  {
    id: 7,
    name: 'Water Bottle',
    price: 24.99,
    category: 'accessories',
    rating: 4.6,
    image: 'https://img.freepik.com/free-photo/sports-water-bottle_144627-31546.jpg',
    inStock: true,
    brand: 'Hydrate'
  },
  {
    id: 8,
    name: 'Fitness Tracker',
    price: 79.99,
    category: 'electronics',
    rating: 4.1,
    image: 'https://img.freepik.com/free-photo/smart-fitness-tracker_53876-143215.jpg',
    inStock: false,
    brand: 'FitLife'
  }
];


// Extract unique categories and brands for filters
const categories = [...new Set(mockProducts.map(product => product.category))];
const brands = [...new Set(mockProducts.map(product => product.brand))];

const ProductPage = () => {
  const [products, setProducts] = useState(mockProducts);
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    rating: 'all',
    inStock: false,
    brand: 'all',
    search: ''
  });

  // Apply filters whenever filters state changes
  useEffect(() => {
    let filteredProducts = [...mockProducts];
    
    // Category filter
    if (filters.category !== 'all') {
      filteredProducts = filteredProducts.filter(product => 
        product.category === filters.category
      );
    }
    
    // Price range filter
    if (filters.priceRange !== 'all') {
      const [min, max] = filters.priceRange.split('-').map(Number);
      filteredProducts = filteredProducts.filter(product => {
        if (max) {
          return product.price >= min && product.price <= max;
        } else {
          return product.price >= min;
        }
      });
    }
    
    // Rating filter
    if (filters.rating !== 'all') {
      filteredProducts = filteredProducts.filter(product => 
        product.rating >= Number(filters.rating)
      );
    }
    
    // In stock filter
    if (filters.inStock) {
      filteredProducts = filteredProducts.filter(product => product.inStock);
    }
    
    // Brand filter
    if (filters.brand !== 'all') {
      filteredProducts = filteredProducts.filter(product => 
        product.brand === filters.brand
      );
    }
    
    // Search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase();
      filteredProducts = filteredProducts.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.brand.toLowerCase().includes(searchTerm)
      );
    }
    
    setProducts(filteredProducts);
  }, [filters]);

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters(prevFilters => ({
      ...prevFilters,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const resetFilters = () => {
    setFilters({
      category: 'all',
      priceRange: 'all',
      rating: 'all',
      inStock: false,
      brand: 'all',
      search: ''
    });
  };

  return (
    <div className='gap' >
      
      
      <div className="container">
        <aside className="filters-sidebar">
          <div className="filters-header">
            <h2>Filters</h2>
            <button onClick={resetFilters} className="reset-btn">Reset</button>
          </div>
          
          <div className="filter-group">
            <h3>Search</h3>
            <input
              type="text"
              name="search"
              placeholder="Search products..."
              value={filters.search}
              onChange={handleFilterChange}
              className="search-input"
            />
          </div>
          
          <div className="filter-group">
            <h3>Category</h3>
            <select 
              name="category" 
              value={filters.category} 
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <h3>Price Range</h3>
            <select 
              name="priceRange" 
              value={filters.priceRange} 
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">All Prices</option>
              <option value="0-25">Under $25</option>
              <option value="25-50">$25 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-9999">Over $100</option>
            </select>
          </div>
          
          <div className="filter-group">
            <h3>Rating</h3>
            <select 
              name="rating" 
              value={filters.rating} 
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">All Ratings</option>
              <option value="4.5">4.5 & above</option>
              <option value="4">4 & above</option>
              <option value="3">3 & above</option>
            </select>
          </div>
          
          <div className="filter-group">
            <h3>Brand</h3>
            <select 
              name="brand" 
              value={filters.brand} 
              onChange={handleFilterChange}
              className="filter-select"
            >
              <option value="all">All Brands</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>{brand}</option>
              ))}
            </select>
          </div>
          
          <div className="filter-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="inStock"
                checked={filters.inStock}
                onChange={handleFilterChange}
              />
              In Stock Only
            </label>
          </div>
        </aside>
        
        <main className="products-container">
          <div className="products-header">
            <p>{products.length} products found</p>
          </div>
          
          {products.length === 0 ? (
            <div className="no-products">
              <h3>No products match your filters</h3>
              <p>Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
              //  < Link to={`/product/${product.id}`}>
               < Link to={`/product`}>
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} />
                    {!product.inStock && <div className="out-of-stock">Out of Stock</div>}
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-brand">{product.brand}</p>
                    <div className="product-rating">
                      {'★'.repeat(Math.floor(product.rating))}
                      {'☆'.repeat(5 - Math.floor(product.rating))}
                      <span className="rating-value">({product.rating})</span>
                    </div>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                  
                  </div>
                </div>
                   </Link>
              ))}
           
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ProductPage;