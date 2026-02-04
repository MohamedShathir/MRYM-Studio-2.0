import { useMemo } from 'react'; // Added useMemo
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Printer, Package, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { currentUser } = useAuth();

  // 1. THE RANDOMIZER LOGIC
  // This picks a new word only when the page loads (mounts)
  const randomGreeting = useMemo(() => {
    const words = ["YO", "HEY", "SUP", "AYO", "HOLA", "OI", "CIAO"];
    return words[Math.floor(Math.random() * words.length)];
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg relative overflow-hidden text-brand-black font-sans">
      
      {/* 1. DOTTED BACKGROUND (Cyan Dots) */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(#00B4D8 2px, transparent 2px)', 
             backgroundSize: '24px 24px' 
           }}>
      </div>

      {/* HERO SECTION */}
      <section className="relative z-10 w-full max-w-7xl mx-auto px-6 py-12 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left: Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="text-left"
        >
          {/* Badge (Yellow) */}
          <div className="inline-block bg-brand-yellow border-2 border-brand-black px-4 py-1 font-black mb-6 shadow-funky rotate-[-2deg]">
            🚀 MRYM STUDIO
          </div>
          
          {/* DYNAMIC HEADLINE */}
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter">
            {currentUser ? (
              /* FUNKY RANDOM GREETING (Logged In) */
              <>
                {randomGreeting}, <br/>
                <span className="inline-block bg-brand-pink text-white border-2 border-brand-black px-4 py-1 mt-2 shadow-funky transform -rotate-2 uppercase">
                  {currentUser.firstName ? currentUser.firstName : "MAKER"}!
                </span>
              </>
            ) : (
              /* DEFAULT MODE (Logged Out) */
              <>
                MAKE IT <br/>
                <span className="inline-block bg-brand-cyan text-brand-black border-2 border-brand-black px-4 py-1 mt-2 shadow-funky transform -rotate-2">
                  REAL.
                </span>
              </>
            )}
          </h1>
          
          <p className="text-xl md:text-2xl font-bold max-w-lg mb-10 leading-relaxed text-gray-700">
            Upload your ideas or shop our exclusive collection. 
            High-quality 3D printing shipped straight to your door.
          </p>

          {/* Buttons */}
          <div className="flex flex-col md:flex-row gap-6">
            <Link to="/custom-order" className="group bg-brand-pink text-white border-4 border-brand-black px-8 py-4 font-black text-xl shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center gap-3">
              <Upload className="group-hover:rotate-12 transition-transform" />
              START CUSTOM PRINT
            </Link>
            <Link to="/shop" className="bg-white text-brand-black border-4 border-brand-black px-8 py-4 font-black text-xl shadow-funky hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all flex items-center justify-center">
              BROWSE SHOP
            </Link>
          </div>
        </motion.div>

        {/* Right: Floating Animation */}
        <div className="relative h-[400px] md:h-[600px] hidden md:flex items-center justify-center">
          {/* Background Blobs */}
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute w-96 h-96 bg-brand-cyan rounded-full mix-blend-multiply filter blur-3xl opacity-30 top-0 left-0"
          />
          <motion.div 
            animate={{ scale: [1.1, 1, 1.1], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 8, repeat: Infinity, delay: 1 }}
            className="absolute w-96 h-96 bg-brand-yellow rounded-full mix-blend-multiply filter blur-3xl opacity-30 bottom-0 right-0"
          />
          
          {/* Floating Card */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 bg-white border-4 border-brand-black p-8 shadow-funky rotate-3 max-w-xs"
          >
            <Sparkles className="text-brand-pink w-12 h-12 mb-4" />
            <h3 className="text-3xl font-black mb-2">PREMIUM QUALITY</h3>
            <p className="font-bold opacity-70 text-lg">We use high-grade PLA & Resin for perfect details.</p>
          </motion.div>
        </div>

      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="w-full bg-brand-yellow border-y-4 border-brand-black py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-black text-center mb-16 uppercase tracking-tight">
            From File <span className="text-white text-stroke-2 drop-shadow-[4px_4px_0px_#18181b]" style={{ WebkitTextStroke: '2px #18181b' }}>to Physical</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Upload, title: "1. UPLOAD", desc: "Drag & drop your .STL file.", color: "bg-white" },
              { icon: Printer, title: "2. WE PRINT", desc: "Industrial grade printers get to work.", color: "bg-brand-cyan" },
              { icon: Package, title: "3. WE SHIP", desc: "Safe packaging straight to your door.", color: "bg-white" }
            ].map((step, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05, rotate: index % 2 === 0 ? 1 : -1 }}
                className={`${step.color} border-4 border-brand-black p-8 shadow-funky flex flex-col items-center text-center transition-all`}
              >
                <step.icon size={56} className="mb-6 stroke-[2.5px]" />
                <h3 className="text-2xl font-black mb-3">{step.title}</h3>
                <p className="text-lg font-bold opacity-80">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}