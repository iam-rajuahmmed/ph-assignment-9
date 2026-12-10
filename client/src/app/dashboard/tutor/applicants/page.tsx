'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';
import ConfirmModal from '@/components/ConfirmModal';
import { getTutorApplicants, updateApplicationStatus } from '@/lib/api';
import { Application } from '@/types';

export default function TutorApplicantsPage() {
  const { token } = useAuth();
  const [applicants, setApplicants] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Decision Modal State
  const [activeModal, setActiveModal] = useState<{
    id: string;
    studentName: string;
    action: 'accepted' | 'rejected';
  } | null>(null);
  const [updating, setUpdating] = useState(false);

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    loadApplicants();
  }, [token]);

  async function loadApplicants() {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getTutorApplicants(token);
      setApplicants(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load applicants.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const handleConfirmDecision = async () => {
    if (!activeModal || !token) return;
    try {
      setUpdating(true);
      await updateApplicationStatus(activeModal.id, activeModal.action, token);
      setApplicants((prev) =>
        prev.map((app) =>
          app._id === activeModal.id ? { ...app, status: activeModal.action } : app
        )
      );
      showToast(
        `Application ${activeModal.action === 'accepted' ? 'accepted' : 'rejected'} successfully.`
      );
      setActiveModal(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to update application status.', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const filteredApplicants = applicants.filter((app) => {
    const matchesStatus = filterStatus === 'all' || app.status === filterStatus;
    const matchesSearch =
      (app.studentName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.studentEmail || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.tuitionTitle || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (app.tuitionSubject || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <ProtectedRoute allowedRoles={['tutor', 'admin']}>
      <div className="space-y-6 animate-fadeIn pb-12">
        {/* Toast Alert */}
        {toastMessage && (
          <div
            className={`fixed bottom-6 right-6 z-50 px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-3 text-sm font-semibold transition-all transform animate-bounce ${
              toastMessage.type === 'success'
                ? 'bg-emerald-600 text-white shadow-emerald-500/20'
                : 'bg-rose-600 text-white shadow-rose-500/20'
            }`}
          >
            {toastMessage.type === 'success' ? (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            )}
            <span>{toastMessage.text}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Student Applicants
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Review learner profiles, preferred schedules, and manage application acceptance.
            </p>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by student, tuition, subject..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <svg
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Status Tab Pills */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl w-full md:w-auto overflow-x-auto">
            {['all', 'pending', 'accepted', 'rejected'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                  filterStatus === st
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st === 'all' ? `All (${applicants.length})` : st}
              </button>
            ))}
          </div>
        </div>

        {/* Applicants Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-16 text-center">
              <LoadingSpinner size="lg" message="Loading applicants..." />
            </div>
          ) : filteredApplicants.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No applicants found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                Try modifying your search or filter options.
              </p>
              <button
                onClick={() => {
                  setFilterStatus('all');
                  setSearchTerm('');
                }}
                className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Student Profile</th>
                    <th className="px-6 py-4">Tuition Listing</th>
                    <th className="px-6 py-4">Requested Timing</th>
                    <th className="px-6 py-4">Student Note</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredApplicants.map((app) => (
                    <tr key={app._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-6 py-4">
                        <div className="font-bold text-slate-900 dark:text-white text-xs">
                          {app.studentName}
                        </div>
                        <div className="text-[11px] text-slate-500">{app.studentEmail}</div>
                        {app.studentPhone && (
                          <div className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                            📞 {app.studentPhone}
                          </div>
                        )}
                      </td>

                      <td className="px-6 py-4">
                        <Link
                          href={`/tuitions/${app.tuitionId}`}
                          className="font-bold text-slate-900 dark:text-slate-200 hover:text-indigo-600 transition-colors block text-xs line-clamp-1 max-w-xs"
                        >
                          {app.tuitionTitle}
                        </Link>
                        <div className="text-[11px] text-slate-500">{app.tuitionSubject}</div>
                      </td>

                      <td className="px-6 py-4 text-xs font-medium text-slate-800 dark:text-slate-300">
                        {app.preferredSchedule || 'Flexible timing'}
                      </td>

                      <td className="px-6 py-4 max-w-xs text-xs text-slate-600 dark:text-slate-400">
                        {app.studentNote ? (
                          <p className="line-clamp-2 italic">“{app.studentNote}”</p>
                        ) : (
                          <span className="text-slate-400 italic">No custom note</span>
                        )}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        {app.status === 'pending' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                            Awaiting Decision
                          </span>
                        )}
                        {app.status === 'accepted' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Accepted
                          </span>
                        )}
                        {app.status === 'rejected' && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                            Rejected
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        {app.status === 'pending' ? (
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() =>
                                setActiveModal({
                                  id: app._id,
                                  studentName: app.studentName,
                                  action: 'accepted',
                                })
                              }
                              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                            >
                              Accept
                            </button>
                            <button
                              onClick={() =>
                                setActiveModal({
                                  id: app._id,
                                  studentName: app.studentName,
                                  action: 'rejected',
                                })
                              }
                              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 transition-all"
                            >
                              Reject
                            </button>
                          </div>
                        ) : app.status === 'accepted' ? (
                          <a
                            href={`mailto:${app.studentEmail}?subject=MentorLagbe Tuition Follow-up: ${encodeURIComponent(
                              app.tuitionTitle
                            )}`}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 transition-colors inline-flex items-center gap-1.5"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            Email Student
                          </a>
                        ) : (
                          <span className="text-xs text-slate-400 italic">No further action</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Decision Confirmation Modal */}
        <ConfirmModal
          isOpen={!!activeModal}
          title={activeModal?.action === 'accepted' ? 'Accept Student Application?' : 'Reject Application?'}
          message={
            activeModal?.action === 'accepted'
              ? `Are you sure you want to accept ${activeModal?.studentName}'s application? They will be notified and can reach out to initiate classes.`
              : `Are you sure you want to decline ${activeModal?.studentName}'s application?`
          }
          confirmText={activeModal?.action === 'accepted' ? 'Yes, Accept' : 'Yes, Reject'}
          cancelText="Cancel"
          confirmVariant={activeModal?.action === 'accepted' ? 'primary' : 'danger'}
          isLoading={updating}
          onConfirm={handleConfirmDecision}
          onCancel={() => setActiveModal(null)}
        />
      </div>
    </ProtectedRoute>
  );
}
