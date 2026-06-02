import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col font-sans relative overflow-x-hidden">
      {/* Background Ambient Glows */}
      <div className="absolute top-[-100px] right-[-100px] w-96 h-96 bg-[#FF6B35] opacity-10 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute bottom-[-50px] left-[-50px] w-80 h-80 bg-[#64748B] opacity-10 rounded-full blur-[100px] pointer-events-none z-0"></div>
      
      <Navbar />
      <main className="flex-1 flex flex-col z-10 relative">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
