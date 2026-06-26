import React, { useState } from 'react';
import { 
  Bell, 
  Map as MapIcon, 
  CheckSquare, 
  ChevronRight, 
  Calendar,
  AlertCircle,
  Clock,
  Plus,
  CheckCircle2,
  Circle
} from 'lucide-react';
import { Announcement, DormChecklist } from '../types';
import { motion } from 'motion/react';

import { useNavigate } from 'react-router-dom';

export default function StudentPortal() {
  const navigate = useNavigate();
  const [announcements] = useState<Announcement[]>([
    { id: '1', title: 'Power Outage Tomorrow', content: 'Scheduled maintenance from 2 PM to 4 PM in Block A.', date: '2024-05-20', category: 'maintenance' },
    { id: '2', title: 'Summer Festival', content: 'Join us for the annual festival on the south campus lawn!', date: '2024-05-25', category: 'event' },
    { id: '3', title: 'New Laundry Policy', content: 'Please review the updated laundry room guidelines.', date: '2024-05-21', category: 'general' },
  ]);

  const [checklist, setChecklist] = useState<DormChecklist[]>([
    { id: '1', item: 'Submit move-in form', isCompleted: true, category: 'admin' },
    { id: '2', item: 'Check fire alarm battery', isCompleted: false, category: 'room' },
    { id: '3', item: 'Report leaky faucet', isCompleted: false, category: 'room' },
    { id: '4', item: 'Clean common room', isCompleted: false, category: 'common' },
  ]);

  const toggleChecklist = (id: string) => {
    setChecklist(prev => prev.map(item => 
      item.id === id ? { ...item, isCompleted: !item.isCompleted } : item
    ));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.header 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Welcome back, Alex</h1>
        <p className="text-slate-500 mt-1">Here is what's happening in your dormitory today.</p>
      </motion.header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Announcements section */}
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Bell size={20} className="text-emerald-500" />
              Latest Announcements
            </h2>
            <button 
              onClick={() => navigate('/announcements')}
              className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              View all
            </button>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-4"
          >
            {announcements.map((ann) => (
              <motion.div 
                key={ann.id}
                variants={itemVariants}
                whileHover={{ y: -4, shadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)" }}
                className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm group cursor-pointer hover:border-emerald-500/30 transition-all"
              >
                <div className="flex gap-4">
                  <div className={`mt-1 h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${
                    ann.category === 'maintenance' ? 'bg-orange-50 text-orange-600' :
                    ann.category === 'event' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {ann.category === 'maintenance' ? <AlertCircle size={22} /> : <Calendar size={22} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{ann.category}</span>
                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1 bg-slate-100 px-2 py-0.5 rounded-full"><Clock size={10}/> {ann.date}</span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors">{ann.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-2">{ann.content}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Sidebar content for Portal */}
        <aside className="space-y-8">
          {/* Checklist */}
          <section className="card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <CheckSquare size={18} className="text-emerald-500" />
                Dorm Checklist
              </h2>
              <span className="text-xs font-bold bg-slate-100 px-2 py-1 rounded-full text-slate-600">
                {checklist.filter(i => i.isCompleted).length}/{checklist.length}
              </span>
            </div>

            <div className="space-y-3">
              {checklist.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleChecklist(item.id)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl border border-transparent hover:bg-slate-50 transition-all text-left group"
                >
                  {item.isCompleted ? (
                    <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                  ) : (
                    <Circle size={20} className="text-slate-300 group-hover:text-emerald-400 shrink-0" />
                  )}
                  <span className={`text-sm font-medium ${item.isCompleted ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                    {item.item}
                  </span>
                </button>
              ))}
            </div>
            
            <button className="w-full mt-6 flex items-center justify-center gap-2 py-2.5 rounded-xl border-2 border-dashed border-slate-200 text-slate-500 hover:border-emerald-500 hover:text-emerald-600 font-bold text-sm transition-all">
              <Plus size={16} />
              Add custom item
            </button>
          </section>

          {/* Map Preview */}
          <section 
            onClick={() => navigate('/map')}
            className="card group cursor-pointer overflow-hidden border-none shadow-lg"
          >
            <div className="relative h-48 bg-slate-200 overflow-hidden">
               {/* Mock Map Image */}
               <img 
                 src="https://images.unsplash.com/photo-1524813686514-a57563d77965?auto=format&fit=crop&q=80&w=800" 
                 alt="Campus Map" 
                 className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
               <div className="absolute bottom-4 left-4 text-white">
                 <p className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-1">Navigation</p>
                 <h3 className="font-bold text-xl flex items-center gap-2">
                   <MapIcon size={20} />
                   Campus Explorer
                 </h3>
               </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Maintenance Request Quick Action */}
      <section className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-bold mb-2">Need something fixed?</h2>
          <p className="text-slate-400 mb-6 font-medium">Submit a maintenance request and our team will get it sorted. Track your request in real-time.</p>
          <button 
            onClick={() => navigate('/maintenance')}
            className="px-8 py-3 bg-emerald-500 text-slate-900 rounded-xl font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2"
          >
            New Maintenance Request
            <ChevronRight size={18} />
          </button>
        </div>
        <div className="absolute top-0 right-0 h-full w-1/3 bg-white/5 skew-x-12 translate-x-20"></div>
        <div className="absolute -bottom-10 -right-10 p-10 bg-emerald-500/10 rounded-full blur-3xl"></div>
      </section>
    </div>
  );
}
