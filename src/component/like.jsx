
        const { useState, useEffect } = React;

        // Star Rating Component
        const StarRating = ({ rating, setRating, editable = false }) => {
            const [hover, setHover] = useState(0);
            
            return (
                <div className="flex">
                    {[...Array(5)].map((_, index) => {
                        const starValue = index + 1;
                        return (
                            <button
                                key={index}
                                type="button"
                                className={`text-2xl ${editable ? 'cursor-pointer' : 'cursor-default'} ${
                                    starValue <= (hover || rating) ? 'text-yellow-400' : 'text-gray-300'
                                }`}
                                onClick={() => editable && setRating(starValue)}
                                onMouseEnter={() => editable && setHover(starValue)}
                                onMouseLeave={() => editable && setHover(0)}
                            >
                                {starValue <= (hover || rating) ? '★' : '☆'}
                            </button>
                        );
                    })}
                </div>
            );
        };

        // Review Component
        const Review = ({ review, onLike }) => {
            const [isLiked, setIsLiked] = useState(false);
            const [likeCount, setLikeCount] = useState(review.likes || 0);

            const handleLike = () => {
                if (isLiked) {
                    setLikeCount(likeCount - 1);
                } else {
                    setLikeCount(likeCount + 1);
                }
                setIsLiked(!isLiked);
                onLike(review.id, !isLiked);
            };

            return (
                <div className="bg-white p-4 rounded-lg shadow mb-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                {review.user.charAt(0)}
                            </div>
                            <div className="ml-3">
                                <h4 className="font-semibold">{review.user}</h4>
                                <p className="text-sm text-gray-500">{review.date}</p>
                            </div>
                        </div>
                        <StarRating rating={review.rating} editable={false} />
                    </div>
                    <p className="mt-3 text-gray-700">{review.comment}</p>
                    <div className="mt-3 flex items-center">
                        <button 
                            onClick={handleLike}
                            className={`flex items-center ${isLiked ? 'text-blue-500' : 'text-gray-500'} hover:text-blue-700`}
                        >
                            <i className={`${isLiked ? 'fas' : 'far'} fa-thumbs-up mr-1`}></i>
                            <span>{likeCount}</span>
                        </button>
                    </div>
                </div>
            );
        };

        // Review Form Component
        const ReviewForm = ({ onSubmit }) => {
            const [rating, setRating] = useState(0);
            const [comment, setComment] = useState('');
            const [user, setUser] = useState('');

            const handleSubmit = (e) => {
                e.preventDefault();
                if (rating === 0 || !comment.trim() || !user.trim()) {
                    alert('Please provide a rating, your name, and a comment');
                    return;
                }

                const newReview = {
                    id: Date.now(),
                    user: user,
                    rating: rating,
                    comment: comment,
                    date: new Date().toLocaleDateString('en-US', { 
                        year: 'numeric', 
                        month: 'short', 
                        day: 'numeric' 
                    }),
                    likes: 0
                };

                onSubmit(newReview);
                setRating(0);
                setComment('');
                setUser('');
            };

            return (
                <div className="bg-white p-6 rounded-lg shadow mb-8">
                    <h3 className="text-xl font-semibold mb-4">Write a Review</h3>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Your Name</label>
                            <input
                                type="text"
                                value={user}
                                onChange={(e) => setUser(e.target.value)}
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Enter your name"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Rating</label>
                            <StarRating rating={rating} setRating={setRating} editable={true} />
                        </div>
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2">Your Review</label>
                            <textarea
                                value={comment}
                                onChange={(e) => setComment(e.target.value)}
                                rows="4"
                                className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Share your experience with this product"
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                        >
                            Submit Review
                        </button>
                    </form>
                </div>
            );
        };

        // Main Component
        const ReviewSystem = () => {
            const [reviews, setReviews] = useState([]);
            const [sortBy, setSortBy] = useState('newest');
            const [filterRating, setFilterRating] = useState('all');

            // Sample initial reviews
            useEffect(() => {
                const sampleReviews = [
                    {
                        id: 1,
                        user: 'Alex Johnson',
                        rating: 5,
                        comment: 'This product exceeded my expectations! The quality is outstanding and it arrived sooner than expected.',
                        date: 'Oct 12, 2023',
                        likes: 8
                    },
                    {
                        id: 2,
                        user: 'Maria Garcia',
                        rating: 4,
                        comment: 'Very good product, but the instructions could be clearer. Overall, I\'m satisfied with my purchase.',
                        date: 'Oct 5, 2023',
                        likes: 5
                    },
                    {
                        id: 3,
                        user: 'James Wilson',
                        rating: 3,
                        comment: 'It\'s okay for the price, but I\'ve seen better quality elsewhere. Does the job but nothing special.',
                        date: 'Sep 28, 2023',
                        likes: 2
                    },
                    {
                        id: 4,
                        user: 'Sarah Miller',
                        rating: 5,
                        comment: 'Absolutely love it! Will definitely buy again and recommend to my friends. Five stars!',
                        date: 'Sep 15, 2023',
                        likes: 12
                    }
                ];
                setReviews(sampleReviews);
            }, []);

            const handleNewReview = (newReview) => {
                setReviews([newReview, ...reviews]);
            };

            const handleLike = (id, isLiked) => {
                setReviews(reviews.map(review => {
                    if (review.id === id) {
                        return {
                            ...review,
                            likes: isLiked ? review.likes + 1 : Math.max(0, review.likes - 1)
                        };
                    }
                    return review;
                }));
            };

            const filteredAndSortedReviews = () => {
                let result = [...reviews];
                
                // Filter by rating
                if (filterRating !== 'all') {
                    result = result.filter(review => review.rating === parseInt(filterRating));
                }
                
                // Sort reviews
                if (sortBy === 'newest') {
                    result.sort((a, b) => new Date(b.date) - new Date(a.date));
                } else if (sortBy === 'highest') {
                    result.sort((a, b) => b.rating - a.rating);
                } else if (sortBy === 'lowest') {
                    result.sort((a, b) => a.rating - b.rating);
                } else if (sortBy === 'most-liked') {
                    result.sort((a, b) => b.likes - a.likes);
                }
                
                return result;
            };

            // Calculate average rating
            const averageRating = reviews.length > 0 
                ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
                : 0;

            // Calculate rating distribution
            const ratingDistribution = {5: 0, 4: 0, 3: 0, 2: 0, 1: 0};
            reviews.forEach(review => {
                ratingDistribution[review.rating]++;
            });

            return (
                <div className="container mx-auto px-4 py-8 max-w-4xl">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">Product Reviews</h1>
                    <p className="text-gray-600 mb-8">See what our customers are saying about this product</p>
                    
                    {/* Rating Summary */}
                    <div className="bg-white p-6 rounded-lg shadow mb-8">
                        <div className="flex flex-col md:flex-row items-center">
                            <div className="md:w-1/3 text-center mb-6 md:mb-0">
                                <div className="text-5xl font-bold text-blue-600">{averageRating}</div>
                                <div className="mt-2">
                                    <StarRating rating={averageRating} editable={false} />
                                </div>
                                <p className="text-gray-600 mt-2">{reviews.length} reviews</p>
                            </div>
                            <div className="md:w-2/3 md:pl-8 w-full">
                                {[5, 4, 3, 2, 1].map((stars) => (
                                    <div key={stars} className="flex items-center mt-2">
                                        <div className="w-12 text-gray-600">{stars} stars</div>
                                        <div className="flex-1 h-3 bg-gray-200 rounded-full mx-2 overflow-hidden">
                                            <div 
                                                className="h-full bg-yellow-400" 
                                                style={{ 
                                                    width: `${reviews.length ? (ratingDistribution[stars] / reviews.length) * 100 : 0}%` 
                                                }}
                                            ></div>
                                        </div>
                                        <div className="w-12 text-right text-gray-600">
                                            {ratingDistribution[stars]}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    
                    {/* Filters */}
                    <div className="bg-white p-4 rounded-lg shadow mb-6 flex flex-wrap gap-4">
                        <div>
                            <label className="text-gray-700 mr-2">Sort by:</label>
                            <select 
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="newest">Newest</option>
                                <option value="highest">Highest Rated</option>
                                <option value="lowest">Lowest Rated</option>
                                <option value="most-liked">Most Liked</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-gray-700 mr-2">Filter by rating:</label>
                            <select 
                                value={filterRating}
                                onChange={(e) => setFilterRating(e.target.value)}
                                className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                            >
                                <option value="all">All Ratings</option>
                                <option value="5">5 Stars</option>
                                <option value="4">4 Stars</option>
                                <option value="3">3 Stars</option>
                                <option value="2">2 Stars</option>
                                <option value="1">1 Star</option>
                            </select>
                        </div>
                    </div>
                    
                    {/* Review Form */}
                    <ReviewForm onSubmit={handleNewReview} />
                    
                    {/* Reviews List */}
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Customer Reviews ({filteredAndSortedReviews().length})</h3>
                        {filteredAndSortedReviews().length > 0 ? (
                            filteredAndSortedReviews().map(review => (
                                <Review 
                                    key={review.id} 
                                    review={review} 
                                    onLike={handleLike} 
                                />
                            ))
                        ) : (
                            <p className="text-gray-600 text-center py-8">No reviews match your selected filters.</p>
                        )}
                    </div>
                </div>
            );
        };
