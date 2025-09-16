import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from './Home/Home.jsx';
import './App.css';
import Header from './Home/Header';
import Footer from './Home/Footer.jsx';
import Contextprovider from './Home/Contextprovider.jsx';

import ProductDetails from './component/[user]/Productdetails.jsx';
import ProductPage from './component/[user]/Productlist.jsx';
import CartPage from './component/[user]/Cart.jsx';
import OrderPage from './component/[user]/Check_out.jsx';
import OrderHistory from './component/[user]/[dashboard]/Order.jsx';
import ProfilePage from './component/[user]/[dashboard]/Profile.jsx';
import RatingReviewDashboard from './component/[user]/[dashboard]/Rating.jsx';
import WishlistPage from './component/[user]/[dashboard]/whislist.jsx';

function App() {
  return (
    <Router>
      <Header />

      {/* Navigation Links */}
      <nav style={{ padding: "10px", background: "#eee" }}>
        <Link to="/">Home</Link> |{" "}
        <Link to="/products">Products</Link> |{" "}
        <Link to="/cart">Cart</Link> |{" "}
        <Link to="/orders">Orders</Link> |{" "}
        <Link to="/profile">Profile</Link> |{" "}
        <Link to="/wishlist">Wishlist</Link> |{" "}
        <Link to="/rating">Rating</Link>   |{" "}
        <Link to="/product">ProductDetails</Link>  |{" "}
          <Link to="/checkout">CheckOut</Link>
      </nav>

      {/* Page Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/product" element={<ProductDetails />} /> 
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<OrderPage />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/rating" element={<RatingReviewDashboard />} />
        <Route path="/wishlist" element={<WishlistPage />} />
         <Route path="/like" element={<WishlistPage />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
