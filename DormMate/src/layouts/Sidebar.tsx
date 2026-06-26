import React from 'react';
import { 
  Bell, 
  Map as MapIcon, 
  CheckSquare, 
  LayoutDashboard, 
  Users, 
  Wrench, 
  LogOut,
  Building2,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  UserCircle
} from 'lucide-react';
import { UserRole } from '../types';
import { motion } from 'motion/react';
import { NavLink, useNavigate } from 'react-router-dom';

interface SidebarProps {
  role: UserRole;
  setRole: (role: UserRole) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  onLogout: () => void;
}

export default function Sidebar({ role, setRole, isOpen, setIsOpen, onLogout }: SidebarProps) {
  const navigate = useNavigate();

  const studentMenu = [
    { id: 'dashboard', path: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'maintenance', path: '/maintenance', icon: Wrench, label: 'Maintenance' },
    { id: 'announcements', path: '/announcements', icon: Bell, label: 'Announcements' },
    { id: 'map', path: '/map', icon: MapIcon, label: 'Campus Map' },
    { id: 'profile', path: '/profile', icon: UserCircle, label: 'My Account' },
  ];

  const adminMenu = [
    { id: 'admin-dashboard', path: '/admin', icon: ShieldCheck, label: 'Admin Overview' },
    { id: 'students', path: '/admin/students', icon: Users, label: 'Student Directory' },
    { id: 'admin-requests', path: '/admin/requests', icon: Wrench, label: 'All Requests' },
    { id: 'admin-news', path: '/admin/news', icon: Bell, label: 'Post Update' },
  ];

  const currentMenu = role === 'student' ? studentMenu : adminMenu;

  return (
    <motion.aside 
      initial={false}
      animate={{ width: isOpen ? '280px' : '82px' }}
      className="bg-slate-900 text-slate-300 flex flex-col transition-all duration-300 ease-in-out border-r border-slate-800 h-full overflow-hidden shrink-0"
    >
      <div className="p-6 flex items-center justify-between">
        <div className={`flex items-center gap-3 overflow-hidden ${!isOpen && 'justify-center w-full'}`}>
          <div className="p-2 bg-emerald-500 rounded-xl text-slate-900 shrink-0">
            <Building2 size={24} />
          </div>
          {isOpen && (
            <span className="font-bold text-xl text-white tracking-tight whitespace-nowrap">
              DormMate
            </span>
          )}
        </div>
      </div>

      <nav className="flex-1 px-4 mt-4 space-y-2 overflow-y-auto">
        <div className={`text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-3 ${!isOpen && 'hidden'}`}>
          Main Navigation
        </div>
        {currentMenu.map((item) => (
          <NavLink
            key={item.id}
            to={item.path}
            className={({ isActive }) => `
              w-full flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 group
              ${isActive 
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                : 'hover:bg-slate-800 hover:text-white border border-transparent'}
            `}
          >
            <item.icon size={22} className="shrink-0" />
            {isOpen && <span className="font-bold text-sm whitespace-nowrap">{item.label}</span>}
          </NavLink>
        ))}

        <div className="pt-8">
          <div className={`text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-4 px-3 ${!isOpen && 'hidden'}`}>
            System Role
          </div>
          <button
            onClick={() => {
              const newRole = role === 'student' ? 'admin' : 'student';
              setRole(newRole);
              navigate(newRole === 'student' ? '/' : '/admin');
            }}
            className="w-full flex items-center gap-3 p-3.5 rounded-xl transition-all duration-200 hover:bg-slate-800 hover:text-white group border border-transparent"
          >
            <UserCircle size={22} className="text-slate-400 group-hover:text-amber-400 shrink-0" />
            {isOpen && (
              <div className="text-left overflow-hidden">
                <p className="font-bold text-sm whitespace-nowrap text-amber-400">Switch to {role === 'student' ? 'Admin' : 'Student'}</p>
                <p className="text-[10px] text-slate-500 whitespace-nowrap">Access restricted areas</p>
              </div>
            )}
          </button>
        </div>
      </nav>

      <div className="p-4 mt-auto border-t border-slate-800">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center gap-3 p-3.5 rounded-xl hover:bg-slate-800 transition-colors text-slate-400 hover:text-white group"
        >
          {isOpen ? <ChevronLeft size={22} className="shrink-0" /> : <ChevronRight size={22} className="mx-auto shrink-0" />}
          {isOpen && <span className="font-bold text-sm whitespace-nowrap">Collapse Menu</span>}
        </button>
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 p-3.5 mt-2 rounded-xl hover:bg-red-500/10 hover:text-red-400 transition-colors text-slate-400 group"
        >
          <LogOut size={22} className="shrink-0" />
          {isOpen && <span className="font-bold text-sm whitespace-nowrap">Sign Out</span>}
        </button>
      </div>
    </motion.aside>
  );
}
