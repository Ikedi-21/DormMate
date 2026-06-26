import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Building, Camera, Shield, Bell, Lock, Save, ChevronRight } from 'lucide-react';
import { User as UserType } from '../types';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState<UserType>({
    id: '1',
    name: 'Alex Johnson',
    email: 'alex.j@stanford.edu',
    role: 'student',
    roomNumber: 'B-204',
    avatar: ''
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Account Settings</h1>
          <p className="text-slate-500 mt-1">Manage your digital identity and campus preferences.</p>
        </div>
        {!isEditing && (
          <button 
            onClick={() => setIsEditing(true)}
            className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl font-bold text-sm text-slate-900 hover:bg-slate-50 transition-all flex items-center gap-2"
          >
            Edit Profile
          </button>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Column: Avatar & Basic Info */}
        <section className="md:col-span-1 space-y-6">
          <div className="card p-8 flex flex-col items-center text-center">
            <div className="relative group mb-6">
              <div className="w-32 h-32 rounded-[2.5rem] bg-slate-900 text-emerald-400 flex items-center justify-center text-4xl font-black shadow-xl shadow-slate-900/10 overflow-hidden border-4 border-white">
                {user.name.charAt(0)}
              </div>
              <button className="absolute bottom-0 right-0 p-2.5 bg-emerald-500 text-slate-900 rounded-2xl border-4 border-white shadow-lg hover:scale-110 transition-transform">
                <Camera size={18} />
              </button>
            </div>
            <h2 className="text-xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-sm font-bold text-emerald-600 uppercase tracking-widest mt-1">{user.role}</p>
            <div className="mt-6 w-full pt-6 border-t border-slate-100 flex justify-center gap-6">
              <div className="text-center">
                <p className="text-lg font-black text-slate-900">14</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Requests</p>
              </div>
              <div className="w-px h-8 bg-slate-100"></div>
              <div className="text-center">
                <p className="text-lg font-black text-slate-900">03</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Awards</p>
              </div>
            </div>
          </div>

          <div className="card p-6 space-y-4">
            <h3 className="font-bold text-slate-900 flex items-center gap-2 text-sm uppercase tracking-widest">
              <Shield size={16} className="text-emerald-500" />
              Security Status
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">2FA Status</span>
                <span className="font-bold text-red-500">Disabled</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Last Login</span>
                <span className="font-bold text-slate-700">2h ago</span>
              </div>
            </div>
            <button className="w-full py-2 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">
              Manage Security
            </button>
          </div>
        </section>

        {/* Right Column: Detailed Info Form */}
        <section className="md:col-span-2">
          <motion.form 
            layout
            onSubmit={handleSave}
            className="card p-8 space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <User size={14} /> Full Name
                </label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={user.name}
                  onChange={(e) => setUser({...user, name: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 disabled:opacity-60 transition-all font-bold text-slate-800"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Building size={14} /> Room Number
                </label>
                <input 
                  type="text" 
                  disabled={!isEditing}
                  value={user.roomNumber}
                  onChange={(e) => setUser({...user, roomNumber: e.target.value})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 disabled:opacity-60 transition-all font-bold text-slate-800"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Mail size={14} /> University Email
              </label>
              <input 
                type="email" 
                disabled={!isEditing}
                value={user.email}
                onChange={(e) => setUser({...user, email: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 disabled:opacity-60 transition-all font-bold text-slate-800"
              />
            </div>

            <div className="pt-6 border-t border-slate-100">
               <h3 className="font-bold text-slate-900 mb-6 flex items-center gap-2">
                 <Bell size={18} className="text-emerald-500" />
                 Notification Preferences
               </h3>
               <div className="space-y-4">
                 {[
                   { label: 'Maintenance Updates', desc: 'Get notified when your request status changes' },
                   { label: 'Campus Announcements', desc: 'Stay updated with important dormitory news' },
                   { label: 'Direct Messages', desc: 'Notifications for peer-to-peer communication' }
                 ].map((pref, idx) => (
                   <div key={idx} className="flex items-center justify-between group p-3 hover:bg-slate-50 rounded-2xl transition-all">
                     <div>
                       <p className="font-bold text-slate-800 text-sm">{pref.label}</p>
                       <p className="text-xs text-slate-500">{pref.desc}</p>
                     </div>
                     <div className="w-12 h-6 bg-emerald-500 rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            {isEditing && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-4 pt-8"
              >
                <button 
                  type="submit"
                  className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20"
                >
                  <Save size={18} /> Save Changes
                </button>
                <button 
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-8 py-3 bg-white border border-slate-200 text-slate-500 rounded-2xl font-bold hover:bg-slate-100 transition-all"
                >
                  Cancel
                </button>
              </motion.div>
            )}
          </motion.form>
          
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="card p-6 bg-slate-900 text-white border-none group cursor-pointer overflow-hidden relative">
              <div className="relative z-10">
                <h4 className="font-bold mb-1">Need help?</h4>
                <p className="text-xs text-slate-400">View our comprehensive campus guide.</p>
                <div className="mt-4 flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
                  Read Guides <ChevronRight size={14} />
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>
            <div className="card p-6 bg-emerald-50 text-emerald-800 border-emerald-100 group cursor-pointer overflow-hidden relative">
              <div className="relative z-10">
                <h4 className="font-bold mb-1 font-mono text-emerald-900">Privacy Mode</h4>
                <p className="text-xs text-emerald-600">Hide your room number from directory.</p>
                <div className="mt-4 flex items-center gap-2 text-emerald-700 text-xs font-bold uppercase tracking-widest">
                   Settings <Lock size={14} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
