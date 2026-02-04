import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag, X, CheckCircle } from 'lucide-react';

export default function Cart() {
  const { cart, removeFromCart, cartTotal, clearCart } = useCart();
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // YOUR UPI DETAILS
  const UPI_ID = "mshathir2312@oksbi";
  const MERCHANT_NAME = "MRYM Studio";

  // Helper to fix images
  const getImageUrl = (url, size = 200) => {
    if (!url) return "https://via.placeholder.com/100?text=No+Img";
    if (url.includes('drive.google.com')) {
      const idMatch = url.match(/\/d\/(.+?)(\/|$)/);
      if (idMatch && idMatch[1]) return `https://lh3.googleusercontent.com/d/${idMatch[1]}=s${size}`;
    }
    return url;
  };

  const handleCheckout = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    if (cart.length === 0) return;
    setShowPaymentModal(true);
  };

  const confirmPaymentAndWhatsApp = () => {
    // 1. Construct the Order Message
    const customerName = currentUser.firstName ? `${currentUser.firstName} ${currentUser.lastName}` : "Customer";
    const address = currentUser.address || "Address Not Provided";
    
    let message = `*NEW ORDER FROM ${customerName.toUpperCase()}*\n\n`;
    message += `-----------------------------\n`;
    cart.forEach((item, index) => {
      message += `${index + 1}. ${item.name} (ID: ${item.id || 'N/A'}) - ₹${item.price}\n`;
    });
    message += `-----------------------------\n`;
    message += `*TOTAL PAID: ₹${cartTotal}*\n`;
    message += `-----------------------------\n`;
    message += `*SHIPPING DETAILS:*\n`;
    message += `Name: ${customerName}\n`;
    message += `Phone: ${currentUser.phone || "N/A"}\n`;
    message += `Address: ${address}\n\n`;
    message += `[Attached Payment Screenshot]`;

    // 2. Encode for URL
    const encodedMessage = encodeURIComponent(message);
    
    // 3. WhatsApp Link (Replace X with your number)
    const WA_NUMBER = "918148010579"; 
    const waLink = `https://wa.me/${WA_NUMBER}?text=${encodedMessage}`;

    // 4. Clear Cart and Redirect
    clearCart();
    window.location.href = waLink;
  };

  // Generate QR Link (Safe Image Method)
  const upiLink = `upi://pay?pa=${UPI_ID}&pn=${MERCHANT_NAME}&am=${cartTotal}&cu=INR`;
  const qrImage = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiLink)}`;

  return (
    <div className="min-h-screen bg-brand-bg p-6 pb-20 relative font-sans">
       {/* Background */}
       <div className="absolute inset-0 z-0 opacity-20 pointer-events-none fixed h-full w-full" style={{ backgroundImage: 'radial-gradient(#00B4D8 2px, transparent 2px)', backgroundSize: '24px 24px' }}></div>

       <div className="max-w-4xl mx-auto pt-8 relative z-10">
         
         <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
               Your <span className="text-brand-pink">Cart</span>
            </h1>
         </div>

         {cart.length === 0 ? (
            <div className="text-center bg-white border-4 border-brand-black shadow-funky p-12">
                <ShoppingBag size={64} className="mx-auto text-gray-300 mb-6" />
                <h2 className="text-3xl font-black uppercase mb-4">Cart is Empty</h2>
                <Link to="/shop" className="inline-block bg-brand-yellow text-brand-black border-2 border-brand-black px-8 py-4 font-black text-xl uppercase shadow-funky hover:shadow-none transition-all">
                    Go Shopping
                </Link>
            </div>
         ) : (
             <div className="flex flex-col md:flex-row gap-8">
                 
                 {/* CART ITEMS LIST */}
                 <div className="w-full md:w-2/3 flex flex-col gap-4">
                    {cart.map((item, index) => (
                        <div key={index} className="bg-white border-4 border-brand-black p-4 flex items-center gap-4 shadow-sm relative">
                            {/* Mini Image */}
                            <div className="w-20 h-20 bg-gray-100 border-2 border-brand-black flex-shrink-0">
                                <img src={getImageUrl(item.image)} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            {/* Details */}
                            <div className="flex-grow">
                                <h3 className="font-black uppercase text-xl leading-none mb-1">{item.name}</h3>
                                <p className="text-gray-500 font-bold text-sm">{item.id ? `ID: ${item.id}` : 'No ID'}</p>
                            </div>
                            {/* Price */}
                            <div className="font-black text-2xl text-brand-cyan">₹{item.price}</div>
                            {/* Remove */}
                            <button onClick={() => removeFromCart(index)} className="text-red-500 hover:bg-red-50 p-2 rounded-full transition-colors">
                                <Trash2 size={20} />
                            </button>
                        </div>
                    ))}
                 </div>

                 {/* CHECKOUT SUMMARY */}
                 <div className="w-full md:w-1/3">
                    <div className="bg-white border-4 border-brand-black shadow-funky p-6 sticky top-24">
                        <h3 className="text-2xl font-black uppercase mb-6 border-b-2 border-gray-100 pb-2">Summary</h3>
                        <div className="flex justify-between items-center mb-4">
                            <span className="font-bold text-gray-600">Subtotal</span>
                            <span className="font-black text-xl">₹{cartTotal}</span>
                        </div>
                        <div className="flex justify-between items-center mb-6">
                            <span className="font-bold text-gray-600">Shipping</span>
                            <span className="font-black text-green-600 uppercase">Free</span>
                        </div>
                        <div className="flex justify-between items-center mb-8 pt-4 border-t-4 border-brand-black">
                            <span className="font-black text-2xl uppercase">Total</span>
                            <span className="font-black text-4xl text-brand-pink">₹{cartTotal}</span>
                        </div>
                        <button 
                            onClick={handleCheckout}
                            className="w-full bg-brand-yellow text-brand-black border-2 border-brand-black px-6 py-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2"
                        >
                            Checkout <ArrowRight />
                        </button>
                    </div>
                 </div>
             </div>
         )}
       </div>

       {/* --- PAYMENT MODAL --- */}
       {showPaymentModal && (
         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-black/90 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md border-4 border-brand-black shadow-2xl p-8 relative animate-in fade-in zoom-in duration-300">
                <button onClick={() => setShowPaymentModal(false)} className="absolute top-4 right-4 bg-gray-100 p-2 rounded-full hover:bg-red-100 hover:text-red-500 transition-colors">
                    <X size={24} />
                </button>

                <div className="text-center">
                    <h2 className="text-3xl font-black uppercase mb-2">Scan to Pay</h2>
                    <p className="font-bold text-gray-500 mb-6">Use GPay, Paytm, or PhonePe</p>

                    {/* QR CODE IMAGE (No Library Needed) */}
                    <div className="bg-white border-4 border-brand-black p-4 inline-block mb-6 shadow-funky">
                        <img 
                            src={qrImage} 
                            alt="Scan to Pay" 
                            className="w-full max-w-[200px] h-auto mx-auto"
                        />
                    </div>

                    <div className="bg-gray-100 p-4 rounded-lg mb-6 text-left">
                        <p className="font-bold text-sm text-gray-500 uppercase mb-1">Paying to:</p>
                        <p className="font-black text-lg font-mono select-all bg-white p-2 border border-gray-300 rounded overflow-hidden text-ellipsis">{UPI_ID}</p>
                        <p className="font-bold text-sm text-gray-500 uppercase mt-4 mb-1">Amount:</p>
                        <p className="font-black text-3xl text-brand-pink">₹{cartTotal}</p>
                    </div>

                    <button 
                        onClick={confirmPaymentAndWhatsApp}
                        className="w-full bg-green-500 text-white border-2 border-brand-black px-6 py-4 font-black text-xl uppercase shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex justify-center items-center gap-2"
                    >
                        <CheckCircle /> I Have Paid
                    </button>
                    <p className="text-xs font-bold text-gray-400 mt-4">
                        *You will be redirected to WhatsApp to send proof.
                    </p>
                </div>
            </div>
         </div>
       )}

    </div>
  );
}