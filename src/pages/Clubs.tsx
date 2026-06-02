import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, MapPin, Filter, Star, Monitor, Gamepad2 } from "lucide-react";
import { mockClubs } from "../data/mockData";
import { motion } from "motion/react";

export default function Clubs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState<"all" | "computer" | "playstation">("all");

  const filteredClubs = mockClubs.filter(club => {
    const matchesSearch = club.name.toLowerCase().includes(searchTerm.toLowerCase());
    if (activeFilter === "all") return matchesSearch;
    
    const hasEquipment = club.equipment.some(e => e.type === activeFilter);
    return matchesSearch && hasEquipment;
  });

  return (
    <div className="min-h-screen bg-transparent pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-white mb-6">Game Klublar</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Klub nomi yoki manzil orqali qidirish..." 
                className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B35]/50 focus:ring-1 focus:ring-[#FF6B35]/50 transition-all backdrop-blur-md"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex bg-white/5 border border-white/10 rounded-xl p-1 backdrop-blur-md">
              <button 
                onClick={() => setActiveFilter("all")}
                className={`px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-widest transition-colors ${activeFilter === "all" ? "bg-[#FF6B35] text-white" : "text-slate-400 hover:text-white"}`}
              >
                Barchasi
              </button>
              <button 
                onClick={() => setActiveFilter("computer")}
                className={`px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-widest flex items-center space-x-2 transition-colors ${activeFilter === "computer" ? "bg-[#FF6B35] text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Monitor className="w-4 h-4" /> <span>PC</span>
              </button>
              <button 
                onClick={() => setActiveFilter("playstation")}
                className={`px-6 py-3 rounded-lg text-sm font-bold uppercase tracking-widest flex items-center space-x-2 transition-colors ${activeFilter === "playstation" ? "bg-[#FF6B35] text-white" : "text-slate-400 hover:text-white"}`}
              >
                <Gamepad2 className="w-4 h-4" /> <span>PS</span>
              </button>
            </div>
          </div>
        </div>

        {/* CLub Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredClubs.map((club, index) => (
            <motion.div
              key={club.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-[#FF6B35]/30 transition-all flex flex-col h-full group backdrop-blur-sm">
                <div className="aspect-[16/9] relative overflow-hidden">
                  <img 
                    src={club.images[0]} 
                    alt={club.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-10 bg-black/60 backdrop-blur px-2 py-1 rounded flex items-center space-x-1 text-sm font-medium">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-white">{club.rating}</span>
                  </div>
                </div>
                
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-2">{club.name}</h3>
                  <div className="flex items-center text-sm text-gray-400 mb-6 space-x-1">
                    <MapPin className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{club.location}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {club.features.slice(0, 3).map(feature => (
                      <span key={feature} className="text-xs px-2 py-1 bg-white/5 text-gray-300 rounded border border-white/5">
                        {feature}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between">
                    <div className="text-sm">
                      <div className="text-slate-400 text-xs font-bold uppercase tracking-widest">Boshlanish narxi</div>
                      <div className="text-white font-bold text-lg">
                        {Math.min(...club.equipment.map(e => e.pricePerHourUZS)).toLocaleString()} UZS<span className="text-[10px] text-slate-500 font-normal">/soat</span>
                      </div>
                    </div>
                    <Link 
                      to={`/clubs/${club.id}`}
                      className="bg-transparent border border-[#FF6B35] hover:bg-[#FF6B35] text-white px-6 py-2.5 rounded-lg text-xs tracking-widest uppercase font-bold transition-colors"
                    >
                      Batafsil
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {filteredClubs.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            Hech qanday klub topilmadi. Qidiruvni o'zgartirib ko'ring.
          </div>
        )}

      </div>
    </div>
  );
}
