import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isShrunk, setIsShrunk] = useState(false);

  useEffect(() => {
    if (currentPage !== "home") {
      setIsShrunk(false);
      return; 
    }

    const handleScroll = () => {
      // We check specific scroll container if window scroll isn't working
      // But for fixed navbar, window.scrollY usually works if body scrolls
      // Since you use a div overflow, we might default to false or handle differently
      // For now, keeping your logic:
      if (window.scrollY > 30) setIsShrunk(true);
      else setIsShrunk(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentPage]);

  const isSolid = currentPage !== "home";

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@900&display=swap');
          
          .logo-gradient {
             font-family: 'Cinzel Decorative', cursive;
             font-weight: 900;
             background: linear-gradient(180deg, #ffffff 10%, #F4C430 60%, #d4af37 100%);
             -webkit-background-clip: text;
             background-clip: text;
             color: transparent;
             filter: drop-shadow(2px 2px 0px rgba(0,0,0,0.5));
             letter-spacing: 0.05em;
          }
        `}
      </style>

      <nav
        className={`
          fixed w-full z-50 transition-all duration-300 border-b border-white/10
          ${isSolid ? "bg-[#1a1a1a] py-4" : "bg-[#1a1a1a]/70 backdrop-blur-xl"}
          ${!isSolid && isShrunk ? "py-2" : !isSolid ? "py-5" : ""}
        `}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">

          {/* LEFT LINKS */}
          <div className="hidden md:flex space-x-8 text-sm font-bold tracking-widest uppercase text-gray-200">
            <button 
              onClick={() => onNavigate('home')}
              className="hover:text-[#F4C430] transition-colors"
            >
              Home
            </button>

            <button 
              onClick={() => onNavigate('menu')}
              className={currentPage === 'menu' ? "text-[#F4C430]" : "hover:text-[#F4C430] transition-colors"}
            >
              Menu
            </button>

            <button 
              onClick={() => onNavigate('about')}
              className="hover:text-[#F4C430] transition-colors"
            >
              About
            </button>
            
            <button 
              onClick={() => onNavigate('contact')}
              className="hover:text-[#F4C430] transition-colors"
            >
              Contact
            </button>
          </div>

          {/* LOGO */}
          <div
            onClick={() => onNavigate('home')}
            className={`
              logo-gradient cursor-pointer text-center transition-all duration-300
              ${isShrunk ? "text-3xl md:text-5xl" : "text-4xl md:text-7xl"}
            `}
          >
            KABAB ADDA
          </div>

          {/* ADMIN BUTTON */}
          <div className="hidden md:flex">
            <button 
              onClick={() => onNavigate('admin')}
              className={`
                border-2 px-8 py-3 rounded-full text-sm font-bold uppercase tracking-wider
                transition-all 
                ${
                  currentPage === 'admin'
                    ? "bg-white text-black border-white"
                    : "text-gray-200 border-white/20 hover:bg-white hover:text-black hover:border-white"
                }
              `}
            >
              Admin
            </button>
          </div>

          {/* MOBILE MENU ICON */}
          <div className="md:hidden text-[#F4C430]">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN */}
        {isOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#1a1a1a] border-t border-white/10 p-6 flex flex-col gap-8 text-center shadow-xl h-screen pt-12">
            
            <button 
              onClick={() => { onNavigate('home'); setIsOpen(false); }}
              className="text-2xl font-bold hover:text-[#F4C430]"
            >
              Home
            </button>

            <button 
              onClick={() => { onNavigate('menu'); setIsOpen(false); }}
              className="text-2xl font-bold hover:text-[#F4C430]"
            >
              Menu
            </button>

            <button 
              onClick={() => { onNavigate('about'); setIsOpen(false); }}
              className="text-2xl font-bold hover:text-[#F4C430]"
            >
              About
            </button>
            
            <button 
              onClick={() => { onNavigate('contact'); setIsOpen(false); }}
              className="text-2xl font-bold hover:text-[#F4C430]"
            >
              Contact
            </button>

            <div className="border-t border-white/20 w-1/2 mx-auto"></div>

            <button 
              onClick={() => { onNavigate('admin'); setIsOpen(false); }}
              className="text-lg font-bold border border-white/30 py-3 px-8 rounded-full hover:bg-white hover:text-black transition"
            >
              Admin Login
            </button>

          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;