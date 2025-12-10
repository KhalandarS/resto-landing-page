import React from "react";
import { motion } from "framer-motion";

// --- IMAGES ---
const MAIN_DISH_IMG = " https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=1000&auto=format&fit=crop"; 

const SIDE_DISHES = [
  "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=300&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=300&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?q=80&w=300&auto=format&fit=crop", 
  "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?q=80&w=300&auto=format&fit=crop", 
];

const Hero: React.FC = () => {
  return (
    // Use h-[100dvh] for mobile browsers
    <section className="relative w-full h-[100dvh] bg-[#F4C430] overflow-hidden flex items-center justify-center">
      
      {/* Background Orbit Lines - Smaller on mobile */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[280px] h-[280px] md:w-[550px] md:h-[550px] border border-dashed border-black/10 rounded-full" />
      </div>

      <div className="container max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 items-center relative z-10 h-full">

        {/* 1. LEFT SIDE: Text Content */}
        {/* Added 'order-2 lg:order-1' so text stays below image on mobile if needed, or keep standard flow */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left z-20 flex flex-col justify-center items-center lg:items-start pt-10 lg:pt-0"
        >
          <span className="inline-block py-1.5 px-3 md:py-2 md:px-4 border border-black/20 rounded-full text-black/70 text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-4 md:mb-6 bg-white/10 backdrop-blur-sm">
            Est. 2024 • Tumakuru
          </span>

          {/* RESPONSIVE FONT SIZES: text-5xl on mobile -> text-8xl on desktop */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-[#1a1a1a] leading-[0.9] uppercase mb-4 md:mb-6 drop-shadow-sm font-sans">
            Real <br /> 
            <span className="text-white drop-shadow-md font-royal">Naati</span> Style
          </h1>

          <p className="text-[#1a1a1a]/80 font-serif italic text-lg md:text-2xl max-w-xs md:max-w-lg mx-auto lg:mx-0 leading-tight md:leading-normal">
            "Experience the authentic rustic flavors of our non-veg specialties."
          </p>
        </motion.div>

        {/* 2. RIGHT SIDE: Visual System */}
        <div className="relative flex items-center justify-center h-full lg:h-auto">
          
          {/* Wrapper - Smaller on mobile */}
          <div className="relative w-[280px] h-[280px] md:w-[450px] md:h-[450px]">
            
            {/* Main Dish (Center) */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1, rotate: 360 }}
              transition={{ 
                scale: { duration: 0.8 },
                rotate: { duration: 100, repeat: Infinity, ease: "linear" } 
              }}
              className="absolute inset-0 rounded-full shadow-2xl overflow-hidden border-4 md:border-8 border-white/20 z-10 bg-[#1a1a1a]"
            >
              <img 
                src={MAIN_DISH_IMG} 
                alt="Main Dish Non Veg" 
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Orbiting Satellites - Hidden on very small screens, visible on md+ */}
            {SIDE_DISHES.map((img, index) => {
               const positions = [
                 "top-[-5%] left-[-5%]",  
                 "top-[-5%] right-[-5%]", 
                 "bottom-[-5%] left-[-5%]",
                 "bottom-[-5%] right-[-5%]" 
               ];
               
               return (
                 <motion.div
                   key={index}
                   // Smaller satellites on mobile (w-20) vs desktop (w-40)
                   className={`absolute w-20 h-20 md:w-40 md:h-40 rounded-full border-2 md:border-4 border-white shadow-xl overflow-hidden z-20 bg-white ${positions[index]}`}
                   whileHover={{ scale: 1.1, zIndex: 30 }}
                   animate={{ y: [-5, 5, -5] }}
                   transition={{ 
                     y: { duration: 3, delay: index * 0.5, repeat: Infinity, ease: "easeInOut" }
                   }}
                 >
                   <img src={img} alt="Side Dish" className="w-full h-full object-cover" />
                 </motion.div>
               )
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;