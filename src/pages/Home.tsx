import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { Search, MapPin, MonitorPlay, Zap, Shield, Clock } from "lucide-react";
import { mockClubs } from "../data/mockData";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F] via-[#0F0F0F]/80 to-transparent z-10" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0F0F0F] to-transparent z-10" />
          <img 
            src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=2000" 
            alt="Gaming background" 
            className="w-full h-full object-cover opacity-40"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <p className="text-[#FF6B35] text-xs font-bold tracking-[0.3em] uppercase mb-4">Nukusdagi eng yaxshi game clublar</p>
            <h1 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter text-white mb-6">
              O'YINGA <br/> <span className="text-[#FF6B35]">TAYYORMISIZ?</span>
            </h1>
            <p className="text-slate-400 max-w-md text-sm leading-relaxed mb-8">
              Nukus shahar bo'ylab professional gaming platformalari. Real vaqtda bo'sh o'rinlarni ko'ring va bir necha soniyada bron qiling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                to="/clubs"
                className="bg-[#FF6B35] hover:bg-[#e85a25] text-white px-8 py-4 rounded-xl font-bold text-sm uppercase transition-all shadow-lg shadow-[#FF6B35]/20 hover:shadow-[#FF6B35]/40 flex items-center justify-center"
              >
                Klublarni ko'rish
              </Link>
              <Link 
                to="/map"
                className="bg-white/5 hover:bg-white/10 backdrop-blur border border-white/10 text-white px-8 py-4 rounded-xl font-bold text-sm uppercase transition-colors flex items-center justify-center"
              >
                Xaritadan izlash
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-white">12+</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Klublar</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-white">450</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">PC O'rinlar</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/5">
                <p className="text-2xl font-bold text-white">2.4K</p>
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Gamerlar</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Nega aynan N-Pulse?</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Biz sizga eng qulay va zamonaviy yechimlarni taqdim etamiz</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-[#FF6B35]/30 transition-colors">
              <div className="w-12 h-12 bg-[#FF6B35] rounded-xl flex items-center justify-center mb-6 text-white shadow-xl shadow-[#FF6B35]/20">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Real vaqtda bron</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Endi navbat kutish shart emas. Bo'sh kompyuterlarni onlayn ko'ring va darhol bron qiling.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-[#FF6B35]/30 transition-colors">
              <div className="w-12 h-12 bg-[#FF6B35] rounded-xl flex items-center justify-center mb-6 text-white shadow-xl shadow-[#FF6B35]/20">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Yaqin atrofda</h3>
              <p className="text-slate-400 text-sm leading-relaxed">O'zingizga yaqin bo'lgan eng yaxshi klublarni xarita orqali oson toping.</p>
            </div>
            <div className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-[#FF6B35]/30 transition-colors">
              <div className="w-12 h-12 bg-[#FF6B35] rounded-xl flex items-center justify-center mb-6 text-white shadow-xl shadow-[#FF6B35]/20">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Ishonchli xizmat</h3>
              <p className="text-slate-400 text-sm leading-relaxed">Barcha klublar tekshirilgan va yuqori sifatli xizmat kafolatlangan.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Clubs Preview */}
      <section className="py-24 bg-black/30 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-white mb-4">Ommabop Klublar</h2>
              <p className="text-slate-400 font-medium">Eng ko'p foydalanuvchilar tanlagan joylar</p>
            </div>
            <Link to="/clubs" className="text-[10px] text-[#FF6B35] font-bold uppercase tracking-widest hover:text-white transition-colors">
              Barchasi →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockClubs.map((club) => (
              <Link key={club.id} to={`/clubs/${club.id}`} className="group relative block bg-white/5 rounded-2xl overflow-hidden border border-white/5 hover:border-[#FF6B35]/30 transition-all">
                <div className="aspect-[16/9] relative mb-4 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent z-10" />
                  <img 
                    src={club.images[0]} 
                    alt={club.name} 
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 z-20 bg-black/50 backdrop-blur px-2 py-1 rounded text-sm font-medium flex items-center space-x-1">
                    <span className="text-yellow-400">★</span>
                    <span className="text-white">{club.rating}</span>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <h3 className="text-xl font-bold text-white mb-2">{club.name}</h3>
                  <div className="flex items-center text-sm text-gray-400 mb-4 space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{club.location}</span>
                  </div>
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                    <div className="flex space-x-2">
                      <span className="bg-white/5 px-2 py-1 rounded text-xs text-gray-300">
                        {club.equipment.filter(e => e.type === 'computer').length} PC
                      </span>
                      <span className="bg-white/5 px-2 py-1 rounded text-xs text-gray-300">
                        {club.equipment.filter(e => e.type === 'playstation').length} PS
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
