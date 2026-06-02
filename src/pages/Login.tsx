import { Link, useNavigate } from "react-router-dom";
import { User, Lock, Gamepad2 } from "lucide-react";
import { useState } from "react";

export default function Login() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      navigate("/");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-[#FF6B35] opacity-10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-50px] left-[-50px] w-80 h-80 bg-[#64748B] opacity-10 rounded-full blur-[100px] pointer-events-none z-0"></div>

      <div className="w-full max-w-md bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-8 shadow-2xl relative z-10">
        {/* Decorative element */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#FF6B35] to-transparent opacity-50" />
        
        <div className="flex justify-center mb-8">
          <Link to="/" className="w-12 h-12 bg-[#FF6B35] rounded-sm flex items-center justify-center transform rotate-45 hover:rotate-90 transition-transform">
            <div className="w-6 h-6 border-2 border-white transform -rotate-45"></div>
          </Link>
        </div>

        <h2 className="text-3xl font-bold tracking-tighter uppercase text-center text-white mb-2">Xush kelibsiz</h2>
        <p className="text-center text-slate-400 mb-8 text-[10px] tracking-widest font-bold uppercase">N-Pulse tizimiga kirish</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-300 mb-2">Email</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="email" 
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-[#FF6B35]/50 transition-colors"
                placeholder="misol@gmail.com"
              />
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-300">Parol</label>
              <a href="#" className="text-[10px] tracking-widest uppercase font-bold text-[#FF6B35] hover:underline">Parolni unutdingizmi?</a>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="password" 
                required
                className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:outline-none focus:border-[#FF6B35]/50 transition-colors"
                placeholder="********"
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-transparent border border-[#FF6B35] hover:bg-[#FF6B35] text-white font-bold uppercase tracking-widest text-xs py-4 rounded-xl transition-all shadow-lg shadow-[#FF6B35]/20 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? "Kirilmoqda..." : "Kirish"}
          </button>
        </form>

        <div className="mt-8 text-center text-[10px] uppercase font-bold tracking-widest text-slate-400">
          Akkauntingiz yo'qmi?{" "}
          <Link to="/auth/register" className="text-[#FF6B35] hover:underline">Ro'yxatdan o'tish</Link>
        </div>
      </div>
    </div>
  );
}
