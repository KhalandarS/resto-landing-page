import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="relative py-20 lg:py-32 bg-[#111111] text-white overflow-hidden min-h-screen flex flex-col justify-center">
      
      {/* --- AESTHETIC BACKGROUND --- */}
      {/* Royal Glow (Top Left) */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#F4C430] rounded-full mix-blend-screen filter blur-[200px] opacity-[0.04] pointer-events-none"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#F4C430 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>


      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* --- LEFT: TEXT CONTENT --- */}
          {/* CHANGED: Order-1 on mobile so text shows first */}
          <motion.div 
            className="order-1 lg:order-1 space-y-8 lg:space-y-10"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }} /* CHANGED: Easier trigger for mobile */
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div>
              <motion.div 
                className="flex items-center gap-4 mb-4"
                initial={{ width: 0 }}
                whileInView={{ width: "auto" }}
                viewport={{ once: true }}
              >
                <div className="h-[1px] w-12 bg-[#F4C430]"></div>
                <span className="text-[#F4C430] tracking-[0.3em] text-xs font-bold uppercase">
                  Our Legacy
                </span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-white leading-[1.1] font-royal">
                A Journey of <br/> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F4C430] to-[#ffd700] drop-shadow-lg">
                  Spice & Tradition
                </span>
              </h2>
            </div>

            <div className="space-y-6 lg:space-y-8 text-gray-400 text-base lg:text-lg leading-relaxed font-sans border-l-2 border-[#F4C430]/20 pl-6 lg:pl-8">
              <p>
                Established in 2024 in the heart of Tumakuru, <strong className="text-white font-royal text-xl">Kabab Adda</strong> began as a humble culinary experiment. Today, it stands as a testament to the timeless art of <span className="text-[#F4C430]">Naati-style</span> cooking.
              </p>
              <p>
                We take immense pride in our heritage recipes—from our fiery "Koli Saaru" to our signature charcoal-grilled Kababs. Every dish is a tribute to the rustic countryside, crafted with locally sourced meats and spices ground fresh daily.
              </p>
            </div>

            

          </motion.div>

          {/* --- RIGHT: IMAGE COLLAGE --- */}
          {/* CHANGED: Order-2 on mobile, reduced mobile height */}
          <motion.div 
            className="order-2 lg:order-2 relative h-[400px] lg:h-[700px] w-full mt-8 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Decorative Outline Box */}
            <div className="absolute top-[-15px] right-[-15px] lg:top-[-20px] lg:right-[-20px] w-full h-full border border-[#F4C430]/30 rounded-sm -z-10"></div>

            {/* Main Image (Interior) */}
            <div className="absolute top-0 right-0 w-[90%] h-[85%] z-10 overflow-hidden shadow-2xl bg-[#1a1a1a]">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent opacity-60"></div>
            </div>
            
            {/* Floating Image (Spices/Food) */}
            <motion.div 
                className="absolute bottom-8 left-0 lg:bottom-12 w-[55%] h-[45%] z-20 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-l-4 border-b-4 border-[#F4C430]"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
            >
              <img 
                src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop" 
                alt="Authentic Cooking" 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;