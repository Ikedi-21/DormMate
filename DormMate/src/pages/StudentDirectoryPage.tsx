import React, { useState } from 'react';
import { Search, User, Mail, Phone, MapPin, Grid, List as ListIcon, Filter, ChevronRight, MessageSquare, BadgeCheck, MoreVertical, Building } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { User as UserType } from '../types';

export default function StudentDirectoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  
  const students: UserType[] = [
    { id: '1', name: 'Emma Watson', email: 'emma@uni.edu', role: 'student', roomNumber: 'B-204' },
    { id: '2', name: 'John Doe', email: 'john@uni.edu', role: 'student', roomNumber: 'A-102' },
    { id: '3', name: 'Sarah Miller', email: 'sarah@uni.edu', role: 'student', roomNumber: 'C-305' },
    { id: '4', name: 'Michael Chen', email: 'michael@uni.edu', role: 'student', roomNumber: 'D-112' },
    { id: '5', name: 'Sophia Lane', email: 'sophia@uni.edu', role: 'student', roomNumber: 'B-201' },
    { id: '6', name: 'David Park', email: 'david@uni.edu', role: 'student', roomNumber: 'A-108' },
  ];

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (s.roomNumber && s.roomNumber.toLowerCase().includes(searchTerm.toLowerCase())) ||
    s.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-1">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
        >
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Student Directory</h1>
          <p className="text-slate-500 mt-1 font-medium">Connect with residents and manage the community.</p>
        </motion.div>
        
        <div className="flex items-center gap-3">
          <div className="flex p-1 bg-white border border-slate-200 rounded-[1.25rem] shadow-sm">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <Grid size={18} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
            >
              <ListIcon size={18} />
            </button>
          </div>
          <button className="px-6 py-2.5 bg-slate-900 text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10 flex items-center gap-2 active:scale-95">
             Import Residents
          </button>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row items-center gap-4 px-1">
        <div className="relative flex-1 w-full">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-slate-400">
            <Search size={20} />
          </div>
          <input
            type="text"
            placeholder="Search by name, room, or email..."
            className="w-full pl-14 pr-6 py-4 bg-white border border-slate-200 rounded-[1.5rem] focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-slate-900 font-bold placeholder:font-medium placeholder:text-slate-400 shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
           <button className="flex-1 sm:flex-none px-6 py-4 bg-white border border-slate-200 rounded-[1.5rem] text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             <Building size={16} /> Block
           </button>
           <button className="flex-1 sm:flex-none px-6 py-4 bg-white border border-slate-200 rounded-[1.5rem] text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all flex items-center justify-center gap-2 shadow-sm">
             <Filter size={16} /> Status
           </button>
        </div>
      </div>

      <AnimatePresence mode="popLayout">
        {viewMode === 'grid' ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8"
          >
            {filteredStudents.map((student, idx) => (
              <motion.div
                key={student.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -8 }}
                className="card p-8 group relative overflow-hidden active:scale-95 transition-transform"
              >
                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="relative">
                    <div className="w-20 h-20 bg-gradient-to-br from-slate-50 to-slate-100 rounded-[2rem] flex items-center justify-center text-slate-300 group-hover:from-emerald-500 group-hover:to-emerald-600 group-hover:text-white transition-all duration-700 shadow-inner group-hover:rotate-6">
                      <User size={36} />
                    </div>
                    <motion.div 
                       initial={{ scale: 0 }}
                       animate={{ scale: 1 }}
                       className="absolute -bottom-1 -right-1 p-1 bg-white rounded-full shadow-lg"
                    >
                       <div className="w-5 h-5 bg-emerald-500 rounded-full border-[3px] border-white" />
                    </motion.div>
                  </div>
                  <button className="p-3.5 bg-slate-50 text-slate-400 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                    <MoreVertical size={20} />
                  </button>
                </div>

                <div className="space-y-5 relative z-10">
                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-2xl font-black text-slate-900 group-hover:text-emerald-600 transition-colors tracking-tight">{student.name}</h3>
                      <BadgeCheck size={18} className="text-blue-500" />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{student.roomNumber} • Residence Block A</p>
                  </div>

                  <div className="space-y-4 py-6 border-y border-slate-50">
                    <div className="flex items-center gap-4 text-slate-500 group-hover:translate-x-1 transition-transform">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 group-hover:border-emerald-100 transition-all"><Mail size={16} /></div>
                      <span className="text-sm font-bold text-slate-700 truncate">{student.email}</span>
                    </div>
                    <div className="flex items-center gap-4 text-slate-500 group-hover:translate-x-1 transition-transform delay-75">
                      <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-50 group-hover:text-emerald-500 group-hover:border-emerald-100 transition-all"><Phone size={16} /></div>
                      <span className="text-sm font-bold text-slate-700">+1 (555) {student.id}00-2491</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="flex -space-x-3">
                       {[1,2,3].map(i => (
                         <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                       ))}
                       <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-900 flex items-center justify-center text-[8px] font-black text-white">+8</div>
                    </div>
                    <button className="px-5 py-2.5 bg-slate-50 text-slate-900 rounded-xl text-xs font-black hover:bg-emerald-500 hover:text-white transition-all uppercase tracking-tight flex items-center gap-2">
                      View Profile <ChevronRight size={14} />
                    </button>
                  </div>
                </div>

                {/* Decorative background element */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-slate-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            layout
            className="space-y-4"
          >
            {filteredStudents.map((student, idx) => (
              <motion.div
                key={student.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="card p-5 hover:border-emerald-500/40 transition-all group flex items-center justify-between hover:translate-x-2 shadow-sm"
              >
                <div className="flex items-center gap-8">
                  <div className="w-14 h-14 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center text-slate-300 group-hover:bg-emerald-500 group-hover:text-white transition-all group-hover:rotate-6">
                    <User size={28} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-black text-slate-900 tracking-tight">{student.name}</h3>
                      <BadgeCheck size={14} className="text-blue-500" />
                    </div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{student.roomNumber} • Junior Semester</p>
                  </div>
                </div>
                <div className="flex items-center gap-12">
                  <div className="hidden lg:flex flex-col items-end gap-1">
                    <p className="text-xs font-black text-slate-900 flex items-center gap-2">
                       <Mail size={12} className="text-slate-300" />
                       {student.email}
                    </p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Resident Since 2023</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button className="p-2.5 text-slate-300 hover:text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all">
                       <MessageSquare size={18} />
                    </button>
                    <ChevronRight size={20} className="text-slate-200 group-hover:text-emerald-500 transition-all group-hover:translate-x-1" />
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

