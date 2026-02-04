import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext'; // <--- IMPORT THIS
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Shop from './pages/Shop';
import CustomOrder from './pages/CustomOrder';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Account from './pages/Account';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart'; // <--- IMPORT NEW CART PAGE

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider> {/* <--- WRAP HERE */}
          <div className="min-h-screen bg-brand-bg text-brand-black font-sans pb-20">
            <Navbar />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/cart" element={<Cart />} /> {/* <--- ADD ROUTE */}
              <Route path="/custom-order" element={<CustomOrder />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/account" element={<Account />} />
              <Route path="/wishlist" element={<Wishlist />} />
            </Routes>
          </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;