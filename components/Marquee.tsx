import React from 'react';

const Marquee: React.FC = () => {
  const logos = [
    { 
      name: "Zomato", 
      src: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Zomato_Logo.svg",
      scale: "h-8 md:h-10"
    },
    { 
      name: "Swiggy", 
      src: "https://upload.wikimedia.org/wikipedia/en/thumb/2/27/Swiggy_logo_%28old%29.svg/1280px-Swiggy_logo_%28old%29.svg.png",
      scale: "h-8 md:h-10" 
    },
    { 
      name: "Uber Eats", 
      src: "https://upload.wikimedia.org/wikipedia/commons/b/b3/Uber_Eats_2020_logo.svg",
      scale: "h-6 md:h-8" 
    }
  ];

  return (
    <div className="relative w-full bg-[#050505] py-8 border-t border-b border-[#F4C430]/20 flex flex-col gap-6">
      
      {/* HEADER */}
      <div className="text-center z-10 relative">
        <h3 className="text-xl md:text-2xl font-black font-royal text-[#F4C430] uppercase tracking-[0.3em]">
          Find Us On
        </h3>
        <div className="w-12 h-0.5 bg-[#F4C430]/50 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* MARQUEE */}
      <div className="relative w-full overflow-hidden">
        
        {/* Fade edges */}
        <div className="absolute top-0 left-0 w-20 h-full bg-gradient-to-r from-[#050505] to-transparent z-20 pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-20 h-full bg-gradient-to-l from-[#050505] to-transparent z-20 pointer-events-none"></div>

        <div className="flex whitespace-nowrap">
          <div className="animate-marquee flex items-center gap-16 md:gap-24 pl-8">

            {[...Array(6)].map((_, i) => (
              <React.Fragment key={i}>

                {/* Zomato */}
                <img 
                  src={logos[0].src}
                  alt="Zomato"
                  className={`${logos[0].scale} w-auto brightness-0 invert opacity-70 hover:opacity-100 transition duration-300`}
                />

                <span className="text-[#F4C430]/30 text-xl">●</span>

                {/* Swiggy (FINAL FIXED LOGO) */}
                <img 
                  src={logos[1].src}
                  alt="Swiggy"
                  className={`${logos[1].scale} w-auto brightness-0 invert opacity-80 hover:opacity-100 transition duration-300`}
                />

                <span className="text-[#F4C430]/30 text-xl">●</span>

                {/* Uber Eats */}
                <img 
                  src={logos[2].src}
                  alt="Uber Eats"
                  className={`${logos[2].scale} w-auto brightness-0 invert opacity-70 hover:opacity-100 transition duration-300`}
                />

                <span className="text-[#F4C430]/30 text-xl">●</span>

              </React.Fragment>
            ))}

          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
          width: max-content;
        }
      `}</style>
    </div>
  );
};

export default Marquee;
