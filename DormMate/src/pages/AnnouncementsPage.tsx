import React from 'react';
import { Bell, Calendar, Search, Filter, Plus, MoreHorizontal, Clock, User, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Announcement } from '../types';

export default function AnnouncementsPage() {
  const [activeCategory, setActiveCategory] = React.useState('All Posts');
  
  const announcements: Announcement[] = [
    { id: '1', title: 'Power Outage Tomorrow', content: 'Scheduled maintenance from 2 PM to 4 PM in Block A. Please plan accordingly and keep refrigerators closed.', date: '2024-05-20', category: 'maintenance', author: 'Maintenance Team' },
    { id: '2', title: 'Summer Festival', content: 'Join us for the annual festival on the south campus lawn! Food, music, and games for everyone.', date: '2024-05-25', category: 'event', author: 'Events Committee' },
    { id: '3', title: 'New Laundry Policy', content: 'Please review the updated laundry room guidelines to ensure everyone has fair access to the machines.', date: '2024-05-21', category: 'general', author: 'Residence Life' },
    { id: '4', title: 'Water Main Repair', content: 'Water supply will be limited between 10 PM and midnight tonight for essential repairs.', date: '2024-05-18', category: 'maintenance', author: 'Facilities' },
  ];

  const filteredAnnouncements = announcements.filter(ann => {
    if (activeCategory === 'All Posts') return true;
    if (activeCategory === 'Events') return ann.category === 'event';
    return ann.category === activeCategory.toLowerCase();
  });

  return (
    <div className="space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Board & Events</h1>
          <p className="text-slate-500 mt-1">Stay updated with the latest news and campus events.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search posts..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 shadow-sm"
            />
          </div>
          <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 shadow-sm transition-all">
            <Filter size={20} />
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside className="lg:col-span-1 space-y-6">
          <div className="card p-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 px-1">Content Categories</h3>
            <nav className="space-y-2">
              {['All Posts', 'Maintenance', 'Events', 'General'].map((cat) => (
                <button 
                  key={cat} 
                  onClick={() => setActiveCategory(cat)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-sm font-bold transition-all ${
                    cat === activeCategory 
                      ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </div>

          <div className="card p-6 bg-slate-900 text-white border-none shadow-xl relative overflow-hidden group">
            <Calendar size={48} className="absolute -right-4 -top-4 opacity-10 group-hover:scale-125 transition-transform duration-700" />
            <h4 className="font-black text-xl mb-1 text-emerald-400">Summer Festival</h4>
            <p className="text-slate-400 text-xs mb-6 font-medium">Coming in 5 days!</p>
            <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-xl font-bold text-sm transition-all backdrop-blur-md">
              Save the Date
            </button>
          </div>
        </aside>

        <section className="lg:col-span-3 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredAnnouncements.map((ann, idx) => (
              <motion.div
                key={ann.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="card p-8 group hover:border-emerald-500/30 transition-all border-l-4 border-l-transparent hover:border-l-emerald-500"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-2xl transition-transform group-hover:scale-110 ${
                      ann.category === 'maintenance' ? 'bg-orange-50 text-orange-600' :
                      ann.category === 'event' ? 'bg-purple-50 text-purple-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {ann.category === 'maintenance' ? <Bell size={20} /> : <Calendar size={20} />}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">{ann.category}</p>
                      <p className="text-[10px] font-bold text-slate-500 flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-full w-fit">
                        <Clock size={10} /> {ann.date} • {ann.author}
                      </p>
                    </div>
                  </div>
                  <button className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-all">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
                
                <h2 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors tracking-tight">{ann.title}</h2>
                <p className="text-slate-600 leading-relaxed mb-6 font-medium">{ann.content}</p>
                
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
                    <span className="flex items-center gap-1.5 cursor-pointer hover:text-emerald-500 transition-colors">
                      <MessageSquare size={14}/> 12 Comments
                    </span>
                    <span className="flex items-center gap-1.5">
                      <User size={14}/> 84 Reads
                    </span>
                  </div>
                  <button className="px-4 py-2 bg-slate-50 text-slate-900 rounded-xl font-bold text-xs hover:bg-emerald-500 hover:text-white transition-all shadow-sm">
                    Read Expansion
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filteredAnnouncements.length === 0 && (
            <div className="py-20 text-center card p-12">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                <Search size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">No updates found</h3>
              <p className="text-sm text-slate-500">There are no announcements in the "{activeCategory}" category currently.</p>
              <button 
                onClick={() => setActiveCategory('All Posts')}
                className="mt-6 text-emerald-600 font-black text-sm uppercase tracking-widest"
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

