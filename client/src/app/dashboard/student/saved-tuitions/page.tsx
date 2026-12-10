'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';
import TuitionCard from '@/components/TuitionCard';
import { getSavedTuitions } from '@/lib/api';
import { Tuition } from '@/types';

export default function SavedTuitionsPage() {
  const { user, token } = useAuth();
  const [savedTuitions, setSavedTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    loadSavedTuitions();
  }, [token]);

  async function loadSavedTuitions() {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getSavedTuitions(token);
      setSavedTuitions(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load saved tuitions.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const handleBookmarkToggle = (tuitionId: string) => {
    // Refresh or filter out if toggled off
    setSavedTuitions((prev) => prev.filter((t) => t._id !== tuitionId));
    showToast('Tuition removed from bookmarks.', 'success');
  };

  return (
    <ProtectedRoute allowedRoles={['student', 'admin']}>
      <div className="space-y-6 animate-fadeIn">
        {/* Toast Alert */}
        {toastMessage && (
          <div
            className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-semibold transition-all transform animate-bounce ${
              toastMessage.type === 'success'
                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                : 'bg-rose-600 text-white shadow-rose-500/20'
            }`}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{toastMessage.text}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Saved / Bookmarked Tuitions
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Keep track of tuitions you are interested in applying to later.
            </p>
          </div>

          {user?.plan !== 'pro' ? (
            <div className="flex items-center gap-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 px-4 py-2 rounded-2xl">
              <div className="text-xs">
                <span className="font-bold text-amber-900 dark:text-amber-200">
                  {savedTuitions.length} / 5
                </span>
                <span className="text-amber-700 dark:text-amber-400 ml-1">bookmarks used</span>
              </div>
              <Link
                href="/pricing"
                className="text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Upgrade to Pro
              </Link>
            </div>
          ) : (
            <span className="px-3 py-1.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950 inline-flex items-center gap-1.5 shadow-sm self-start sm:self-auto">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Unlimited Bookmarks Active
            </span>
          )}
        </div>

        {/* Content */}
        {loading ? (
          <div className="p-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <LoadingSpinner size="lg" message="Loading your saved tuitions..." />
          </div>
        ) : savedTuitions.length === 0 ? (
          <div className="p-16 text-center bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400 mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">No saved tuitions yet</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
              Bookmark tuition posts while browsing to easily compare mentors and return to them anytime.
            </p>
            <Link
              href="/tuitions"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all active:scale-95"
            >
              Explore All Tuitions
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTuitions.map((tuition) => (
              <TuitionCard
                key={tuition._id}
                tuition={tuition}
                onBookmarkChanged={() => handleBookmarkToggle(tuition._id)}
              />
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
