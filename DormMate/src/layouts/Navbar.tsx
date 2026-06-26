import React from 'react';
import { Menu, Search, Bell, User } from 'lucide-react';
import { UserRole } from '../types';
import { useNavigate } from 'react-router-dom';

interface NavbarProps {
  setSidebarOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsMobileMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  role: UserRole;
}

export default function Navbar({ setSidebarOpen, setIsMobileMenuOpen, role }: NavbarProps) {
  const navigate = useNavigate();
  return (
    <header className="h-20 border-b border-slate-200/60 bg-white/70 backdrop-blur-md px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 transition-all">
      <div className="flex items-center gap-4">
        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="lg:hidden p-2.5 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
        >
          <Menu size={22} />
        </button>
        
        {/* Desktop Toggle */}
        <button 
          onClick={() => setSidebarOpen(prev => !prev)}
          className="hidden lg:flex p-2.5 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors"
        >
          <Menu size={22} />
        </button>

        <div className="hidden sm:flex items-center gap-3 px-4 py-2 bg-slate-100/80 rounded-2xl w-64 md:w-80 text-slate-500 border border-transparent focus-within:border-emerald-500/30 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-500/5 transition-all">
          <Search size={18} className="shrink-0" />
          <input 
            type="text" 
            placeholder="Quick search..." 
            className="bg-transparent border-none outline-none text-sm w-full font-medium placeholder:text-slate-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 md:gap-6">
        <div className="hidden lg:flex items-center gap-2 px-3 py-1 bg-emerald-50 rounded-full border border-emerald-100">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Network Active</span>
        </div>

        <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-all hover:scale-105 active:scale-95">
          <Bell size={22} />
          <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-white rounded-full"></span>
        </button>
        
        <div className="h-8 w-px bg-slate-200 mx-1"></div>

        <div 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-3 group cursor-pointer pl-2"
        >
          <div className="text-right hidden sm:block">
            <p className="text-sm font-black text-slate-900 group-hover:text-emerald-600 transition-colors">Alex Johnson</p>
            <p className="text-[10px] font-bold text-slate-400 capitalize tracking-widest leading-tight">{role} Account</p>
          </div>
          <div className="w-11 h-11 rounded-2xl bg-slate-900 text-white flex items-center justify-center font-bold border-2 border-transparent group-hover:border-emerald-500 transition-all overflow-hidden shadow-lg shadow-slate-900/10 active:scale-95">
            <User size={22} />
          </div>
        </div>
      </div>
    </header>
  );
}

