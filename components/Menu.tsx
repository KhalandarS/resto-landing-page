import React, { useRef, useState } from "react";
import { motion, Variants } from "framer-motion";
import { MenuItem } from "../types";
import { ChevronRight, ChevronLeft } from "lucide-react";

interface MenuProps {
  items: MenuItem[];
}

const Menu: React.FC<MenuProps> = ({ items }) => {
  const allCategories = ["Starter", "Biryani", "Main Course", "Beverage", "Soup", "Snack"];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const validCategories = allCategories.filter(cat => 
    items.some(item => item.category === cat)
  );

  const headerVariant: Variants = {
    hidden: { opacity: 0, y: -20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const cardVariant: Variants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  };

  const scrollToCategory = (index: number) => {
    if (index < 0 || index >= validCategories.length) return; 

    if (scrollRef.current) {
      const container = scrollRef.current;
      const child = container.children[index] as HTMLElement;
      if (child) {
        child.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }
    }
    setActiveIndex(index);
  };

  const handleArrowClick = (direction: 'left' | 'right') => {
    const newIndex = direction === 'left' 
      ? activeIndex - 4 
      : activeIndex + 4;
    
    scrollToCategory(newIndex);
  };

  const handleScroll = () => {
    if (scrollRef.current) {
      const container = scrollRef.current;
      const scrollPosition = container.scrollLeft + (container.offsetWidth / 2);
      
      let newIndex = 0;
      let minDistance = Infinity;

      Array.from(container.children).forEach((child, index) => {
        const htmlChild = child as HTMLElement;
        const childCenter = htmlChild.offsetLeft + (htmlChild.offsetWidth / 2);
        const distance = Math.abs(childCenter - scrollPosition);

        if (distance < minDistance) {
          minDistance = distance;
          newIndex = index;
        }
      });
      
      if (newIndex !== activeIndex) {
        setActiveIndex(newIndex);
      }
    }
  };

  return (
    // CHANGED: Removed 'justify-center' on mobile. Added 'justify-start' and 'pt-28' to push content down.
    <section id="menu" className="relative h-screen bg-[#111111] overflow-hidden flex flex-col justify-start pt-28 pb-4 md:justify-center md:py-12 md:pt-0">
      
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Lato:wght@400;700&display=swap');
          
          .font-royal { font-family: 'Cinzel Decorative', cursive; }
          .font-body { font-family: 'Lato', sans-serif; }
          
          .thin-scrollbar::-webkit-scrollbar { width: 4px; }
          .thin-scrollbar::-webkit-scrollbar-track { background: rgba(255, 255, 255, 0.05); border-radius: 10px; }
          .thin-scrollbar::-webkit-scrollbar-thumb { background: #F4C430; border-radius: 10px; }
          .hide-scroll::-webkit-scrollbar { display: none; }
        `}
      </style>

      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#F4C430 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="w-full max-w-[95%] mx-auto relative z-10 flex flex-col h-full">

        {/* Header - No extra padding needed here now, handled by parent section */}
        <motion.div
          className="text-center mb-2 md:mb-4 flex-shrink-0"
          variants={headerVariant}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <span className="text-[#F4C430] tracking-[0.3em] text-[10px] md:text-xs font-bold uppercase mb-2 block font-body">
            Discover The Taste
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-2 font-royal tracking-wide drop-shadow-lg">
            Signature Dishes
          </h2>
          <div className="w-16 h-0.5 bg-[#F4C430] mx-auto rounded-full"></div>
        </motion.div>

        {/* Slider Area */}
        <div className="relative flex-grow flex flex-col justify-center">
            
            {/* Dots Navigator */}
            <div className="flex justify-center items-center gap-2 mb-4 md:mb-6">
                {validCategories.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => scrollToCategory(index)}
                        className={`transition-all duration-300 rounded-full ${
                            activeIndex === index 
                            ? "w-1.5 h-1.5 bg-[#F4C430] scale-150 shadow-[0_0_5px_rgba(244,196,48,0.6)]" 
                            : "w-1.5 h-1.5 bg-gray-800 hover:bg-gray-600"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>

            <button onClick={() => handleArrowClick('left')} className="absolute left-0 z-20 p-3 bg-[#1a1a1a]/80 text-[#F4C430] rounded-full border border-[#F4C430]/30 hidden md:block backdrop-blur-sm hover:bg-[#F4C430] hover:text-black transition-colors top-1/2 -translate-y-1/2 disabled:opacity-30 disabled:cursor-not-allowed" disabled={activeIndex === 0}>
                <ChevronLeft size={24} />
            </button>
            <button onClick={() => handleArrowClick('right')} className="absolute right-0 z-20 p-3 bg-[#1a1a1a]/80 text-[#F4C430] rounded-full border border-[#F4C430]/30 hidden md:block backdrop-blur-sm hover:bg-[#F4C430] hover:text-black transition-colors top-1/2 -translate-y-1/2 disabled:opacity-30 disabled:cursor-not-allowed" disabled={activeIndex === validCategories.length - 1}>
                <ChevronRight size={24} />
            </button>

            {/* Scroll Container */}
            <div 
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex gap-4 md:gap-8 overflow-x-auto px-4 md:px-16 pb-2 snap-x snap-mandatory hide-scroll items-center h-[55vh] md:h-[60vh]"
            >
                {validCategories.map((category) => {
                    const categoryItems = items.filter((item) => item.category === category);
                    if (categoryItems.length === 0) return null;

                    return (
                        <div key={category} className="flex-shrink-0 w-[85vw] md:w-[350px] snap-center flex flex-col h-full justify-start md:justify-center pt-2 md:pt-0">
                             {/* Category Title */}
                             <div className="text-center mb-4">
                                <h3 className="text-2xl font-royal text-[#F4C430] border-b border-[#F4C430]/20 pb-2 inline-block">
                                    {category}
                                </h3>
                             </div>

                             {/* Vertical Items List */}
                             <div className="flex flex-col gap-4 overflow-y-auto pr-2 thin-scrollbar h-full">
                                 {categoryItems.map((item) => (
                                     <motion.div
                                        key={item.id}
                                        variants={cardVariant}
                                        initial="hidden"
                                        whileInView="show"
                                        className="group relative bg-[#1a1a1a] border border-white/5 rounded-xl overflow-hidden shadow-lg flex-shrink-0 flex md:block hover:border-white/20 transition-colors"
                                     >
                                          <div className="h-24 w-24 md:h-40 md:w-full overflow-hidden relative flex-shrink-0">
                                              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                          </div>
                                          <div className="p-3 md:p-4 flex flex-col justify-center w-full">
                                              <div className="flex justify-between items-start mb-1">
                                                 <h4 className="text-base md:text-lg font-bold text-white font-body leading-tight">{item.name}</h4>
                                                 <span className="text-[#F4C430] text-sm font-bold ml-2">₹{item.price}</span>
                                              </div>
                                              <p className="text-gray-400 text-[11px] md:text-xs line-clamp-2 font-body leading-relaxed">{item.description}</p>
                                          </div>
                                     </motion.div>
                                 ))}
                             </div>
                        </div>
                    );
                })}
            </div>
            
        </div>
      </div>
    </section>
  );
};

export default Menu;