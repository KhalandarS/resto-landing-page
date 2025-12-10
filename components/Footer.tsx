import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  // FIXED: Working Google Maps Directions URL with Place ID
  const mapUrl = "https://www.google.com/maps/dir/?api=1&destination=Hotel+Kabab+Adda+Naati+Style&destination_place_id=ChIJXalNDAMvsDsRbqLZKThpbIY";

  return (
    <footer id="contact" className="relative bg-[#0a0a0a] text-gray-400 py-20 border-t border-[#F4C430]/20 overflow-hidden">
      
      {/* --- AESTHETIC BACKGROUND --- */}
      {/* Golden Glow (Bottom Center) */}
      <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#F4C430] rounded-full mix-blend-screen filter blur-[150px] opacity-[0.05] pointer-events-none"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#F4C430 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-royal font-black text-[#F4C430] tracking-wider drop-shadow-md">
              Kabab Adda
            </h3>
            <p className="text-sm leading-relaxed text-gray-500 font-sans">
              Serving the most authentic Naati style non-veg delicacies in Tumakuru since 1998. Experience tradition on a plate.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons with Hover Effects */}
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-white/5 flex items-center justify-center text-[#F4C430] hover:bg-[#F4C430] hover:text-black hover:scale-110 transition-all duration-300">
                  <Icon size={18}/>
                </a>
              ))}
            </div>
          </div>

          {/* Location Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs font-royal">Location</h4>
            <div className="flex items-start gap-4 text-sm group">
              <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F4C430] transition-colors duration-300">
                 <MapPin className="w-4 h-4 text-[#F4C430] group-hover:text-black transition-colors" />
              </div>
              <p className="leading-loose font-sans">
                Garden Road, opp. Vasavi School,<br/>
                TUDA Layout, Tumakuru - 572101<br/>
                Karnataka, India
              </p>
            </div>
            
            {/* UPDATED: Get Directions Link */}
            <a 
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#F4C430] text-xs font-bold mt-6 inline-block border-b border-[#F4C430] pb-1 hover:text-white hover:border-white transition-all uppercase tracking-wider ml-12"
            >
              Get Directions →
            </a>
          </div>

          {/* Contact Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs font-royal">Contact</h4>
            <div className="space-y-6 text-sm font-sans">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#F4C430] transition-colors duration-300">
                    <Phone className="w-4 h-4 text-[#F4C430] group-hover:text-black transition-colors" />
                </div>
                <span className="group-hover:text-[#F4C430] transition-colors">+91 95357 90900</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center group-hover:bg-[#F4C430] transition-colors duration-300">
                    <Mail className="w-4 h-4 text-[#F4C430] group-hover:text-black transition-colors" />
                </div>
                <span className="group-hover:text-[#F4C430] transition-colors">contact@kababadda.in</span>
              </div>
            </div>
          </div>

          {/* Hours Column */}
          <div>
            <h4 className="text-white font-bold uppercase tracking-[0.2em] mb-8 text-xs font-royal">Hours</h4>
            <div className="flex items-start gap-4 text-sm group font-sans">
                <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F4C430] transition-colors duration-300">
                   <Clock className="w-4 h-4 text-[#F4C430] group-hover:text-black transition-colors" />
                </div>
                <div className="space-y-2">
                    <p><span className="text-white font-bold">Mon - Sun:</span></p>
                    <p className="text-gray-400">12:00 PM - 4:00 PM</p>
                    <p className="text-gray-400">6:00 PM - 10:30 PM</p>
                </div>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-white/10 mt-20 pt-8 text-center text-xs text-gray-600 font-sans tracking-wide">
          <p>&copy; {new Date().getFullYear()} Kabab Adda Naati Style. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;