import { useState } from "react";
import { SearchIcon, MapPin, Gamepad2 } from "lucide-react";
import { mockClubs } from "../data/mockData";
import { Link } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");

  const results = mockClubs.filter(club => 
    club.name.toLowerCase().includes(query.toLowerCase()) || 
    club.location.toLowerCase().includes(query.toLowerCase()) ||
    club.features.some(f => f.toLowerCase().includes(query.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-transparent pt-12 pb-24">
      <div className="max-w-4xl mx-auto px-4">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tighter uppercase text-white mb-4">Global Qidiruv</h1>
          <p className="text-slate-400">Klublar, o'yin uskunalari va lokatsiyani izlang.</p>
        </div>

        <div className="relative mb-12">
          <SearchIcon className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
          <input 
            type="text"
            placeholder="Nimani izlayapsiz?..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/5 backdrop-blur-sm border-2 border-white/10 rounded-2xl pl-16 pr-6 py-6 text-xl text-white placeholder-slate-500 focus:outline-none focus:border-[#FF6B35] transition-colors shadow-2xl"
          />
        </div>

        {query && (
          <div className="space-y-6">
            <h2 className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-4">Qidiruv natijalari: {results.length} ta</h2>
            {results.map(club => (
              <Link 
                key={club.id} 
                to={`/clubs/${club.id}`}
                className="block bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/5 hover:border-[#FF6B35]/50 transition-all group"
              >
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                    <img src={club.images[0]} alt={club.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold tracking-tighter uppercase text-white group-hover:text-[#FF6B35] transition-colors">{club.name}</h3>
                      <span className="bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded text-sm font-bold">★ {club.rating}</span>
                    </div>
                    <div className="flex items-center text-slate-400 text-sm mb-4 uppercase tracking-widest text-[10px]">
                      <MapPin className="w-4 h-4 mr-1" />
                      {club.location}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs">
                      {club.features.map(f => (
                        <span key={f} className="px-2 py-1 bg-black/40 text-slate-300 border border-white/10 rounded uppercase tracking-widest text-[10px] font-bold">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Link>
            ))}

            {results.length === 0 && (
              <div className="text-center py-12">
                <Gamepad2 className="w-16 h-16 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl text-white font-medium mb-2">Hech narsa topilmadi</h3>
                <p className="text-gray-500">Boshqa so'z bilan qidirib ko'ring.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
