// ProductDetails.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Star,
  ShoppingCart,
  Heart,
  ArrowLeft,
  Truck,
  Shield,
  RotateCw,
} from 'react-feather';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock API call
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const mockProduct = {
          id: parseInt(id),
          name: 'Premium Wireless Headphones',
          price: 299.99,
          originalPrice: 399.99,
          description:
            'Experience crystal-clear audio with our premium wireless headphones. Featuring active noise cancellation, 30-hour battery life, and premium comfort.',
          images: [
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
            'https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=500',
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
          ],
          category: 'Electronics',
          brand: 'AudioPro',
          rating: 4.5,
          reviews: 1247,
          inStock: true,
          features: [
            'Active Noise Cancellation',
            '30-hour battery life',
            'Bluetooth 5.0',
            'Memory foam ear cushions',
            'Voice assistant compatible',
          ],
          specifications: {
            weight: '250g',
            connectivity: 'Bluetooth 5.0',
            battery: '30 hours',
            charging: 'USB-C',
          },
        };
        setProduct(mockProduct);
      } catch (error) {
        console.error('Error fetching product:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    alert(`Added ${quantity} ${product.name} to cart!`);
  };

  const handleBuyNow = () => {
    alert(`Proceeding to checkout with ${quantity} ${product.name}`);
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-[50vh] text-lg">
        Loading product...
      </div>
    );
  if (!product)
    return (
      <div className="flex justify-center items-center h-[50vh] text-lg text-red-600">
        Product not found
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft size={20} /> Back
      </button>

      {/* Product Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Images (Sticky Left Side) */}
        <div className="md:sticky md:top-6 self-start">
          <img
            src={product.images[selectedImage]}
            alt={product.name}
            className="w-full h-96 object-cover rounded-lg"
          />
          <div className="flex gap-2 mt-3">
            {product.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`view ${index + 1}`}
                onClick={() => setSelectedImage(index)}
                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${
                  index === selectedImage
                    ? 'border-blue-600 opacity-100'
                    : 'border-transparent opacity-70'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Info (Right Side Scrollable) */}
        <div className="flex flex-col gap-6">
          <span className="text-sm text-gray-500 uppercase tracking-wide">
            {product.category}
          </span>
          <h1 className="text-3xl font-semibold text-gray-800">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  fill={i < Math.floor(product.rating) ? '#ffc107' : 'none'}
                  color="#ffc107"
                />
              ))}
            </div>
            <span className="text-sm text-gray-600">
              ({product.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-3xl font-bold text-blue-700">
              ${product.price}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
                <span className="bg-green-600 text-white px-2 py-1 text-xs font-semibold rounded">
                  Save ${(product.originalPrice - product.price).toFixed(2)}
                </span>
              </>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          {/* Features */}
          <ul className="space-y-2">
            {product.features.map((feature, i) => (
              <li key={i} className="relative pl-6 text-gray-800">
                <span className="absolute left-0 text-green-600 font-bold">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>

          {/* Quantity */}
          <div className="flex items-center gap-3">
            <span className="font-semibold">Quantity:</span>
            <div className="flex items-center border border-gray-300 rounded">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200 disabled:opacity-50"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) =>
                  setQuantity(Math.max(1, parseInt(e.target.value) || 1))
                }
                className="w-14 text-center border-x border-gray-300"
              />
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
              >
                +
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={handleAddToCart}
              className="flex items-center gap-2 flex-1 justify-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md font-semibold"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-md font-semibold"
            >
              Buy Now
            </button>
            <button className="bg-gray-100 hover:bg-gray-200 p-3 rounded-md">
              <Heart size={18} />
            </button>
          </div>

          {/* Benefits */}
          <div className="bg-gray-100 p-4 rounded-md space-y-3">
            <div className="flex items-center gap-3">
              <Truck size={20} />
              <div>
                <p className="font-semibold">Free Shipping</p>
                <p className="text-sm text-gray-600">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield size={20} />
              <div>
                <p className="font-semibold">2-Year Warranty</p>
                <p className="text-sm text-gray-600">Full manufacturer coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RotateCw size={20} />
              <div>
                <p className="font-semibold">30-Day Returns</p>
                <p className="text-sm text-gray-600">No questions asked</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications - stays below the grid, scrolls with right side */}
      <div className="bg-gray-100 p-6 rounded-lg">
        <h2 className="text-2xl font-semibold mb-4">Specifications</h2>

        <div className="overflow-x-auto">
          <table className="w-full border border-gray-300 rounded-lg">
            <tbody>
              <tr className="border-b">
                <td className="p-3 font-semibold text-gray-600 w-1/3">Brand</td>
                <td className="p-3">{product.brand}</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-semibold text-gray-600">Weight</td>
                <td className="p-3">{product.specifications.weight}</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-semibold text-gray-600">Connectivity</td>
                <td className="p-3">{product.specifications.connectivity}</td>
              </tr>
              <tr className="border-b">
                <td className="p-3 font-semibold text-gray-600">Battery Life</td>
                <td className="p-3">{product.specifications.battery}</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold text-gray-600">Charging</td>
                <td className="p-3">{product.specifications.charging}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
