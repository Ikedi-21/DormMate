import React, { useState } from 'react';
import { MapPin, Building2, Coffee, Library, Dumbbell, Move, Info, Navigation, Search, Plus, Navigation2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function MapPage() {
  const [selectedFacility, setSelectedFacility] = useState<string | null>(null);

  const points = [
    { id: 'admin', name: 'Admin Hub', icon: Building2, x: '20%', y: '30%', type: 'admin', status: 'Open' },
    { id: 'cafe', name: 'Student Cafeteria', icon: Coffee, x: '45%', y: '50%', type: 'facility', status: 'Busy' },
    { id: 'library', name: 'Central Library', icon: Library, x: '70%', y: '25%', type: 'facility', status: 'Quiet' },
    { id: 'fitness', name: 'Fitness Center', icon: Dumbbell, x: '30%', y: '75%', type: 'facility', status: '24/7' },
    { id: 'laundry', name: 'Laundry Block A', icon: Move, x: '85%', y: '65%', type: 'facility', status: 'Available' },
  ];

  return (
    <div className="flex flex-col gap-10 overflow-hidden">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 shrink-0 md:px-1">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Campus Explorer</h1>
          <p className="text-slate-500 mt-1 font-medium">Navigate facilities and check real-time availability.</p>
        </motion.div>
        <div className="flex items-center gap-3">
           <div className="flex p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
             <button className="px-5 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-slate-900/10">2D Map</button>
             <button className="px-5 py-2 text-slate-500 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all">Satellite</button>
           </div>
           <button className="hidden sm:flex px-6 py-3 bg-emerald-500 text-slate-900 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 items-center gap-2 active:scale-95">
              <Navigation size={14} /> Get Directions
           </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-8 min-h-0">
        {/* Sidebar */}
        <aside className="lg:w-80 flex flex-col gap-6 overflow-y-auto pr-2 custom-scrollbar shrink-0">
          <div className="card p-7 bg-slate-900 text-white border-none shadow-xl relative overflow-hidden group">
             <h3 className="font-black text-[10px] uppercase tracking-widest text-emerald-400 mb-6 flex items-center gap-2">
               <MapPin size={14} /> Key Locations
             </h3>
             <div className="space-y-3 relative z-10">
               {points.map(f => (
                 <button 
                   key={f.id}
                   onClick={() => setSelectedFacility(f.id)}
                   className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all text-left ${
                     selectedFacility === f.id 
                       ? 'bg-white text-slate-900 border-white shadow-lg scale-[1.02]' 
                       : 'bg-white/5 border-white/5 hover:border-white/10'
                   }`}
                 >
                   <div className="flex items-center gap-4">
                     <div className={`p-2.5 rounded-xl transition-colors ${selectedFacility === f.id ? 'bg-emerald-100 text-emerald-600' : 'bg-white/10 text-slate-400'}`}>
                       <f.icon size={18} />
                     </div>
                     <span className="text-sm font-bold">{f.name}</span>
                   </div>
                   <span className={`text-[9px] font-black uppercase tracking-wider ${selectedFacility === f.id ? 'text-emerald-600' : 'opacity-60'}`}>{f.status}</span>
                 </button>
               ))}
             </div>
             <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"></div>
          </div>

          <div className="card p-8 flex-1 bg-white border-slate-200 shadow-sm relative overflow-hidden">
             <h3 className="font-black text-[10px] uppercase tracking-widest text-slate-400 mb-8 border-b border-slate-50 pb-4 flex items-center gap-2">
               <Info size={14} /> Campus Directory
             </h3>
             <div className="grid grid-cols-2 gap-4">
               {[
                 { name: 'Security', color: 'text-red-500', bg: 'bg-red-50' },
                 { name: 'Parking', color: 'text-blue-500', bg: 'bg-blue-50' },
                 { name: 'Clinics', color: 'text-orange-500', bg: 'bg-orange-50' },
                 { name: 'Admin', color: 'text-purple-500', bg: 'bg-purple-50' }
               ].map(nav => (
                 <button key={nav.name} className={`p-5 ${nav.bg} rounded-3xl hover:shadow-md transition-all border border-transparent flex flex-col items-center gap-3 active:scale-95 group`}>
                   <div className={`w-10 h-10 rounded-2xl bg-white flex items-center justify-center ${nav.color} shadow-sm group-hover:scale-110 transition-transform`}>
                     <Navigation size={18} />
                   </div>
                   <span className="font-bold text-xs text-slate-700">{nav.name}</span>
                 </button>
               ))}
             </div>
          </div>
        </aside>

        {/* Map Stage */}
        <section className="flex-1 rounded-[3rem] overflow-hidden border-8 border-white bg-white shadow-2xl relative group">
          <div className="absolute inset-0 bg-slate-100">
            {/* Mock Map Image */}
            <img 
              src="https://images.unsplash.com/photo-1518135714426-c18f5ffb6f4d?q=80&w=2000&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
              alt="Campus Map"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-slate-900/5"></div>
            
            {/* Visual Markers */}
            {points.map((point) => (
              <motion.div 
                key={point.id}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                style={{ top: point.x, left: point.y }} // Swapped x/y for variety in mock
                className="absolute -translate-x-1/2 -translate-y-1/2 group z-20"
              >
                 <motion.div 
                    animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ repeat: Infinity, duration: 2.5, delay: Math.random() * 2 }}
                    className={`absolute inset-0 rounded-full blur-xl ${selectedFacility === point.id ? 'bg-emerald-400' : 'bg-slate-400'}`}
                 />
                 <button 
                  onClick={() => setSelectedFacility(point.id)}
                  className={`relative p-3.5 rounded-[1.25rem] shadow-2xl border-4 border-white transition-all transform hover:-translate-y-2 hover:scale-110 flex items-center justify-center ${
                    selectedFacility === point.id ? 'bg-emerald-500 text-slate-900' : 'bg-white text-slate-900'
                  }`}
                 >
                   <point.icon size={22} />
                   <div className="absolute top-0 right-0 w-3 h-3 bg-white rounded-full border-2 border-emerald-500 -translate-y-1 translate-x-1"></div>
                 </button>
                 <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 pointer-events-none opacity-0 group-hover:opacity-100 transition-all">
                    <div className="bg-slate-900 px-3 py-1.5 rounded-xl shadow-2xl border border-white/10 whitespace-nowrap">
                       <p className="text-[10px] font-black text-white uppercase tracking-widest">{point.name}</p>
                    </div>
                    <div className="w-2 h-2 bg-slate-900 mx-auto -mt-1 transform rotate-45 border-r border-b border-white/10"></div>
                 </div>
              </motion.div>
            ))}

            {/* Current Position Marker */}
            <div className="absolute bottom-1/3 left-1/4 group cursor-pointer lg:scale-125">
              <div className="p-2.5 bg-white rounded-[1.5rem] shadow-2xl border border-slate-100 flex items-center gap-3 transform group-hover:-translate-y-2 transition-all duration-500 hover:rotate-3">
                <div className="w-10 h-10 bg-slate-900 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:rotate-12 transition-transform">
                  <Navigation2 size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Your Position</p>
                  <p className="text-xs font-black text-slate-900">Block A South</p>
                </div>
              </div>
            </div>
          </div>

          {/* Map Controls */}
          <div className="absolute right-8 top-8 flex flex-col gap-3">
             <button className="p-4 bg-white text-slate-900 rounded-[1.25rem] shadow-2xl border border-slate-100 hover:bg-slate-50 transition-all hover:scale-110 active:scale-95 group">
               <Plus size={22} className="group-hover:rotate-90 transition-transform" />
             </button>
             <button className="p-4 bg-white text-slate-900 rounded-[1.25rem] shadow-2xl border border-slate-100 hover:bg-slate-50 transition-all hover:scale-110 active:scale-95 group">
               <div className="w-5 h-0.5 bg-slate-900 rounded-full group-hover:scale-x-125 transition-transform"></div>
             </button>
          </div>

          {/* Dynamic Search Bar Overlay */}
          <div className="absolute left-8 top-8 w-full max-w-sm sm:max-w-md">
            <div className="bg-white/80 backdrop-blur-xl p-2.5 rounded-[1.75rem] shadow-2xl border border-white flex items-center gap-3 transform hover:scale-[1.02] transition-transform">
              <div className="pl-4 text-slate-400"><Search size={20} /></div>
              <input 
                type="text" 
                placeholder="Find a laundry room, gym, or cafe..." 
                className="bg-transparent border-none outline-none text-sm font-bold text-slate-900 w-full py-2 placeholder:text-slate-400"
              />
              <div className="bg-slate-900 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hidden sm:block">Search</div>
            </div>
          </div>

          {/* Navigation Path Mockup */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
             <path d="M 220 310 Q 300 400, 450 490" fill="none" stroke="#10b981" strokeWidth="4" strokeDasharray="8,8" />
          </svg>
        </section>
      </div>
    </div>
  );
}

