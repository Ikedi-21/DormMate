import React, { useState } from 'react';
import { 
  Users, 
  Wrench, 
  TrendingUp, 
  AlertCircle, 
  MoreHorizontal, 
  CheckCircle2, 
  Clock,
  Filter,
  Search,
  Plus
} from 'lucide-react';
import { MaintenanceRequest } from '../types';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [requests] = useState<MaintenanceRequest[]>([
    { id: '1', studentName: 'Emma Watson', roomNumber: 'B-204', issue: 'Leaking faucet in bathroom', status: 'pending', priority: 'medium', createdAt: '2024-05-19' },
    { id: '2', studentName: 'John Doe', roomNumber: 'A-102', issue: 'Electrical outlet not working', status: 'in-progress', priority: 'high', createdAt: '2024-05-20' },
    { id: '3', studentName: 'Sarah Miller', roomNumber: 'C-305', issue: 'Broken window latch', status: 'resolved', priority: 'low', createdAt: '2024-05-18' },
    { id: '4', studentName: 'Michael Chen', roomNumber: 'D-112', issue: 'AC unit making loud noise', status: 'pending', priority: 'high', createdAt: '2024-05-20' },
  ]);

  const stats = [
    { label: 'Total Students', value: '482', change: '+12%', icon: Users, color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Requests', value: '14', change: '-2', icon: Wrench, color: 'bg-orange-50 text-orange-600' },
    { label: 'Occupancy Rate', value: '96%', change: '+0.4%', icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Pending Apps', value: '31', change: 'New', icon: AlertCircle, color: 'bg-purple-50 text-purple-600' },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage dormitory operations and student requests.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2">
            <Filter size={16} /> Filters
          </button>
          <button 
            onClick={() => navigate('/admin/news')}
            className="px-4 py-2 bg-emerald-500 text-slate-900 rounded-xl text-sm font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/10 flex items-center gap-2"
          >
            <Plus size={16} /> Post Announcement
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl ${stat.color}`}>
                <stat.icon size={24} />
              </div>
              <span className={`text-xs font-bold px-2 py-1 rounded-lg ${
                stat.change.startsWith('+') ? 'bg-emerald-100 text-emerald-700' : 
                stat.change.startsWith('-') ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Maintenance Requests Table */}
      <section className="card p-0 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-zinc-50/50">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Wrench size={18} className="text-emerald-500" />
            Maintenance Requests
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="Search requests..." 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">Student & Room</th>
                <th className="px-6 py-4">Issue Description</th>
                <th className="px-6 py-4">Priority</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <p className="font-bold text-slate-900">{req.studentName}</p>
                    <p className="text-xs text-slate-500 font-medium">{req.roomNumber}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-600 truncate max-w-xs">{req.issue}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded-lg ${
                      req.priority === 'high' ? 'bg-red-50 text-red-600' :
                      req.priority === 'medium' ? 'bg-orange-50 text-orange-600' : 'bg-green-50 text-green-600'
                    }`}>
                      {req.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                       {req.status === 'resolved' ? (
                         <CheckCircle2 size={16} className="text-emerald-500" />
                       ) : req.status === 'in-progress' ? (
                         <Clock size={16} className="text-blue-500 animate-pulse" />
                       ) : (
                         <AlertCircle size={16} className="text-orange-500" />
                       )}
                       <span className="text-sm font-medium capitalize text-slate-700">{req.status.replace('-', ' ')}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-medium">{req.createdAt}</td>
                  <td className="px-6 py-4 text-center">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-center">
          <button 
            onClick={() => navigate('/admin/requests')}
            className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
          >
            View all 124 requests
          </button>
        </div>
      </section>
    </div>
  );
}
