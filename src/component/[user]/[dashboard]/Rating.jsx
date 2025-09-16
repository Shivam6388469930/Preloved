import React, { useState, useEffect } from 'react';

const RatingReviewDashboard = () => {
  // Sample data for demonstration
  const initialReviews = [
    {
      id: 1,
      product: "Wireless Headphones",
      rating: 4.5,
      date: "2023-10-15",
      comment: "Great sound quality and battery life. Comfortable for long sessions.",
      helpful: 12,
      verified: true
    },
    {
      id: 2,
      product: "Smart Watch Series 5",
      rating: 3,
      date: "2023-09-22",
      comment: "Decent features but battery drains too quickly. Needs daily charging.",
      helpful: 5,
      verified: true
    },
    {
      id: 3,
      product: "Bluetooth Speaker",
      rating: 5,
      date: "2023-11-05",
      comment: "Amazing sound for its size! Waterproof feature works perfectly.",
      helpful: 20,
      verified: false
    },
    {
      id: 4,
      product: "Wireless Headphones",
      rating: 2,
      date: "2023-08-17",
      comment: "Stopped working after 2 months. Customer service was unhelpful.",
      helpful: 8,
      verified: true
    },
    {
      id: 5,
      product: "Gaming Keyboard",
      rating: 4,
      date: "2023-10-30",
      comment: "Responsive keys and RGB lighting is customizable. Would recommend.",
      helpful: 15,
      verified: true
    },
    {
      id: 6,
      product: "Smart Watch Series 5",
      rating: 4.5,
      date: "2023-11-12",
      comment: "Excellent health tracking features. Screen is bright and clear.",
      helpful: 7,
      verified: true
    },
  ];

  const [reviews, setReviews] = useState(initialReviews);
  const [filteredReviews, setFilteredReviews] = useState(initialReviews);
  const [sortBy, setSortBy] = useState('date');
  const [filterRating, setFilterRating] = useState('all');
  const [filterProduct, setFilterProduct] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Get unique products for filter dropdown
  const products = [...new Set(initialReviews.map(review => review.product))];

  // Calculate statistics
  const totalReviews = reviews.length;
  const averageRating = reviews.reduce((acc, review) => acc + review.rating, 0) / totalReviews;
  const ratingDistribution = {
    5: reviews.filter(r => r.rating >= 4.5).length,
    4: reviews.filter(r => r.rating >= 3.5 && r.rating < 4.5).length,
    3: reviews.filter(r => r.rating >= 2.5 && r.rating < 3.5).length,
    2: reviews.filter(r => r.rating >= 1.5 && r.rating < 2.5).length,
    1: reviews.filter(r => r.rating < 1.5).length,
  };

  // Apply filters and sorting
  useEffect(() => {
    let result = [...reviews];
    
    // Apply rating filter
    if (filterRating !== 'all') {
      const ratingValue = parseInt(filterRating);
      result = result.filter(review => Math.floor(review.rating) === ratingValue);
    }
    
    // Apply product filter
    if (filterProduct !== 'all') {
      result = result.filter(review => review.product === filterProduct);
    }
    
    // Apply search term
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(review => 
        review.comment.toLowerCase().includes(term) || 
        review.product.toLowerCase().includes(term)
      );
    }
    
    // Apply sorting
    switch(sortBy) {
      case 'date':
        result.sort((a, b) => new Date(b.date) - new Date(a.date));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'helpful':
        result.sort((a, b) => b.helpful - a.helpful);
        break;
      default:
        break;
    }
    
    setFilteredReviews(result);
  }, [reviews, sortBy, filterRating, filterProduct, searchTerm]);

  // Function to render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">★</span>);
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-300">★</span>);
    }
    
    return stars;
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Rating & Review History</h1>
        <p className="text-gray-600 mb-8">Manage and track all your product reviews</p>
        
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-700">Total Reviews</h3>
            <p className="text-3xl font-bold text-indigo-600">{totalReviews}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-700">Average Rating</h3>
            <div className="flex items-center">
              <span className="text-3xl font-bold text-indigo-600 mr-2">{averageRating.toFixed(1)}</span>
              <div className="flex">
                {renderStars(averageRating)}
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-700">Helpful Votes</h3>
            <p className="text-3xl font-bold text-indigo-600">
              {reviews.reduce((acc, review) => acc + review.helpful, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-medium text-gray-700">Verified Reviews</h3>
            <p className="text-3xl font-bold text-indigo-600">
              {reviews.filter(r => r.verified).length}
            </p>
          </div>
        </div>
        
        {/* Rating Distribution */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Rating Distribution</h2>
          <div className="space-y-2">
            {[5, 4, 3, 2, 1].map((rating) => (
              <div key={rating} className="flex items-center">
                <span className="w-16 text-gray-600">{rating} stars</span>
                <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-yellow-400" 
                    style={{ width: `${(ratingDistribution[rating] / totalReviews) * 100}%` }}
                  ></div>
                </div>
                <span className="w-16 text-right text-gray-600">
                  {ratingDistribution[rating]} ({Math.round((ratingDistribution[rating] / totalReviews) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Filters and Search */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="date">Date (Newest)</option>
                <option value="rating">Rating (Highest)</option>
                <option value="helpful">Most Helpful</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Rating</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                value={filterRating}
                onChange={(e) => setFilterRating(e.target.value)}
              >
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filter by Product</label>
              <select 
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                value={filterProduct}
                onChange={(e) => setFilterProduct(e.target.value)}
              >
                <option value="all">All Products</option>
                {products.map(product => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Search Reviews</label>
              <input 
                type="text" 
                placeholder="Search keywords..." 
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
        
        {/* Reviews List */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <h2 className="text-xl font-semibold text-gray-800 p-6 border-b">Your Reviews ({filteredReviews.length})</h2>
          
          {filteredReviews.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500">No reviews match your filters. Try adjusting your criteria.</p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {filteredReviews.map(review => (
                <li key={review.id} className="p-6 hover:bg-gray-50">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{review.product}</h3>
                      <div className="flex items-center mt-1">
                        <div className="flex">
                          {renderStars(review.rating)}
                        </div>
                        <span className="ml-2 text-gray-600">{review.rating.toFixed(1)}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-sm text-gray-500">{new Date(review.date).toLocaleDateString()}</span>
                      {review.verified && (
                        <div className="inline-flex items-center px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs ml-2">
                          Verified Purchase
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <p className="mt-3 text-gray-700">{review.comment}</p>
                  
                  <div className="mt-4 flex items-center text-sm text-gray-500">
                    <span>Helpful ({review.helpful})</span>
                    <button className="ml-4 text-indigo-600 hover:text-indigo-800">Edit</button>
                    <button className="ml-4 text-red-600 hover:text-red-800">Delete</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default RatingReviewDashboard;