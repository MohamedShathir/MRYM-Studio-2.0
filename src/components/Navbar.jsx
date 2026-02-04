import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, LogOut, User, Menu, Package, Zap, Settings, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext'; // Import Cart Context
import { useState } from 'react';

export default function Navbar() {
  const { currentUser, logout } = useAuth();
  const { cart } = useCart(); // Get cart data for the badge number
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  async function handleLogout() {
    try {
      await logout();
      navigate('/login');
    } catch {
      console.error("Failed to log out");
    }
  }

  const displayName = currentUser?.firstName || "Maker";

  return (
    <nav className="bg-white border-b-4 border-brand-black py-4 px-4 md:px-12 sticky top-0 z-50">
      
      <div className="w-full flex justify-between items-center">
        
        {/* LOGO */}
        <Link to="/" className="flex items-center gap-1 group hover:scale-105 transition-transform">
          <div className="bg-brand-black text-white px-2 py-1 transform -rotate-2 group-hover:rotate-0 transition-transform">
            <span className="text-2xl font-black tracking-tighter">MRYM</span>
          </div>
          <span className="text-2xl font-black tracking-tighter text-brand-pink">STUDIO</span>
        </Link>

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-4">
          
          <Link to="/shop" className="bg-white text-brand-black border-2 border-brand-black px-6 py-2 font-black uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center gap-2">
            <Package size={18} strokeWidth={3} /> Shop
          </Link>

          <Link to="/custom-order" className="bg-brand-yellow text-brand-black border-2 border-brand-black px-6 py-2 font-black uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all transform -rotate-1 hover:rotate-0 flex items-center gap-2">
            <Zap size={18} strokeWidth={3} fill="black" /> Custom Order
          </Link>

          {/* DIVIDER */}
          <div className="h-8 w-0.5 bg-gray-200 mx-2"></div>

          {/* CART BUTTON (With Counter) */}
          <Link to="/cart" className="relative group mr-2">
            <div className="bg-white border-2 border-brand-black p-2 rounded-full hover:bg-brand-cyan transition-colors shadow-sm">
                <ShoppingCart size={22} strokeWidth={2.5} />
            </div>
            {/* Dynamic Badge Count */}
            <span className="absolute -top-1 -right-1 bg-brand-pink text-white text-[10px] font-black border-2 border-brand-black w-5 h-5 flex items-center justify-center rounded-full">
                {cart.length}
            </span>
          </Link>
          
          {/* USER PROFILE DROPDOWN */}
          {currentUser ? (
            <div className="relative group">
               {/* THE ICON */}
               <button className="bg-brand-black text-white p-2 rounded-full border-2 border-transparent hover:border-brand-pink hover:bg-brand-pink transition-all shadow-sm">
                 <User size={22} strokeWidth={2.5} />
               </button>

               {/* THE HOVER MENU */}
               <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 w-56">
                  <div className="bg-white border-4 border-brand-black shadow-funky flex flex-col p-2">
                      
                      {/* Greeting */}
                      <div className="px-4 py-3 border-b-2 border-gray-100 mb-2">
                        <span className="block text-xs font-bold text-gray-500 uppercase">Signed in as</span>
                        <span className="block text-lg font-black uppercase truncate text-brand-pink">
                          {displayName}
                        </span>
                      </div>

                      {/* Links */}
                      <Link to="/wishlist" className="flex items-center gap-2 px-4 py-3 font-bold hover:bg-brand-cyan hover:text-black transition-colors uppercase">
                        <Heart size={18} /> Wishlist
                      </Link>

                      <Link to="/account" className="flex items-center gap-2 px-4 py-3 font-bold hover:bg-brand-yellow hover:text-black transition-colors uppercase">
                        <Settings size={18} /> Account
                      </Link>
                      
                      <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-3 font-bold hover:bg-red-600 hover:text-white transition-colors uppercase text-left w-full">
                        <LogOut size={18} /> Log Out
                      </button>
                  </div>
               </div>
            </div>
          ) : (
            <Link to="/login" className="font-black uppercase text-sm hover:text-brand-pink transition-colors underline decoration-2 underline-offset-4">
              Login
            </Link>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu size={32} strokeWidth={2.5} />
        </button>

      </div>

      {/* MOBILE MENU */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b-4 border-brand-black p-4 flex flex-col gap-4 shadow-xl">
            <Link to="/shop" className="bg-white border-2 border-brand-black p-3 font-black text-xl uppercase text-center shadow-sm" onClick={() => setMobileMenuOpen(false)}>Shop</Link>
            <Link to="/custom-order" className="bg-brand-yellow border-2 border-brand-black p-3 font-black text-xl uppercase text-center shadow-sm" onClick={() => setMobileMenuOpen(false)}>Custom Order</Link>
            <Link to="/cart" className="bg-white border-2 border-brand-black p-3 font-black text-xl uppercase text-center shadow-sm flex items-center justify-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                <ShoppingCart size={20} /> Cart ({cart.length})
            </Link>
            
            {currentUser ? (
               <>
                 <Link to="/wishlist" className="bg-gray-100 border-2 border-brand-black p-3 font-black text-xl uppercase text-center shadow-sm flex items-center justify-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                   <Heart size={20} /> Wishlist
                 </Link>
                 <Link to="/account" className="bg-gray-100 border-2 border-brand-black p-3 font-black text-xl uppercase text-center shadow-sm flex items-center justify-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                   <Settings size={20} /> Settings
                 </Link>
                 <button onClick={handleLogout} className="font-bold text-center text-red-500 uppercase py-2">Log Out</button>
               </>
            ) : (
                <Link to="/login" className="font-black text-xl uppercase text-center" onClick={() => setMobileMenuOpen(false)}>Login</Link>
            )}
        </div>
      )}
    </nav>
  );
}