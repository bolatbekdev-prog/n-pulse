import { useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import { mockClubs } from "../data/mockData";
import { format, addHours } from "date-fns";
import { Calendar, Clock, Monitor, Gamepad2, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "../lib/utils";

export default function Booking() {
  const { clubId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const eqId = searchParams.get("eq");

  const club = mockClubs.find(c => c.id === clubId);
  const initialEq = club?.equipment.find(e => e.id === eqId) || club?.equipment[0];

  const [selectedEq, setSelectedEq] = useState(initialEq);
  const [duration, setDuration] = useState(1);
  const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd"));
  const [time, setTime] = useState("12:00");
  const [step, setStep] = useState(1);

  if (!club || !selectedEq) {
    return <div className="min-h-screen flex items-center justify-center text-white">Xatolik: Ma'lumot topilmadi.</div>;
  }

  const totalPrice = selectedEq.pricePerHourUZS * duration;

  const handleBooking = () => {
    setStep(3);
    setTimeout(() => {
      navigate("/");
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-transparent py-12">
      <div className="max-w-3xl mx-auto px-4">
        
        {/* Progress */}
        <div className="flex items-center justify-between mb-12 relative">
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-white/10 -z-10 rounded-full" />
          <div className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-[#FF6B35] -z-10 rounded-full transition-all" style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }} />
          
          {[1, 2, 3].map(i => (
            <div key={i} className={cn(
              "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
              step >= i ? "bg-[#FF6B35] text-white" : "bg-black/60 text-slate-500 border-2 border-white/10 backdrop-blur-md"
            )}>
              {i}
            </div>
          ))}
        </div>

        <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-2xl">
          
          {step === 1 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tighter uppercase text-white mb-2">1. Qulaylikni tanlang</h2>
                <p className="text-slate-400 text-sm">"{club.name}" klubining bo'sh o'rinlari</p>
              </div>

              <div className="grid gap-4">
                {club.equipment.filter(e => e.status === 'available').map(eq => (
                  <button
                    key={eq.id}
                    onClick={() => setSelectedEq(eq)}
                    className={cn(
                      "flex items-center p-4 rounded-xl border text-left transition-all",
                      selectedEq.id === eq.id ? "border-[#FF6B35] bg-[#FF6B35]/10" : "border-white/10 bg-black/40 hover:border-white/30"
                    )}
                  >
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mr-4 shadow-inner", eq.type === 'computer' ? "bg-white/5 text-slate-300" : "bg-[#FF6B35]/20 text-[#FF6B35]")}>
                      {eq.type === 'computer' ? <Monitor className="w-6 h-6" /> : <Gamepad2 className="w-6 h-6" />}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold tracking-widest uppercase text-white mb-1">{eq.name}</h3>
                      <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">{eq.specs || "PlayStation Lounge"}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-[#FF6B35] font-bold text-lg">{eq.pricePerHourUZS.toLocaleString()} UZS</div>
                      <div className="text-[10px] text-slate-500 uppercase tracking-widest">/soat</div>
                    </div>
                  </button>
                ))}
              </div>

              <button 
                onClick={() => setStep(2)}
                className="w-full bg-transparent border border-[#FF6B35] hover:bg-[#FF6B35] text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-[#FF6B35]/10 uppercase tracking-widest text-sm"
              >
                Davom etish
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <h2 className="text-2xl font-bold tracking-tighter uppercase text-white mb-2">2. Vaqtni belgilang</h2>
                <p className="text-slate-400 text-sm">Qachon kelmoqchisiz?</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Sana</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      type="date" 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-[#FF6B35]/50 focus:outline-none focus:ring-1 focus:ring-[#FF6B35]/50 transition-all font-medium"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Boshlanish vaqti</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input 
                      type="time" 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white focus:border-[#FF6B35]/50 focus:outline-none focus:ring-1 focus:ring-[#FF6B35]/50 transition-all font-medium"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">Davomiyligi (soat)</label>
                <div className="flex items-center space-x-4">
                  <input 
                    type="range" 
                    min="1" max="12" step="1"
                    value={duration}
                    onChange={(e) => setDuration(Number(e.target.value))}
                    className="w-full accent-[#FF6B35]"
                  />
                  <div className="w-16 text-center font-bold text-2xl text-[#FF6B35]">{duration}</div>
                </div>
              </div>

              <div className="bg-black/40 p-6 rounded-xl border border-white/5 space-y-4">
                <div className="flex justify-between text-slate-300 font-medium">
                  <span>{selectedEq.name} x {duration} soat</span>
                  <span>{totalPrice.toLocaleString()} UZS</span>
                </div>
                <div className="h-px w-full bg-white/5" />
                <div className="flex justify-between items-center bg-white/5 p-4 rounded-lg">
                  <span className="text-white font-bold uppercase tracking-widest text-xs">Jami to'lov:</span>
                  <span className="text-2xl font-bold text-[#FF6B35]">{totalPrice.toLocaleString()} UZS</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="px-6 py-4 rounded-xl border border-white/10 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/5 transition-colors"
                >
                  Ortga
                </button>
                <button 
                  onClick={handleBooking}
                  className="flex-1 bg-transparent border border-[#FF6B35] hover:bg-[#FF6B35] text-white font-bold uppercase tracking-widest text-sm py-4 rounded-xl transition-all shadow-lg shadow-[#FF6B35]/10"
                >
                  Bronni tasdiqlash
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-12 animate-in zoom-in-95">
              <div className="w-24 h-24 bg-[#FF6B35]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-[#FF6B35]" />
              </div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase text-white mb-4">Ajoyib! Joyingiz band qilindi.</h2>
              <p className="text-slate-400 mb-8 max-w-sm mx-auto font-medium">
                {date} kuni soat {time} gacha yetib keling. Asosiy sahifaga yo'naltirilmoqdasiz...
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
