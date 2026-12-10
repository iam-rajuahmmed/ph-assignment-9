'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';
import ConfirmModal from '@/components/ConfirmModal';
import EditTuitionModal from '@/components/EditTuitionModal';
import { getTutorTuitions, updateTuition, deleteTuition } from '@/lib/api';
import { Tuition } from '@/types';

export default function MyTuitionsPage() {
  const { token, user } = useAuth();
  const [tuitions, setTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);

  // Edit Modal State
  const [editingTuition, setEditingTuition] = useState<Tuition | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete Modal State
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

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
      const data = await getTutorTuitions(token);
      setTuitions(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to fetch tuitions.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const handleOpenEdit = (tuition: Tuition) => {
    setEditingTuition(tuition);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (id: string, updatedData: Partial<Tuition>) => {
    if (!token) return;
    try {
      setSavingEdit(true);
      const res = await updateTuition(id, updatedData, token);
      setTuitions((prev) =>
        prev.map((t) => (t._id === id ? { ...t, ...updatedData } : t))
      );
      setIsEditModalOpen(false);
      setEditingTuition(null);
      showToast(res.message || 'Tuition updated successfully!');
    } catch (err: any) {
      showToast(err.message || 'Failed to update tuition.', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleOpenDelete = (id: string) => {
    setDeletingId(id);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingId || !token) return;
    try {
      setDeleting(true);
      await deleteTuition(deletingId, token);
      setTuitions((prev) => prev.filter((t) => t._id !== deletingId));
      setIsDeleteModalOpen(false);
      setDeletingId(null);
      showToast('Tuition listing deleted successfully.');
    } catch (err: any) {
      showToast(err.message || 'Failed to delete tuition.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const isPro = user?.plan === 'pro';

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
              My Tuition Listings
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage your published tuition listings, monitor approval statuses, and edit posts.
            </p>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {!isPro && tuitions.length >= 2 ? (
              <Link
                href="/pricing"
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-sm transition-all"
              >
                Upgrade to Pro (2/2 Used)
              </Link>
            ) : (
              <Link
                href="/dashboard/tutor/post-tuition"
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-xl shadow-md shadow-indigo-500/20 transition-all flex items-center gap-1.5"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Post New Tuition
              </Link>
            )}
          </div>
        </div>

        {/* Listings Table / Container */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-16 text-center">
              <LoadingSpinner size="lg" message="Loading your tuition listings..." />
            </div>
          ) : tuitions.length === 0 ? (
            <div className="p-16 text-center">
              <div className="w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-800 mx-auto flex items-center justify-center text-slate-400 mb-4">
                <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No tuitions posted yet</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-6">
                Start sharing your knowledge! Create your first tuition listing to start receiving student requests.
              </p>
              <Link
                href="/dashboard/tutor/post-tuition"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all active:scale-95"
              >
                Create Tuition Listing
              </Link>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Tuition / Subject</th>
                    <th className="px-6 py-4">Level & Mode</th>
                    <th className="px-6 py-4">Monthly Fee</th>
                    <th className="px-6 py-4">Admin Status</th>
                    <th className="px-6 py-4">Availability</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {tuitions.map((item) => (
                    <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                      <td className="px-6 py-4">
                        <Link
                          href={`/tuitions/${item._id}`}
                          className="font-bold text-slate-900 dark:text-white hover:text-indigo-600 transition-colors block text-sm max-w-xs truncate"
                        >
                          {item.title}
                        </Link>
                        <div className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold mt-0.5">
                          {item.subject} • <span className="text-slate-500 font-normal">{item.location}</span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-xs">
                        <div className="font-semibold text-slate-800 dark:text-slate-200">
                          {item.classLevel}
                        </div>
                        <div className="text-slate-500 capitalize">{item.mode} • {item.daysPerWeek} days/wk</div>
                      </td>

                      <td className="px-6 py-4 text-xs font-bold text-slate-900 dark:text-white">
                        ৳{item.monthlyFee?.toLocaleString()}/mo
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        {item.approvalStatus === 'approved' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Approved
                          </span>
                        )}
                        {item.approvalStatus === 'pending' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                            Under Moderation
                          </span>
                        )}
                        {item.approvalStatus === 'rejected' && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-50 dark:bg-rose-950/50 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-800/60">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                            Rejected
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.status === 'active'
                              ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-400 border border-sky-200 dark:border-sky-800/60'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                          }`}
                        >
                          {item.status === 'active' ? 'Open' : 'Closed'}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/tuitions/${item._id}`}
                            className="p-2 rounded-xl text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                            title="View Listing"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </Link>

                          <button
                            onClick={() => handleOpenEdit(item)}
                            className="p-2 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors"
                            title="Edit Listing"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>

                          <button
                            onClick={() => handleOpenDelete(item._id)}
                            className="p-2 rounded-xl text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors"
                            title="Delete Listing"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Edit Modal */}
        <EditTuitionModal
          isOpen={isEditModalOpen}
          tuition={editingTuition}
          isLoading={savingEdit}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingTuition(null);
          }}
          onSave={handleSaveEdit}
        />

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={isDeleteModalOpen}
          title="Delete Tuition Listing?"
          message="Are you sure you want to permanently delete this tuition post? Any pending student applications associated with it may be closed."
          confirmText="Yes, Delete"
          cancelText="Keep Listing"
          confirmVariant="danger"
          isLoading={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => {
            setIsDeleteModalOpen(false);
            setDeletingId(null);
          }}
        />
      </div>
    </ProtectedRoute>
  );
}
