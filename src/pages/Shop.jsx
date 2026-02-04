import { useEffect, useState } from 'react';
import Papa from 'papaparse';
import { ShoppingCart, Loader2, AlertCircle, X, Ruler, Weight, Layers, Info, Heart, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext'; // NEW IMPORT
import { useNavigate } from 'react-router-dom';

const GOOGLE_SHEET_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vQJ-9EDSoYCMSLuPd6qZD7csyZ9A87cCEIiro8OAxNcxfS7ux5YxnQL_Yk4mTIS9AXgdLOn5nowtiQ2/pub?output=csv"; 

const getColorHex = (colorName) => {
  const name = colorName?.toLowerCase().trim();
  const colors = {
    'white': '#f3f4f6', 'black': '#000000', 'red': '#ef4444', 'blue': '#3b82f6',
    'green': '#22c55e', 'yellow': '#eab308', 'orange': '#f97316', 'purple': '#a855f7',
    'pink': '#ec4899', 'grey': '#6b7280', 'gray': '#6b7280', 'gold': '#ffd700',
    'silver': '#c0c0c0', 'bronze': '#cd7f32', 'cyan': '#06b6d4', 'lime': '#84cc16'
  };
  return colors[name] || '#000000';
};

export default function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [addedEffect, setAddedEffect] = useState(false); // Visual feedback
  
  const { currentUser, toggleWishlist } = useAuth();
  const { addToCart } = useCart(); // NEW
  const navigate = useNavigate();

  useEffect(() => {
    Papa.parse(GOOGLE_SHEET_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        const validData = results.data.filter(item => item.name && item.price);
        setProducts(validData);
        setLoading(false);
      },
      error: (err) => {
        setError("Failed to load products.");
        setLoading(false);
      }
    });
  }, []);

  const getImageUrl = (url, size = 1000) => {
    if (!url) return "https://via.placeholder.com/400x400?text=No+Image";
    if (url.includes('drive.google.com')) {
      const idMatch = url.match(/\/d\/(.+?)(\/|$)/);
      if (idMatch && idMatch[1]) {
        return `https://lh3.googleusercontent.com/d/${idMatch[1]}=s${size}`;
      }
    }
    return url;
  };

  const handleWishlist = (e, product) => {
    e.stopPropagation();
    if (!currentUser) { navigate('/login'); return; }
    toggleWishlist(product);
  };

  // NEW: Handle Add To Cart
  const handleAddToCart = (e, product) => {
    e.stopPropagation();
    addToCart(product);
    
    // Show a quick visual success state
    setAddedEffect(true);
    setTimeout(() => setAddedEffect(false), 1000);
  };

  const isLoved = (product) => {
    return currentUser?.wishlist?.some(item => item.name === product.name);
  };

  const openPopup = (product) => {
    setSelectedProduct(product);
    setActiveImage(getImageUrl(product.image, 2000));
    setAddedEffect(false);
  };

  const closePopup = () => {
    setSelectedProduct(null);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-brand-bg"><Loader2 className="animate-spin w-12 h-12 text-brand-black"/></div>;
  if (error) return <div className="min-h-screen flex items-center justify-center flex-col text-brand-black bg-brand-bg p-4 text-center"><AlertCircle size={48} className="mb-4 text-red-600"/><h2 className="text-3xl font-black mb-2">OOPS!</h2><p className="font-bold text-xl">{error}</p></div>;

  return (
    <div className="min-h-screen bg-brand-bg relative font-sans">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none fixed h-full w-full" style={{ backgroundImage: 'radial-gradient(#00B4D8 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>

      <div className="max-w-7xl mx-auto px-6 pb-20 pt-8 relative z-10">
        
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter mb-4 leading-none">
            The <span className="relative inline-block px-2 text-brand-pink">Stash<span className="absolute bottom-2 left-0 w-full h-4 bg-brand-black -z-10 transform -skew-x-12 opacity-10"></span></span>
          </h1>
          <p className="text-xl font-bold text-gray-600 uppercase tracking-widest bg-white inline-block px-4 py-1 border-2 border-brand-black shadow-sm transform -rotate-1">Fresh prints & parts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div key={index} onClick={() => openPopup(product)} className="bg-white border-4 border-brand-black shadow-funky group hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex flex-col cursor-pointer relative">
              
              <button onClick={(e) => handleWishlist(e, product)} className="absolute top-4 right-4 z-20 bg-white border-2 border-brand-black p-2 rounded-full hover:scale-110 transition-transform shadow-sm">
                <Heart size={20} className={isLoved(product) ? "fill-brand-pink text-brand-pink" : "text-gray-400"} strokeWidth={3} />
              </button>

              <div className="h-80 overflow-hidden border-b-4 border-brand-black bg-gray-100 relative">
                <img src={getImageUrl(product.image, 600)} alt={product.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => {e.target.onerror = null; e.target.src = "https://via.placeholder.com/400x400?text=Check+Link"}}/>
                {product.category && <span className="absolute top-4 left-4 bg-brand-yellow border-2 border-brand-black px-3 py-1 font-black text-sm uppercase rotate-[-2deg] shadow-sm z-10">{product.category}</span>}
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="flex-grow">
                    <h3 className="text-2xl font-black uppercase mb-1 leading-tight">{product.name}</h3>
                    <p className="text-gray-500 font-bold text-sm truncate">{product.description || "Click for details..."}</p>
                </div>
                <div className="flex justify-between items-end mt-6 border-t-2 border-gray-100 pt-4">
                  <span className="text-3xl font-black text-brand-cyan">₹{product.price}</span>
                  <button onClick={(e) => handleAddToCart(e, product)} className="bg-brand-black text-white p-3 rounded-full hover:bg-brand-pink border-2 border-transparent hover:border-brand-black transition-all transform active:scale-95"><ShoppingCart size={24} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POPUP */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/80 backdrop-blur-sm" onClick={closePopup}>
          <div className="bg-white w-full max-w-5xl max-h-[95vh] overflow-y-auto border-4 border-brand-black shadow-2xl relative flex flex-col md:flex-row" onClick={(e) => e.stopPropagation()}>
            <button onClick={closePopup} className="absolute top-4 right-4 z-20 bg-brand-yellow border-2 border-brand-black p-2 rounded-full hover:bg-red-500 hover:text-white transition-colors"><X size={24} strokeWidth={3} /></button>
            <div className="w-full md:w-1/2 bg-gray-50 border-b-4 md:border-b-0 md:border-r-4 border-brand-black p-6 flex flex-col gap-4">
                <div className="aspect-square w-full border-4 border-brand-black bg-white shadow-sm overflow-hidden flex items-center justify-center p-2"><img src={activeImage} className="w-full h-full object-contain" alt="Main" /></div>
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">{[selectedProduct.image, selectedProduct.image2, selectedProduct.image3, selectedProduct.image4].filter(Boolean).map((img, i) => (<div key={i} onClick={() => setActiveImage(getImageUrl(img, 2000))} className={`w-20 h-20 flex-shrink-0 border-2 border-brand-black cursor-pointer bg-white hover:opacity-80 transition-all`}><img src={getImageUrl(img, 200)} className="w-full h-full object-cover" alt={`View ${i}`} /></div>))}</div>
            </div>
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
                <div className='flex justify-between items-start'>
                    <h2 className="text-4xl font-black uppercase mb-2 leading-none">{selectedProduct.name}</h2>
                    <button onClick={(e) => handleWishlist(e, selectedProduct)} className="bg-gray-100 border-2 border-brand-black p-2 rounded-full hover:bg-white"><Heart size={24} className={isLoved(selectedProduct) ? "fill-brand-pink text-brand-pink" : "text-gray-400"} strokeWidth={3} /></button>
                </div>
                <div className="flex items-center gap-3 mb-6"><span className="text-4xl font-black text-brand-cyan">₹{selectedProduct.price}</span></div>
                <div className="space-y-6 flex-grow">
                    <div className="grid grid-cols-2 gap-4">
                        {selectedProduct.material && <div className="border-2 border-brand-black p-3 bg-gray-50"><h4 className="text-xs font-black uppercase text-gray-500 mb-1 flex items-center gap-1"><Layers size={14}/> Material</h4><span className="font-bold">{selectedProduct.material}</span></div>}
                        {selectedProduct.dimensions && <div className="border-2 border-brand-black p-3 bg-gray-50"><h4 className="text-xs font-black uppercase text-gray-500 mb-1 flex items-center gap-1"><Ruler size={14}/> Dimensions</h4><span className="font-bold">{selectedProduct.dimensions}</span></div>}
                        {selectedProduct.weight && <div className="border-2 border-brand-black p-3 bg-gray-50"><h4 className="text-xs font-black uppercase text-gray-500 mb-1 flex items-center gap-1"><Weight size={14}/> Weight</h4><span className="font-bold">{selectedProduct.weight}</span></div>}
                    </div>
                    <div><h4 className="font-black uppercase flex items-center gap-2 mb-2 text-sm text-gray-500"><Info size={16}/> Description</h4><p className="text-brand-black font-medium leading-relaxed">{selectedProduct.description || "No detailed description available."}</p></div>
                    {selectedProduct.colors && <div><h4 className="font-black uppercase mb-3 text-sm text-gray-500">Available Colors</h4><div className="flex flex-wrap gap-2">{selectedProduct.colors.split(',').map((color, i) => (<span key={i} className="px-3 py-2 border-2 border-brand-black bg-white font-bold text-sm shadow-sm flex items-center gap-2"><span className="w-3 h-3 rounded-full border border-gray-300" style={{ backgroundColor: getColorHex(color) }}></span>{color.trim()}</span>))}</div></div>}
                </div>
                
                {/* ADD TO CART BUTTON WITH FEEDBACK */}
                <button 
                  onClick={(e) => handleAddToCart(e, selectedProduct)}
                  disabled={addedEffect}
                  className={`w-full mt-8 text-white border-4 border-brand-black p-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2 ${addedEffect ? 'bg-green-500' : 'bg-brand-pink'}`}
                >
                    {addedEffect ? <Check size={28} /> : <ShoppingCart />} 
                    {addedEffect ? "ADDED!" : "ADD TO CART"}
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}