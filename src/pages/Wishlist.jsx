import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Heart, Trash2, ArrowRight } from 'lucide-react';

export default function Wishlist() {
  const { currentUser, toggleWishlist } = useAuth();
  
  // Helper to fix image links
  const getImageUrl = (url, size = 600) => {
    if (!url) return "https://via.placeholder.com/400x400?text=No+Image";
    if (url.includes('drive.google.com')) {
      const idMatch = url.match(/\/d\/(.+?)(\/|$)/);
      if (idMatch && idMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${idMatch[1]}=s${size}`;
      }
    }
    return url;
  };

  const wishlist = currentUser?.wishlist || [];

  return (
    <div className="min-h-screen bg-brand-bg relative font-sans">
       
       {/* 1. BACKGROUND DOTS (Added) */}
       <div className="absolute inset-0 z-0 opacity-20 pointer-events-none fixed h-full w-full" 
            style={{ 
              backgroundImage: 'radial-gradient(#00B4D8 2px, transparent 2px)', 
              backgroundSize: '24px 24px' 
            }}>
       </div>

       <div className="max-w-7xl mx-auto px-6 pb-20 pt-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
            Your <span className="text-brand-pink">Loot</span>
            </h1>
            <p className="text-xl font-bold text-gray-600 uppercase tracking-widest bg-white inline-block px-4 py-1 border-2 border-brand-black shadow-sm transform -rotate-1">
                Saved for later
            </p>
        </div>

        {/* Empty State */}
        {wishlist.length === 0 ? (
            <div className="text-center py-20 bg-white border-4 border-brand-black shadow-funky max-w-2xl mx-auto">
                <Heart size={64} className="mx-auto text-gray-300 mb-6" />
                <h3 className="text-3xl font-black uppercase mb-4">It's Empty in here!</h3>
                <p className="font-bold text-gray-500 mb-8">Go find some cool stuff to print.</p>
                <Link to="/shop" className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black border-2 border-brand-black px-8 py-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all">
                    Go to Shop <ArrowRight size={24} />
                </Link>
            </div>
        ) : (
            /* Wishlist Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {wishlist.map((product, index) => (
                    <div key={index} className="bg-white border-4 border-brand-black shadow-funky flex flex-col relative group transition-all hover:-translate-y-1">
                        
                        {/* Remove Button */}
                        <button 
                            onClick={() => toggleWishlist(product)}
                            className="absolute top-4 right-4 z-20 bg-white border-2 border-brand-black p-2 rounded-full hover:bg-red-500 hover:text-white transition-colors shadow-sm"
                            title="Remove"
                        >
                            <Trash2 size={20} strokeWidth={2.5} />
                        </button>

                        {/* Image */}
                        <div className="h-64 overflow-hidden border-b-4 border-brand-black bg-gray-100 relative">
                            <img 
                                src={getImageUrl(product.image)} 
                                alt={product.name} 
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                            />
                            {product.category && (
                                <span className="absolute top-4 left-4 bg-brand-yellow border-2 border-brand-black px-3 py-1 font-black text-sm uppercase rotate-[-2deg] shadow-sm z-10">
                                    {product.category}
                                </span>
                            )}
                        </div>

                        {/* Details */}
                        <div className="p-6 flex flex-col flex-grow">
                            <h3 className="text-2xl font-black uppercase mb-2 leading-tight">{product.name}</h3>
                            <div className="flex justify-between items-center mt-auto pt-4 border-t-2 border-gray-100">
                                <span className="text-3xl font-black text-brand-cyan">₹{product.price}</span>
                                <button className="bg-brand-black text-white p-3 rounded-full hover:bg-brand-pink border-2 border-transparent hover:border-brand-black transition-all">
                                    <ShoppingCart size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        )}

       </div>
    </div>
  );
}