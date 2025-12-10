import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";
import Admin from "./components/Admin";
import Marquee from "./components/Marquee";
import { INITIAL_MENU } from "./constants";
import { MenuItem } from "./types";
import { ArrowRight, ChevronLeft } from "lucide-react";

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [menuItems, setMenuItems] = useState<MenuItem[]>(INITIAL_MENU);

  /** FIXED MOBILE HEIGHT **/
  useEffect(() => {
    const setHeight = () => {
      document.documentElement.style.setProperty(
        "--app-height",
        `${window.innerHeight}px`
      );
    };
    setHeight();
    window.addEventListener("resize", setHeight);
    return () => window.removeEventListener("resize", setHeight);
  }, []);

  const handleNavigation = (page: string) => {
    if (page === "menu" || page === "admin") {
      setCurrentPage(page);
      return;
    }

    const id = page === "home" ? "home" : page;

    if (currentPage !== "home") {
      setCurrentPage("home");
      setTimeout(() => {
        const sec = document.getElementById(id);
        if (sec) sec.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      const sec = document.getElementById(id);
      if (sec) sec.scrollIntoView({ behavior: "smooth" });
    }
  };

  const renderPage = () => {
    if (currentPage === "admin") {
      return <Admin menuItems={menuItems} setMenuItems={setMenuItems} />;
    }

    if (currentPage === "menu") {
      return (
        <div
          className="relative bg-[#111] overflow-hidden"
          style={{ height: "var(--app-height)" }}
        >
          {/* FIXED BACK BUTTON */}
          <button
            onClick={() => handleNavigation("home")}
            className="fixed top-6 left-6 z-[9999] flex items-center gap-2 text-[#F4C430] 
            font-bold uppercase tracking-widest text-xs hover:text-white"
          >
            <ChevronLeft size={20} /> Back to Home
          </button>

          <Menu items={menuItems} />
        </div>
      );
    }

    /** HOME PAGE **/
    return (
      <div
        className="absolute inset-0 w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black no-scrollbar"
        style={{ height: "var(--app-height)" }}
      >
        <section id="home" className="snap-start" style={{ height: "var(--app-height)" }}>
          <Hero />
        </section>

        <section
          id="menu-teaser"
          className="snap-start flex items-center justify-center relative bg-[#0a0a0a]"
          style={{ height: "var(--app-height)" }}
        >
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?q=80&w=2080&auto=format&fit=crop')] bg-cover"></div>

          <div className="relative text-center px-6">
            <span className="text-[#F4C430] tracking-[0.5em] text-sm md:text-lg font-bold uppercase mb-6 block animate-pulse">
              Taste the Tradition
            </span>

            <h2 className="text-5xl md:text-8xl text-white font-black font-royal mb-10 tracking-wide">
              Signature Dishes <span className="text-[#F4C430]">...</span>
            </h2>

            <p className="text-gray-300 max-w-xl mx-auto mb-12 text-base md:text-lg">
              Experience authentic Naati-style flavors curated just for you.
            </p>

            <button
              onClick={() => handleNavigation("menu")}
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#F4C430] 
              text-black font-bold uppercase tracking-wider hover:bg-white hover:scale-105 transition"
            >
              View Full Menu
              <ArrowRight size={18} className="group-hover:translate-x-1 transition" />
            </button>
          </div>
        </section>

        <section id="about" className="snap-start" style={{ height: "var(--app-height)" }}>
          <About />
        </section>

        <section
          id="contact"
          className="snap-start flex flex-col bg-[#050505]"
          style={{ height: "var(--app-height)" }}
        >
          <div className="flex-grow flex items-center justify-center">
            <Marquee />
          </div>
          <Footer />
        </section>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 w-full overflow-hidden bg-black"
      style={{ height: "var(--app-height)" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&display=swap');
        .font-royal { font-family: 'Cinzel Decorative', cursive; }
        html, body, #root {
          margin: 0; padding: 0; overflow: hidden; height: 100%;
        }
        ::-webkit-scrollbar { display: none; }
      `}</style>

      {currentPage !== "menu" && (
        <Navbar currentPage={currentPage} onNavigate={handleNavigation} />
      )}

      {renderPage()}
    </div>
  );
};

export default App;
