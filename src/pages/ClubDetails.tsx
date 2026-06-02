import { useParams, Link } from "react-router-dom";
import { mockClubs } from "../data/mockData";
import { MapPin, Phone, Mail, Clock, ShieldCheck, Monitor, Gamepad2, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

export default function ClubDetails() {
  const { id } = useParams<{ id: string }>();
  const club = mockClubs.find(c => c.id === id);

  if (!club) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Klub topilmadi.
      </div>
    );
  }

  return (
    <div className="bg-transparent min-h-screen pb-24">
      {/* Header Image */}
      <div className="h-[40vh] md:h-[50vh] relative">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent z-10" />
        <img src={club.images[0]} alt={club.name} className="w-full h-full object-cover" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-32">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Main Content */}
          <div className="flex-1 space-y-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/5">
              <h1 className="text-4xl font-bold text-white mb-4 tracking-tighter uppercase">{club.name}</h1>
              <div className="flex flex-wrap items-center gap-6 text-sm text-slate-400 mb-6 font-medium">
                <div className="flex items-center space-x-2">
                  <span className="text-[#FF6B35] text-base">★</span>
                  <span className="font-bold text-white">{club.rating}</span>
                  <span className="uppercase text-[10px] tracking-widest">({club.totalReviews} sharh)</span>
                </div>
                <div className="flex items-center space-x-2 text-xs uppercase tracking-widest">
                  <MapPin className="w-4 h-4 text-[#FF6B35]" />
                  <span>{club.location}</span>
                </div>
              </div>
              <p className="text-slate-300 leading-relaxed text-sm">
                {club.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-8">
                {club.features.map(feature => (
                  <span key={feature} className="px-3 py-1.5 bg-black/40 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest text-slate-300 flex items-center">
                    <ShieldCheck className="w-4 h-4 mr-2 text-[#FF6B35]" />
                    {feature}
                  </span>
                ))}
              </div>
            </div>

            {/* Equipment List */}
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/5">
              <h2 className="text-xl font-bold tracking-widest uppercase text-white mb-6">Infratuzilma va Narxlar</h2>
              
              <div className="space-y-4">
                {club.equipment.map(eq => (
                  <div key={eq.id} className="flex flex-col md:flex-row md:items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5">
                    <div className="flex items-start space-x-4 mb-4 md:mb-0">
                      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0", eq.type === 'computer' ? "bg-blue-500/10 text-blue-400" : "bg-purple-500/10 text-purple-400")}>
                        {eq.type === 'computer' ? <Monitor className="w-5 h-5" /> : <Gamepad2 className="w-5 h-5" />}
                      </div>
                      <div>
                        <h3 className="font-bold text-white border-none">{eq.name}</h3>
                        <p className="text-sm text-gray-400 mt-1">{eq.specs || "PlayStation"}</p>
                        <div className="mt-2 flex items-center space-x-2">
                          <span className={cn(
                            "w-2 h-2 rounded-full",
                            eq.status === 'available' ? "bg-green-500 animate-pulse" :
                            eq.status === 'occupied' ? "bg-red-500" : "bg-yellow-500"
                          )} />
                          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">
                            {eq.status === 'available' ? 'Bo\'sh' : eq.status === 'occupied' ? 'Band' : 'Ta\'mirda'}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between md:flex-col md:items-end w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-white/5 md:border-0 pl-14 md:pl-0">
                      <div className="text-right">
                        <div className="text-white font-bold text-lg">{eq.pricePerHourUZS.toLocaleString()} UZS</div>
                        <div className="text-[10px] text-slate-500 uppercase tracking-widest">soatiga</div>
                      </div>
                      <Link 
                        to={`/booking/${club.id}?eq=${eq.id}`}
                        className={cn(
                          "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-colors md:mt-2",
                          eq.status === 'available' 
                            ? "bg-[#FF6B35] hover:bg-[#e85a25] text-white shadow-lg shadow-[#FF6B35]/20" 
                            : "bg-white/5 text-slate-500 pointer-events-none"
                        )}
                      >
                        {eq.status === 'available' ? 'Tanlash' : 'Band'}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="w-full md:w-80 space-y-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/5 sticky top-28">
              <h3 className="font-bold text-white mb-6 uppercase tracking-widest text-sm">Asosiy ma'lumotlar</h3>
              
              <div className="space-y-4 text-sm font-medium">
                <div className="flex items-start space-x-3 text-slate-300">
                  <MapPin className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                  <span>{club.location}</span>
                </div>
                <div className="flex items-start space-x-3 text-slate-300">
                  <Phone className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                  <span>{club.phone}</span>
                </div>
                <div className="flex items-start space-x-3 text-slate-300">
                  <Mail className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                  <span>{club.email}</span>
                </div>
                <div className="flex items-start space-x-3 text-slate-300">
                  <Clock className="w-5 h-5 text-[#FF6B35] flex-shrink-0" />
                  <span>24/7 ochiq</span>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  to={`/booking/${club.id}`}
                  className="w-full block text-center bg-[#FF6B35] hover:bg-[#FF6B35]/90 text-white px-4 py-4 rounded-xl font-bold uppercase tracking-widest text-xs transition-all shadow-lg shadow-[#FF6B35]/20"
                >
                  O'rinni bron qilish
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
