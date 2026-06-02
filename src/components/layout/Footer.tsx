import { Gamepad2 } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center space-x-3 group inline-flex mb-4">
              <div className="w-8 h-8 bg-[#FF6B35] rounded-sm flex items-center justify-center transform rotate-45">
                <div className="w-4 h-4 border-2 border-white transform -rotate-45"></div>
              </div>
              <span className="font-bold text-2xl tracking-tighter uppercase text-white">N-Pulse</span>
            </Link>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Nukusdagi eng yaxshi game clublarni toping, bron qiling va do'stlaringiz bilan vaqtni mazmunli o'tkazing.
            </p>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Tezkor havolalar</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li><Link to="/clubs" className="hover:text-white transition-colors">Klublar</Link></li>
              <li><Link to="/map" className="hover:text-white transition-colors">Xarita</Link></li>
              <li><Link to="/search" className="hover:text-white transition-colors">Qidiruv</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4">Muloqot</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li>Murojaat uchun: +998 90 000 00 00</li>
              <li>Email: info@npulse.uz</li>
              <li>Manzil: Nukus, Qoraqalpog'iston</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} N-Pulse • Nukus Game Club Platform
          </p>
          <div className="flex gap-6 items-center">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-slate-400 uppercase tracking-widest">Server Status: Online</span>
            </div>
            <span className="text-[10px] text-slate-400 uppercase tracking-widest">UZ / EN</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
