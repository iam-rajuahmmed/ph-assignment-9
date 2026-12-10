'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import LoadingSpinner from '@/components/LoadingSpinner';
import ConfirmModal from '@/components/ConfirmModal';
import EditUserModal from '@/components/EditUserModal';
import { getAdminUsers, updateUserRole, updateAdminUser, deleteAdminUser } from '@/lib/api';
import { User } from '@/types';

export default function AdminUsersPage() {
  const { token, user: currentUser } = useAuth();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');

  // Role Change Confirmation Modal State
  const [confirmModalData, setConfirmModalData] = useState<{
    user: User;
    newRole: 'student' | 'tutor' | 'admin';
  } | null>(null);
  const [updatingRole, setUpdatingRole] = useState(false);

  // Edit User Modal State
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Delete User Confirmation Modal State
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const [deleting, setDeleting] = useState(false);

  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    loadUsers();
  }, [token]);

  async function loadUsers() {
    if (!token) return;
    try {
      setLoading(true);
      const data = await getAdminUsers(token);
      setUsers(data);
    } catch (err: any) {
      showToast(err.message || 'Failed to load user directory.', 'error');
    } finally {
      setLoading(false);
    }
  }

  const handleRoleSelectChange = (targetUser: User, newRole: string) => {
    if (newRole === targetUser.role) return;
    setConfirmModalData({
      user: targetUser,
      newRole: newRole as 'student' | 'tutor' | 'admin',
    });
  };

  const handleConfirmRoleChange = async () => {
    if (!confirmModalData || !token) return;
    try {
      setUpdatingRole(true);
      await updateUserRole(confirmModalData.user._id, confirmModalData.newRole, token);
      setUsers((prev) =>
        prev.map((u) =>
          u._id === confirmModalData.user._id ? { ...u, role: confirmModalData.newRole } : u
        )
      );
      showToast(
        `Updated ${confirmModalData.user.name}'s role to ${confirmModalData.newRole.toUpperCase()}.`
      );
      setConfirmModalData(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to update user role.', 'error');
    } finally {
      setUpdatingRole(false);
    }
  };

  // Edit User Handler
  const handleOpenEdit = (user: User) => {
    setEditingUser(user);
  };

  const handleSaveEdit = async (id: string, updatedData: Partial<User>) => {
    if (!token) return;
    try {
      setSavingEdit(true);
      const res = await updateAdminUser(id, updatedData, token);
      setUsers((prev) =>
        prev.map((u) => (u._id === id ? { ...u, ...updatedData } : u))
      );
      setEditingUser(null);
      showToast(res.message || 'User account updated successfully!');
    } catch (err: any) {
      showToast(err.message || 'Failed to update user.', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  // Delete User Handler
  const handleOpenDelete = (user: User) => {
    if (user.email === currentUser?.email) {
      showToast('You cannot delete your own logged-in administrator account.', 'error');
      return;
    }
    setDeletingUser(user);
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser || !token) return;
    try {
      setDeleting(true);
      await deleteAdminUser(deletingUser._id, token);
      setUsers((prev) => prev.filter((u) => u._id !== deletingUser._id));
      showToast(`User ${deletingUser.name} has been removed from the platform.`);
      setDeletingUser(null);
    } catch (err: any) {
      showToast(err.message || 'Failed to delete user.', 'error');
    } finally {
      setDeleting(false);
    }
  };

  const filteredUsers = users.filter((u) => {
    const matchesRole = filterRole === 'all' || u.role === filterRole;
    const matchesSearch =
      (u.name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (u.email || '').toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRole && matchesSearch;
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
              User Directory & Account Management
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Manage platform members, edit user credentials, assign roles, and handle account deletions.
            </p>
          </div>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 self-start sm:self-auto">
            {users.length} Total Registered Accounts
          </span>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Search by name or email address..."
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

          {/* Role Filters */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl w-full md:w-auto overflow-x-auto">
            {['all', 'student', 'tutor', 'admin'].map((role) => (
              <button
                key={role}
                onClick={() => setFilterRole(role)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize whitespace-nowrap transition-all ${
                  filterRole === role
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {role === 'all' ? `All (${users.length})` : `${role}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Users Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm overflow-hidden">
          {loading ? (
            <div className="p-16 text-center">
              <LoadingSpinner size="lg" message="Loading users directory..." />
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className="p-16 text-center">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">No users match criteria</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mt-1 mb-4">
                Try refining your search keyword or selecting a different role filter.
              </p>
              <button
                onClick={() => {
                  setFilterRole('all');
                  setSearchTerm('');
                }}
                className="px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-xl text-xs font-semibold"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/50 text-xs uppercase font-semibold text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-slate-800">
                  <tr>
                    <th className="px-6 py-4">User</th>
                    <th className="px-6 py-4">Contact</th>
                    <th className="px-6 py-4">Active Role</th>
                    <th className="px-6 py-4">Plan Status</th>
                    <th className="px-6 py-4">Registered Date</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredUsers.map((u) => {
                    const isSelf = u.email === currentUser?.email;
                    return (
                      <tr key={u._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="relative w-10 h-10 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0">
                              <Image
                                src={u.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(u.name)}`}
                                alt={u.name}
                                fill
                                sizes="40px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 dark:text-white text-xs flex items-center gap-1.5">
                                {u.name}
                                {isSelf && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                    You
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500">{u.email}</div>
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-xs">
                          {u.phone ? (
                            <span className="text-slate-700 dark:text-slate-300 font-medium">{u.phone}</span>
                          ) : (
                            <span className="text-slate-400 italic">No phone provided</span>
                          )}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          {u.role === 'admin' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800/60">
                              Admin
                            </span>
                          )}
                          {u.role === 'tutor' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60">
                              Tutor
                            </span>
                          )}
                          {u.role === 'student' && (
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              Student
                            </span>
                          )}
                        </td>

                        <td className="px-6 py-4 whitespace-nowrap">
                          {u.plan === 'pro' ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-slate-950 shadow-sm">
                              <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                              </svg>
                              Pro Member
                            </span>
                          ) : (
                            <span className="text-xs text-slate-500 font-medium">Free Tier</span>
                          )}
                        </td>

                        <td className="px-6 py-4 text-xs text-slate-500 whitespace-nowrap">
                          {new Date(u.createdAt).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </td>

                        <td className="px-6 py-4 text-right whitespace-nowrap">
                          <div className="flex items-center justify-end gap-2">
                            {/* Role Select */}
                            {isSelf ? (
                              <span className="text-xs text-slate-400 italic mr-1">Admin</span>
                            ) : (
                              <select
                                value={u.role}
                                onChange={(e) => handleRoleSelectChange(u, e.target.value)}
                                className="px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                              >
                                <option value="student">Student</option>
                                <option value="tutor">Tutor</option>
                                <option value="admin">Administrator</option>
                              </select>
                            )}

                            {/* Edit Button */}
                            <button
                              onClick={() => handleOpenEdit(u)}
                              className="p-1.5 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 transition-colors border border-indigo-200 dark:border-indigo-800/60"
                              title="Edit User Details"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>

                            {/* Delete Button */}
                            <button
                              disabled={isSelf}
                              onClick={() => handleOpenDelete(u)}
                              className={`p-1.5 rounded-xl transition-colors border ${
                                isSelf
                                  ? 'opacity-30 cursor-not-allowed border-slate-200 dark:border-slate-800 text-slate-400'
                                  : 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 border-rose-200 dark:border-rose-900/60'
                              }`}
                              title={isSelf ? 'Cannot delete own account' : 'Delete User'}
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Edit User Modal */}
        <EditUserModal
          isOpen={!!editingUser}
          user={editingUser}
          isLoading={savingEdit}
          onClose={() => setEditingUser(null)}
          onSave={handleSaveEdit}
        />

        {/* Role Change Confirmation Modal */}
        <ConfirmModal
          isOpen={!!confirmModalData}
          title="Change User System Role?"
          message={`Are you sure you want to change ${confirmModalData?.user.name}'s role from ${confirmModalData?.user.role?.toUpperCase()} to ${confirmModalData?.newRole?.toUpperCase()}? This will immediately alter their dashboard navigation and permissions.`}
          confirmText="Yes, Update Role"
          cancelText="Cancel"
          confirmVariant={confirmModalData?.newRole === 'admin' ? 'warning' : 'primary'}
          isLoading={updatingRole}
          onConfirm={handleConfirmRoleChange}
          onCancel={() => setConfirmModalData(null)}
        />

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={!!deletingUser}
          title="Delete User Account?"
          message={`Are you sure you want to permanently delete "${deletingUser?.name}" (${deletingUser?.email})? This action will remove their profile and cannot be undone.`}
          confirmText="Yes, Delete User"
          cancelText="Cancel"
          confirmVariant="danger"
          isLoading={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeletingUser(null)}
        />
      </div>
    </ProtectedRoute>
  );
}
