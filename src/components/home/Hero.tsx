import { Play, ArrowRight, ShieldCheck, Headphones } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <div className="relative w-full max-w-7xl mx-auto px-6 py-12 lg:py-24 flex flex-col-reverse lg:flex-row items-center gap-12">
      
      {/* Left Content */}
      <div className="flex-1 space-y-8 z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
            SUMMER SALE <span className="text-white ml-2">Up to 50% OFF</span>
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-5xl lg:text-7xl font-bold leading-tight"
        >
          Discover. Shop.<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Enjoy Life.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-muted text-lg max-w-xl"
        >
          Find everything you need from the best brands with exclusive deals and fast delivery.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4"
        >
          <button className="bg-primary hover:bg-secondary text-white px-8 py-3.5 rounded-full font-medium flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.6)]">
            Shop Now <ArrowRight size={18} />
          </button>
          <button className="px-8 py-3.5 rounded-full font-medium flex items-center gap-2 text-white hover:bg-white/5 transition-all border border-white/10">
            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
              <Play size={12} className="ml-0.5 text-white" />
            </div>
            Watch Video
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center gap-8 pt-8 border-t border-white/10"
        >
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-sm">😊</span>
              </span>
              <div>
                <h4 className="font-bold text-white leading-none">10K+</h4>
                <p className="text-xs text-muted">Happy Customers</p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <span className="text-primary text-sm">⭐</span>
              </span>
              <div>
                <h4 className="font-bold text-white leading-none">500+</h4>
                <p className="text-xs text-muted">Top Brands</p>
              </div>
            </div>
          </div>
          <div className="hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <Headphones size={14} className="text-primary" />
              </span>
              <div>
                <h4 className="font-bold text-white leading-none">24/7</h4>
                <p className="text-xs text-muted">Customer Support</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Image / Visualization */}
      <div className="flex-1 relative w-full h-[400px] lg:h-[600px] flex items-center justify-center">
        {/* Glow Effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-primary/40 rounded-full blur-[100px]"></div>
        
        {/* Main Product Display (Placeholder via styling) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative z-10 w-full max-w-md"
        >
          {/* We use a high quality product image - for now a placeholder styled as the headphone */}
          <div className="relative w-full aspect-square bg-gradient-to-b from-primary/10 to-transparent rounded-full flex flex-col items-center justify-end pb-12 overflow-hidden border border-white/5">
             {/* Base / Pedestal */}
             <div className="absolute bottom-8 w-48 h-12 bg-primary/30 rounded-[100%] blur-md"></div>
             <div className="absolute bottom-10 w-40 h-8 bg-primary rounded-[100%] shadow-[0_0_40px_rgba(139,92,246,0.8)]"></div>
             
             {/* Actual Headphone Image representation */}
             <div className="relative z-10 w-64 h-64 flex items-center justify-center">
               <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1000&auto=format&fit=crop" alt="Headphones" className="w-full h-full object-contain drop-shadow-2xl brightness-110 contrast-125 mix-blend-screen" />
             </div>
          </div>

          {/* Floating Cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute top-10 right-0 glassmorphism p-3 rounded-xl flex items-center gap-3 border border-white/10"
          >
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
              <ShieldCheck className="text-primary" size={20} />
            </div>
            <div>
              <p className="text-xs font-semibold">Premium Quality</p>
              <p className="text-[10px] text-muted">Best Products</p>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="absolute bottom-20 -left-10 glassmorphism p-4 rounded-xl border border-white/10 shadow-2xl"
          >
            <p className="text-sm font-semibold">Wireless Headphones</p>
            <div className="flex items-center gap-1 my-1">
              {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-500 text-[10px]">★</span>)}
              <span className="text-[10px] text-muted ml-1">(4.8/5)</span>
            </div>
            <p className="text-primary font-bold">$199.00 <span className="text-xs text-muted line-through">$249.00</span></p>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
};

export default Hero;
