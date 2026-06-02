import { Link, useLocation } from "react-router-dom";
import { Gamepad2, Search, Map as MapIcon, User, Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "../../lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: "Asosiy", path: "/" },
    { name: "Klublar", path: "/clubs" },
    { name: "Xarita", path: "/map" },
    { name: "Qidiruv", path: "/search" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#0A0A0A]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-8 h-8 bg-[#FF6B35] rounded-sm flex items-center justify-center transform rotate-45 group-hover:rotate-90 transition-transform">
              <div className="w-4 h-4 border-2 border-white transform -rotate-45"></div>
            </div>
            <span className="font-bold text-2xl tracking-tighter uppercase text-white">N-Pulse</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium uppercase tracking-widest transition-colors",
                  location.pathname === link.path ? "text-white border-b border-[#FF6B35] pb-1" : "text-slate-400 hover:text-white"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link to="/auth/login" className="px-6 py-2 bg-transparent border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
              Kirish
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-white p-2"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-[#0A0A0A] border-b border-white/5 px-4 py-4 space-y-4">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "block text-sm uppercase tracking-widest font-bold",
                location.pathname === link.path ? "text-white" : "text-slate-400"
              )}
            >
              {link.name}
            </Link>
          ))}
          <hr className="border-white/5" />
          <Link to="/auth/login" onClick={() => setIsOpen(false)} className="block text-sm uppercase tracking-widest font-bold text-slate-400">
            Kirish
          </Link>
        </div>
      )}
    </nav>
  );
}
