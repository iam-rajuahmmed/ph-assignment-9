'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { 
  GraduationCap, 
  LayoutDashboard, 
  BookOpen, 
  Users, 
  PlusCircle, 
  ListOrdered, 
  CheckSquare, 
  DollarSign, 
  User as UserIcon, 
  LogOut, 
  Menu, 
  X, 
  Bookmark, 
  Sparkles, 
  ShieldCheck, 
  CreditCard,
  Layers,
  ChevronRight
} from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Student Links
  const studentLinks = [
    { name: 'Dashboard Overview', href: '/dashboard/student', icon: LayoutDashboard },
    { name: 'My Applications', href: '/dashboard/student/my-applications', icon: ListOrdered },
    { name: 'Saved Tuitions', href: '/dashboard/student/saved-tuitions', icon: Bookmark },
    { name: 'Update Profile', href: '/dashboard/profile', icon: UserIcon },
    { name: 'Pro Membership', href: '/pricing', icon: Sparkles },
  ];

  // Tutor Links
  const tutorLinks = [
    { name: 'Tutor Overview', href: '/dashboard/tutor', icon: LayoutDashboard },
    { name: 'Post a Tuition', href: '/dashboard/tutor/post-tuition', icon: PlusCircle },
    { name: 'My Tuitions (CRUD)', href: '/dashboard/tutor/my-tuitions', icon: Layers },
    { name: 'Manage Applicants', href: '/dashboard/tutor/applicants', icon: Users },
    { name: 'Update Profile', href: '/dashboard/profile', icon: UserIcon },
    { name: 'Pro Membership', href: '/pricing', icon: Sparkles },
  ];

  // Admin Links
  const adminLinks = [
    { name: 'Admin Overview', href: '/dashboard/admin', icon: LayoutDashboard },
    { name: 'User Management', href: '/dashboard/admin/users', icon: Users },
    { name: 'Tuition Approvals', href: '/dashboard/admin/tuitions', icon: CheckSquare },
    { name: 'Stripe Transactions', href: '/dashboard/admin/transactions', icon: DollarSign },
    { name: 'Update Profile', href: '/dashboard/profile', icon: UserIcon },
  ];

  const currentLinks = user?.role === 'admin' 
    ? adminLinks 
    : user?.role === 'tutor' 
    ? tutorLinks 
    : studentLinks;

  const isActive = (href: string) => {
    return pathname === href;
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900/60 transition-colors">
        
        {/* Mobile Top Bar */}
        <div className="lg:hidden flex items-center justify-between p-4 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <span className="text-sm font-extrabold text-slate-900 dark:text-white">
            MentorLagbe Dashboard
          </span>
          <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
            {user?.role}
          </span>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
          
          {/* Collapsible Sidebar */}
          <aside className={`
            fixed inset-y-0 left-0 z-40 w-72 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 p-6 flex flex-col justify-between transition-transform duration-300 lg:static lg:translate-x-0 lg:rounded-3xl lg:border lg:shadow-md lg:h-fit shrink-0
            ${sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
          `}>
            
            <div className="space-y-6">
              {/* User Profile Mini Summary */}
              <div className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 font-extrabold flex items-center justify-center text-sm border border-emerald-300 shrink-0">
                  {user?.image ? (
                    <img
                      src={user.image}
                      alt={user.name}
                      className="w-full h-full object-cover rounded-xl"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    user?.name?.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="flex-grow min-w-0">
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white truncate">
                    {user?.name}
                  </h4>
                  <p className="text-[10px] text-slate-400 truncate">
                    {user?.email}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[9px] font-bold uppercase px-2 py-0.2 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-300">
                      {user?.role}
                    </span>
                    {user?.plan === 'pro' && (
                      <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-300">
                        PRO ★
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation Items */}
              <nav className="space-y-1.5">
                {currentLinks.map((link) => {
                  const Icon = link.icon;
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                        active
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/25'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700/60 hover:text-slate-900 dark:hover:text-white'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{link.name}</span>
                      </div>
                      <ChevronRight className={`w-3.5 h-3.5 opacity-60 ${active ? 'opacity-100' : ''}`} />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-700/60 space-y-2">
              <Link
                href="/tuitions"
                className="flex items-center gap-2 text-xs font-semibold text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 p-2 rounded-xl transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                <span>Browse Tuitions</span>
              </Link>
              <button
                onClick={() => {
                  logout();
                  router.push('/');
                }}
                className="flex items-center gap-2 w-full text-xs font-bold text-rose-600 dark:text-rose-400 p-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign Out</span>
              </button>
            </div>

          </aside>

          {/* Main Dashboard Panel */}
          <main className="flex-grow min-w-0">
            {children}
          </main>

        </div>
      </div>
    </ProtectedRoute>
  );
}
