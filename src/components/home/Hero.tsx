import { Play, ArrowRight, ShieldCheck, Headphones, Smile, Star, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';
import headphonesImg from '../../assets/headphones.jpg';

const Hero = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 lg:py-20 flex flex-col-reverse lg:flex-row items-center gap-12 overflow-hidden">
      
      {/* Left Content */}
      <div className="flex-1 space-y-8 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <span className="text-[10px] font-black uppercase tracking-wider bg-[#d946ef] text-white px-3.5 py-1 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.4)] border border-[#d946ef]/30">
            SUMMER SALE
          </span>
          <span className="text-xs text-[#f97316] font-extrabold uppercase tracking-wide">
            Up to 50% Off
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white"
        >
          Discover. Shop.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#d946ef] via-[#a855f7] to-[#8b5cf6]">
            Enjoy Life.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-gray-400 text-sm md:text-base max-w-xl leading-relaxed"
        >
          Find everything you need from the best brands with exclusive deals and fast delivery.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button className="bg-gradient-to-r from-[#a855f7] to-[#d946ef] hover:opacity-90 text-white px-8 py-3.5 rounded-full font-semibold flex items-center gap-2 transition-all shadow-[0_0_25px_rgba(168,85,247,0.4)]">
            Shop Now <ArrowRight size={18} />
          </button>
          <button className="px-6 py-3.5 rounded-full font-semibold flex items-center gap-2 text-white hover:bg-white/5 transition-all border border-white/10">
            <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <Play size={12} className="ml-0.5 fill-white text-white" />
            </span>
            Watch Video
          </button>
        </motion.div>

        {/* Stats Section with 4 Items */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-white/10"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#8b5cf6]/10 flex items-center justify-center border border-[#8b5cf6]/20 shrink-0">
              <Smile size={18} className="text-[#8b5cf6]" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-sm md:text-base">10K+</h4>
              <p className="text-[10px] text-gray-500 font-medium">Happy Customers</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#a855f7]/10 flex items-center justify-center border border-[#a855f7]/20 shrink-0">
              <Star size={18} className="text-[#a855f7] fill-[#a855f7]/20" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-sm md:text-base">500+</h4>
              <p className="text-[10px] text-gray-500 font-medium">Top Brands</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#d946ef]/10 flex items-center justify-center border border-[#d946ef]/20 shrink-0">
              <Headphones size={18} className="text-[#d946ef]" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-sm md:text-base">24/7</h4>
              <p className="text-[10px] text-gray-500 font-medium">Customer Support</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20 shrink-0">
              <Calendar size={18} className="text-primary" />
            </div>
            <div>
              <h4 className="font-extrabold text-white text-sm md:text-base">14 Days</h4>
              <p className="text-[10px] text-gray-500 font-medium">Easy Returns</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Image / Nebula Visualization */}
      <div className="flex-1 relative w-full h-[400px] lg:h-[550px] flex items-center justify-center shrink-0">
        
        {/* Glow Effects (Smoky Nebula BG) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-primary/30 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/3 -translate-y-1/3 w-64 h-64 bg-[#d946ef]/20 rounded-full blur-[120px]"></div>
        
        {/* Main Product Display with Neon Pedestal */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 w-full max-w-sm flex flex-col items-center"
        >
          {/* Neon Ring / Pedestal */}
          <div className="absolute bottom-6 w-56 h-10 bg-[#8b5cf6]/20 rounded-[100%] border border-[#8b5cf6]/40 blur-[2px] shadow-[0_0_30px_rgba(139,92,246,0.6)]"></div>
          <div className="absolute bottom-5 w-44 h-6 bg-gradient-to-r from-[#8b5cf6] to-[#d946ef] rounded-[100%] opacity-90 shadow-[0_0_20px_rgba(217,70,239,0.8)]"></div>
          
          {/* Headphone Image */}
          <div className="relative z-10 w-72 h-72 flex items-center justify-center">
            <img 
              src={headphonesImg} 
              alt="Wireless Headphones" 
              className="w-full h-full object-contain mix-blend-multiply drop-shadow-[0_20px_50px_rgba(139,92,246,0.4)] transform hover:scale-105 transition-transform duration-500" 
            />
          </div>

          {/* Floating Widget 1: Premium Quality (Top Right) */}
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-6 right-0 bg-[#090d1a]/80 backdrop-blur-md px-3.5 py-2.5 rounded-2xl flex items-center gap-2 border border-white/10 shadow-2xl"
          >
            <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-[#8b5cf6] to-[#d946ef] flex items-center justify-center text-white shadow-lg">
              <ShieldCheck size={14} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-white leading-none">Premium Quality</p>
              <p className="text-[8px] text-gray-400 mt-1 font-semibold">Best Products</p>
            </div>
          </motion.div>

          {/* Floating Widget 2: Headphones Detail (Bottom center/right overlay) */}
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut" }}
            className="absolute bottom-12 right-0 bg-[#090d1a]/95 backdrop-blur-md p-3.5 rounded-2xl border border-white/10 shadow-2xl min-w-[160px]"
          >
            <p className="text-[10px] font-extrabold text-white">Wireless Headphones</p>
            <div className="flex items-center gap-1.5 my-1.5">
              <div className="flex text-amber-500">
                {[1,2,3,4,5].map(i => <span key={i} className="text-[9px]">★</span>)}
              </div>
              <span className="text-[8px] text-gray-400 font-semibold">(4.8/5)</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-xs font-black text-[#d946ef]">$199.00</span>
              <span className="text-[9px] text-gray-500 line-through font-bold">$249.00</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
};

export default Hero;