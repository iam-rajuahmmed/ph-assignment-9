'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';
import ConfirmModal from '@/components/ConfirmModal';
import { getAdminTuitions, updateTuitionApproval } from '@/lib/api';
import { Tuition } from '@/types';

export default function AdminTuitionsPage() {
  const { token } = useAuth();
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>('pending');
  const [searchTerm, setSearchTerm] = useState('');

  // Moderation Modal State
  const [activeModal, setActiveModal] = useState<{
    id: string;
    title: string;
    action: 'approved' | 'rejected';
  } | null>(null);
  const [updating, setUpdating] = useState(false);

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    loadTuitions();
  }, [token]);

  async function loadTuitions() {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getAdminTuitions(token);
      setTuitions(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load tuitions.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const handleConfirmAction = async () => {
    if (!activeModal || !token) return;
    try {
      setUpdating(true);
      await updateTuitionApproval(activeModal.id, activeModal.action, token);
      setTuitions((prev) =>
        prev.map((t) =>
          t._id === activeModal.id ? { ...t, approvalStatus: activeModal.action } : t
        )
      );
      showToast(`Tuition listing ${activeModal.action} successfully.`);
      setActiveModal(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to update approval status.', 'error');
    } finally {
      setUpdating(false);
    }
  };

  const filteredTuitions = tuitions.filter((t) => {
    const matchesStatus = filterStatus === 'all' || t.approvalStatus === filterStatus;
    const matchesSearch =
      (t.title || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.subject || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.tutorName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.location || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <ProtectedRoute allowedRoles={['admin']}>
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
              Tuition Moderation & Compliance
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Review incoming tuition proposals from verified tutors to maintain high academic quality.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 self-start sm:self-auto">
            {tuitions.filter((t) => t.approvalStatus === 'pending').length} Pending Review
          </span>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by title, subject, tutor..."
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

          {/* Status Filters */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl w-full md:w-auto overflow-x-auto">
            {['pending', 'approved', 'rejected', 'all'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                  filterStatus === st
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {st === 'pending'
                  ? `Pending (${tuitions.filter((t) => t.approvalStatus === 'pending').length})`
                  : st === 'approved'
                  ? `Approved (${tuitions.filter((t) => t.approvalStatus === 'approved').length})`
                  : st === 'rejected'
                  ? `Rejected (${tuitions.filter((t) => t.approvalStatus === 'rejected').length})`
                  : `All (${tuitions.length})`}
              </button>
            ))}
          </div>
        </div>

        {/* Tuitions Moderation Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-16 text-center">
              <LoadingSpinner size="lg" message="Loading tuitions..." />
            </div>
          ) : filteredTuitions.length === 0 ? (
            <div className="p-16 text-center">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No listings found</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                No tuitions match the current &quot;{filterStatus}&quot; filter criteria.
              </p>
              <button
                onClick={() => {
                  setFilterStatus('all');
                  setSearchTerm('');
                }}
                className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                Show All Tuitions
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Tuition Listing</th>
                    <th className="px-6 py-4">Tutor Profile</th>
                    <th className="px-6 py-4">Level & Mode</th>
                    <th className="px-6 py-4">Monthly Fee</th>
                    <th className="px-6 py-4">Approval Status</th>
                    <th className="px-6 py-4 text-right">Moderator Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredTuitions.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-6 py-4">
                        <Link
                          href={`/tuitions/${item._id}`}
                          className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 transition-colors block text-xs line-clamp-1 max-w-xs"
                        >
                          {item.title}
                        </Link>
                        <div className="text-[11px] text-slate-500">
                          {item.subject} • {item.location}
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="font-semibold text-slate-900 dark:text-slate-100 text-xs">
                          {item.tutorName}
                        </div>
                        <div className="text-[11px] text-slate-500">{item.tutorEmail}</div>
                      </td>

                      <td className="px-6 py-4 text-xs">
                        <div className="font-medium text-slate-800 dark:text-slate-200">{item.classLevel}</div>
                        <div className="text-slate-500 capitalize">{item.mode} • {item.daysPerWeek} days/wk</div>
                      </td>

                      <td className="px-6 py-4 text-xs font-bold text-slate-900 dark:text-white">
                        ৳{item.monthlyFee?.toLocaleString()}/mo
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        {item.approvalStatus === 'approved' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                            Approved
                          </span>
                        )}
                        {item.approvalStatus === 'pending' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
                            Pending Review
                          </span>
                        )}
                        {item.approvalStatus === 'rejected' && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60">
                            Rejected
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/tuitions/${item._id}`}
                            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                          >
                            Inspect
                          </Link>

                          {item.approvalStatus !== 'approved' && (
                            <button
                              onClick={() =>
                                setActiveModal({
                                  id: item._id,
                                  title: item.title,
                                  action: 'approved',
                                })
                              }
                              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all"
                            >
                              Approve
                            </button>
                          )}

                          {item.approvalStatus !== 'rejected' && (
                            <button
                              onClick={() =>
                                setActiveModal({
                                  id: item._id,
                                  title: item.title,
                                  action: 'rejected',
                                })
                              }
                              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-900 transition-all"
                            >
                              Reject
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Approval / Rejection Confirmation Modal */}
        <ConfirmModal
          isOpen={!!activeModal}
          title={activeModal?.action === 'approved' ? 'Approve Tuition Listing?' : 'Reject Tuition Listing?'}
          message={
            activeModal?.action === 'approved'
              ? `Are you sure you want to approve "${activeModal?.title}"? It will become visible on the public All Tuitions catalog.`
              : `Are you sure you want to reject "${activeModal?.title}"? It will be hidden from the public feed.`
          }
          confirmText={activeModal?.action === 'approved' ? 'Yes, Approve Listing' : 'Yes, Reject Listing'}
          cancelText="Cancel"
          confirmVariant={activeModal?.action === 'approved' ? 'primary' : 'danger'}
          isLoading={updating}
          onConfirm={handleConfirmAction}
          onCancel={() => setActiveModal(null)}
        />
      </div>
    </ProtectedRoute>
  );
}
