'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { createTuition, getTutorTuitions, uploadImageToImgBB } from '@/lib/api';

export default function PostTuitionPage() {
  const router = useRouter();
  const { user, token } = useAuth();

  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    classLevel: '',
    mode: 'both',
    location: '',
    monthlyFee: 5000,
    daysPerWeek: 3,
    description: '',
    image: '',
  });

  const [tutorTuitionCount, setTutorTuitionCount] = useState<number>(0);
  const [checkingCount, setCheckingCount] = useState<boolean>(true);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 4000);
  };

  useEffect(() => {
    async function checkLimits() {
      if (!token) return;
      try {
        setCheckingCount(true);
        const list = await getTutorTuitions(token);
        setTutorTuitionCount(list.length);
      } catch (err) {
        console.error('Failed to check existing tutor posts:', err);
      } finally {
        setCheckingCount(false);
      }
    }
    checkLimits();
  }, [token]);

  const isFreePlan = user?.plan !== 'pro';
  const hasReachedLimit = isFreePlan && tutorTuitionCount >= 2;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingImage(true);
      setErrorMessage('');
      const url = await uploadImageToImgBB(file);
      setFormData((prev) => ({ ...prev, image: url }));
      showToast('Image uploaded successfully via ImgBB!', 'success');
    } catch (err: any) {
      setErrorMessage(err.message || 'Image upload failed. You can paste an image URL directly instead.');
      showToast('Image upload failed. You can paste an image URL.', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;

    if (hasReachedLimit) {
      setErrorMessage('Free plan allows a maximum of 2 tuition listings. Please upgrade to Pro.');
      return;
    }

    if (!formData.title || !formData.subject || !formData.classLevel || !formData.location) {
      setErrorMessage('Please fill in all mandatory fields.');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMessage('');
      await createTuition(
        {
          ...formData,
          mode: formData.mode as 'online' | 'offline' | 'both',
          monthlyFee: Number(formData.monthlyFee),
          daysPerWeek: Number(formData.daysPerWeek),
        },
        token
      );
      showToast('Tuition created successfully! It is now pending admin review.', 'success');
      setTimeout(() => {
        router.push('/dashboard/tutor/my-tuitions');
      }, 1500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to create tuition post.');
      showToast(err.message || 'Failed to create tuition post.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={['tutor', 'admin']}>
      <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-12">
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
              Create New Tuition Listing
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Provide comprehensive details to attract motivated students and learners.
            </p>
          </div>
          <Link
            href="/dashboard/tutor/my-tuitions"
            className="self-start sm:self-auto text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            Back to My Tuitions
          </Link>
        </div>

        {/* Free Plan 2-post Limit Alert */}
        {!checkingCount && hasReachedLimit && (
          <div className="p-6 rounded-3xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 font-bold">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Free Plan Limit Reached (2 / 2 Posts)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">
                  Free Tutors can post a maximum of 2 tuitions. Upgrade to Tutor Pro for unlimited posts, verified badge, and priority student applications.
                </p>
              </div>
            </div>
            <Link
              href="/pricing"
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs rounded-xl shadow-md transition-all whitespace-nowrap"
            >
              Upgrade to Pro ($15)
            </Link>
          </div>
        )}

        {/* Form Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm">
          {errorMessage && (
            <div className="mb-6 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-sm">
              {errorMessage}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Tutor Info Read-only */}
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-800 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center">
                  {user?.name?.charAt(0) || 'T'}
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {user?.name} (You)
                  </div>
                  <div className="text-[11px] text-slate-500">{user?.email}</div>
                </div>
              </div>
              <span className="text-xs text-slate-500 dark:text-slate-400 italic">
                Tutor identity is automatically associated with this post
              </span>
            </div>

            {/* Tuition Title */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Tuition Title *
              </label>
              <input
                type="text"
                required
                disabled={hasReachedLimit}
                placeholder="e.g. Master HSC Physics & Vector Mechanics with Comprehensive Notes"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
              />
            </div>

            {/* Subject and Class Level */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Academic Subject *
                </label>
                <select
                  required
                  disabled={hasReachedLimit}
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                >
                  <option value="">Select Subject</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Physics">Physics</option>
                  <option value="Chemistry">Chemistry</option>
                  <option value="Biology">Biology</option>
                  <option value="English">English</option>
                  <option value="Bangla">Bangla</option>
                  <option value="ICT / Computer Science">ICT / Computer Science</option>
                  <option value="Accounting">Accounting</option>
                  <option value="Economics">Economics</option>
                  <option value="General Science">General Science</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Class / Target Level *
                </label>
                <select
                  required
                  disabled={hasReachedLimit}
                  value={formData.classLevel}
                  onChange={(e) => setFormData({ ...formData, classLevel: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                >
                  <option value="">Select Level</option>
                  <option value="Primary (Class 1-5)">Primary (Class 1-5)</option>
                  <option value="Junior (Class 6-8)">Junior (Class 6-8)</option>
                  <option value="SSC / Class 9-10">SSC / Class 9-10</option>
                  <option value="HSC / Class 11-12">HSC / Class 11-12</option>
                  <option value="O-Level / A-Level">O-Level / A-Level</option>
                  <option value="University / Admission">University / Admission</option>
                </select>
              </div>
            </div>

            {/* Mode, Monthly Fee, Days Per Week */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Instruction Mode *
                </label>
                <select
                  disabled={hasReachedLimit}
                  value={formData.mode}
                  onChange={(e) => setFormData({ ...formData, mode: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                >
                  <option value="online">Online Mentorship</option>
                  <option value="offline">In-Person (Home)</option>
                  <option value="both">Both (Flexible)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Monthly Fee (BDT) *
                </label>
                <input
                  type="number"
                  required
                  min={500}
                  max={100000}
                  disabled={hasReachedLimit}
                  value={formData.monthlyFee}
                  onChange={(e) => setFormData({ ...formData, monthlyFee: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Days Per Week *
                </label>
                <select
                  disabled={hasReachedLimit}
                  value={formData.daysPerWeek}
                  onChange={(e) => setFormData({ ...formData, daysPerWeek: Number(e.target.value) })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                >
                  <option value={2}>2 Days / Week</option>
                  <option value={3}>3 Days / Week</option>
                  <option value={4}>4 Days / Week</option>
                  <option value={5}>5 Days / Week</option>
                  <option value={6}>6 Days / Week</option>
                </select>
              </div>
            </div>

            {/* Location & Image Upload */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Location / Area Coverage *
                </label>
                <input
                  type="text"
                  required
                  disabled={hasReachedLimit}
                  placeholder="e.g. Dhanmondi, Dhaka or Online Nationwide"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                  Cover Image (ImgBB Upload or URL)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    disabled={hasReachedLimit}
                    placeholder="Image URL or upload from device"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
                  />
                  <label
                    className={`px-4 py-3 bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-bold rounded-xl cursor-pointer hover:bg-indigo-100 transition-colors shrink-0 flex items-center justify-center ${
                      uploadingImage || hasReachedLimit ? 'opacity-50 pointer-events-none' : ''
                    }`}
                  >
                    {uploadingImage ? 'Uploading...' : 'Browse'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage || hasReachedLimit}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                Curriculum & Mentorship Outline
              </label>
              <textarea
                rows={5}
                disabled={hasReachedLimit}
                placeholder="Describe your teaching methodology, topics covered, weekly schedule, test preparation approach, and expectations..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none disabled:opacity-50"
              />
            </div>

            {/* Submit Action */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end gap-4">
              <Link
                href="/dashboard/tutor/my-tuitions"
                className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={submitting || hasReachedLimit || uploadingImage}
                className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition-all active:scale-95 disabled:opacity-50 flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
                    </svg>
                    <span>Publishing Listing...</span>
                  </>
                ) : (
                  'Publish Tuition Listing'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}
