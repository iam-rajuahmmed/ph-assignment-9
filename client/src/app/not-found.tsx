'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { GraduationCap, Home, ArrowLeft, Search } from 'lucide-react';

export default function NotFound() {
  useEffect(() => {
    document.title = 'MentorLagbe | 404 - Page Not Found';
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 py-16 animate-in fade-in duration-300">
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-3xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shadow-lg border border-emerald-100 dark:border-emerald-900">
          <GraduationCap className="w-12 h-12" />
        </div>
        <span className="absolute -top-2 -right-2 px-3 py-1 rounded-full text-xs font-extrabold bg-rose-600 text-white shadow-md">
          404
        </span>
      </div>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
        Classroom or Tuition Not Found
      </h1>

      <p className="mt-3 text-base text-slate-600 dark:text-slate-300 max-w-md leading-relaxed">
        The tuition post, mentorship batch, or dashboard route you are looking for has been moved or does not exist.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all hover:scale-105"
        >
          <Home className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          href="/tuitions"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <Search className="w-4 h-4" />
          <span>Browse Tuitions</span>
        </Link>
      </div>
    </div>
  );
}
