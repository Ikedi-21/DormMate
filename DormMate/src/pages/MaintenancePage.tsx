import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wrench, Plus, Clock, CheckCircle2, AlertCircle, Filter, Search, ChevronRight } from 'lucide-react';
import { MaintenanceRequest } from '../types';

export default function MaintenancePage() {
  const [filter, setFilter] = useState<'all' | 'pending' | 'in-progress' | 'resolved'>('all');
  const [requests] = useState<MaintenanceRequest[]>([
    { id: '1', studentId: 's1', studentName: 'Alex Johnson', roomNumber: 'B-204', issue: 'Leaking faucet in bathroom', status: 'pending', priority: 'medium', createdAt: '2024-05-19' },
    { id: '2', studentId: 's1', studentName: 'Alex Johnson', roomNumber: 'B-204', issue: 'AC unit making loud noise', status: 'in-progress', priority: 'high', createdAt: '2024-05-20' },
    { id: '3', studentId: 's1', studentName: 'Alex Johnson', roomNumber: 'B-204', issue: 'Broken window latch', status: 'resolved', priority: 'low', createdAt: '2024-05-15' },
  ]);

  const filteredRequests = requests.filter(req => filter === 'all' || req.status === filter);

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Maintenance Hub</h1>
          <p className="text-slate-500 mt-1">Manage and track your service requests at a glance.</p>
        </motion.div>
        <button className="px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center justify-center gap-2 active:scale-95">
          <Plus size={20} /> Submit New Request
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Status Dashboard */}
        <section className="lg:col-span-4 space-y-6">
          <div className="card p-8 bg-slate-900 text-white border-none shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <h2 className="text-lg font-black mb-6 flex items-center gap-2 uppercase tracking-widest text-emerald-400">
                <Clock size={20} /> Current Overview
              </h2>
              <div className="space-y-5">
                {[
                  { label: 'Pending', count: '01', color: 'bg-white/10' },
                  { label: 'In Progress', count: '01', color: 'bg-blue-500/20 text-blue-400' },
                  { label: 'Resolved', count: '12', color: 'bg-emerald-500/20 text-emerald-400' }
                ].map((s, i) => (
                  <div key={i} className={`flex items-center justify-between p-4 ${s.color} rounded-2xl backdrop-blur-md border border-white/5`}>
                    <span className="text-sm font-bold opacity-80">{s.label}</span>
                    <span className="text-2xl font-black">{s.count}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Satisfaction Rate</p>
                  <p className="text-sm font-bold text-emerald-400">98.4%</p>
                </div>
                <div className="mt-2 h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[98.4%]"></div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl group-hover:bg-emerald-500/20 transition-all duration-700"></div>
          </div>

          <div className="card p-8 space-y-6">
            <h3 className="font-black text-slate-900 uppercase tracking-widest text-xs">Helpful Resources</h3>
            <div className="space-y-4">
              <div className="group cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">Emergency Protocol</p>
                  <ChevronRight size={14} className="text-slate-300" />
                </div>
                <p className="text-xs text-slate-500">Immediate action for floods or fire</p>
              </div>
              <div className="group cursor-pointer">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">Staff Entry Policy</p>
                  <ChevronRight size={14} className="text-slate-300" />
                </div>
                <p className="text-xs text-slate-500">How we handle room inspections</p>
              </div>
            </div>
          </div>
        </section>

        {/* Requests Feed */}
        <section className="lg:col-span-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex p-1 bg-slate-100 rounded-2xl w-full sm:w-auto">
              {['all', 'pending', 'in-progress', 'resolved'].map((t) => (
                <button
                  key={t}
                  onClick={() => setFilter(t as any)}
                  className={`flex-1 sm:px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    filter === t ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {t.replace('-', ' ')}
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="popLayout">
            <motion.div 
              layout
              className="space-y-4"
            >
              {filteredRequests.map((req) => (
                <motion.div
                  key={req.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ y: -4 }}
                  className="card p-6 group cursor-pointer hover:border-emerald-500/30 transition-all border-l-4 border-l-transparent hover:border-l-emerald-500 shadow-sm"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-5">
                      <div className={`p-4 rounded-2xl shrink-0 transition-transform group-hover:scale-110 ${
                        req.status === 'resolved' ? 'bg-emerald-50 text-emerald-600' :
                        req.status === 'in-progress' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'
                      }`}>
                        {req.status === 'resolved' ? <CheckCircle2 size={28} /> : 
                         req.status === 'in-progress' ? <Clock size={28} /> : <AlertCircle size={28} />}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <span className={`text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-lg ${
                            req.priority === 'high' ? 'bg-red-50 text-red-600' :
                            req.priority === 'medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                          }`}>
                            {req.priority} Priority
                          </span>
                          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded-lg uppercase tracking-tight">
                            Room {req.roomNumber}
                          </span>
                          <span className="text-[10px] font-bold text-slate-400">{req.createdAt}</span>
                        </div>
                        <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors tracking-tight">{req.issue}</h3>
                        <p className="text-sm text-slate-500 font-medium line-clamp-1">Ticket ID: #{req.id} • Assigned to: Main Facilities Team</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:justify-end gap-6 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100">
                      <div className="text-left md:text-right">
                        <p className="text-xs font-black text-slate-900 uppercase tracking-widest capitalize">{req.status.replace('-', ' ')}</p>
                        <p className="text-[10px] font-bold text-slate-400">Updated 2h ago</p>
                      </div>
                      <div className="p-2 bg-slate-50 rounded-xl group-hover:bg-emerald-500 group-hover:text-white transition-all text-slate-400">
                        <ChevronRight size={20} />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
