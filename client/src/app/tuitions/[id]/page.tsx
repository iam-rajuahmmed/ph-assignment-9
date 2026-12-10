'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Tuition } from '@/types';
import { getTuitionById, applyForTuition, submitReview } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/LoadingSpinner';
import toast from 'react-hot-toast';
import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  User as UserIcon, 
  Mail, 
  Phone, 
  ArrowLeft, 
  ArrowRight,
  CheckCircle2, 
  X, 
  ShieldAlert, 
  Star, 
  Clock, 
  Send,
  Layers,
  Sparkles,
  Award,
  BookOpen
} from 'lucide-react';
import Link from 'next/link';

export default function TuitionDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { user, token } = useAuth();
  const tuitionId = params?.id as string;

  const [tuition, setTuition] = useState<Tuition | null>(null);
  const [loading, setLoading] = useState(true);

  // Apply Modal state
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [studentPhone, setStudentPhone] = useState(user?.phone || '');
  const [preferredSchedule, setPreferredSchedule] = useState('Mon, Wed, Fri (Evening)');
  const [studentNote, setStudentNote] = useState('');
  const [applySubmitting, setApplySubmitting] = useState(false);

  // Review state
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  useEffect(() => {
    async function loadTuition() {
      if (!tuitionId) return;
      try {
        const data = await getTuitionById(tuitionId);
        setTuition(data);
        document.title = `MentorLagbe | ${data.title}`;
      } catch (err) {
        console.error('Failed to load tuition:', err);
      } finally {
        setLoading(false);
      }
    }
    loadTuition();
  }, [tuitionId]);

  // Handle Apply Button Click
  const handleApplyClick = () => {
    if (!user) {
      toast.error('Please sign in as a student to apply for tuition.');
      const callback = encodeURIComponent(`/tuitions/${tuitionId}`);
      router.push(`/sign-in?callbackUrl=${callback}`);
      return;
    }

    if (user.role !== 'student') {
      toast.error('Only registered Students can apply for tuition sessions.');
      return;
    }

    setApplyModalOpen(true);
  };

  // Confirm Application Submission
  const handleConfirmApplication = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tuition || !user) return;

    setApplySubmitting(true);
    try {
      const res = await applyForTuition(
        {
          tuitionId: tuition._id,
          studentPhone,
          preferredSchedule,
          studentNote,
        },
        token
      );

      toast.success(res.message || 'Application submitted successfully!');
      setApplyModalOpen(false);
      setStudentNote('');
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit application');
    } finally {
      setApplySubmitting(false);
    }
  };

  // Submit Review (Optional 5)
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tuition || !user) return;

    setReviewSubmitting(true);
    try {
      const res = await submitReview(tuition._id, reviewRating, reviewText, token);
      toast.success(res.message || 'Review submitted successfully!');
      setReviewText('');
      // Refresh tuition ratings locally
      setTuition((prev) =>
        prev
          ? {
              ...prev,
              ratings: [...(prev.ratings || []), res.review],
            }
          : prev
      );
    } catch (err: any) {
      toast.error(err.message || 'Review submission failed');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Fetching tuition specifications & tutor bio..." />;
  }

  if (!tuition) {
    return (
      <div className="max-w-3xl mx-auto my-20 p-8 text-center bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200">
          Tuition Not Found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This tuition listing may have been unlisted or removed by the platform moderator.
        </p>
        <Link
          href="/tuitions"
          className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-white bg-emerald-600 hover:bg-emerald-700"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Browse Tuitions</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 animate-in fade-in duration-300">
      
      {/* Navigation Breadcrumb */}
      <div>
        <Link
          href="/tuitions"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Tuitions</span>
        </Link>
      </div>

      {/* Main Grid: Details + Application Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Column: Tuition Specifications */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* Banner Container */}
          <div className="relative w-full h-80 sm:h-96 rounded-3xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700 bg-slate-900">
            <img
              src={tuition.bannerImage}
              alt={tuition.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            
            {/* Top Badges */}
            <div className="absolute top-5 left-5 flex items-center gap-2">
              <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-600 text-white shadow-md">
                {tuition.subject}
              </span>
              <span className={`px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md ${
                tuition.mode === 'Online' ? 'bg-blue-600' : 'bg-amber-600'
              }`}>
                {tuition.mode} Delivery
              </span>
            </div>
          </div>

          {/* Heading & Meta */}
          <div className="space-y-4">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
              {tuition.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
                <BookOpen className="w-4 h-4 text-emerald-600" />
                <span>Class Level: {tuition.classLevel}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
                <Calendar className="w-4 h-4 text-emerald-600" />
                <span>{tuition.daysPerWeek} Days / Week</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-xl">
                <MapPin className="w-4 h-4 text-emerald-600" />
                <span>{tuition.location || 'Online Session'}</span>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Course & Mentorship Curriculum
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {tuition.description || 'Comprehensive subject-matter guidance prepared by our verified instructor to ensure deep foundational concepts and exam readiness.'}
            </p>
          </div>

          {/* Student Reviews & Ratings (Optional 5) */}
          <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                <span>Student Reviews & Feedback ({tuition.ratings?.length || 0})</span>
              </h2>
            </div>

            {/* Existing Reviews */}
            {tuition.ratings && tuition.ratings.length > 0 ? (
              <div className="space-y-4">
                {tuition.ratings.map((rev, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-700/60 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(rev.rating)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-400" />
                        ))}
                      </div>
                      <span className="text-[11px] text-slate-400">{rev.date}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 italic">
                      "{rev.review}"
                    </p>
                    <p className="text-[10px] font-bold text-slate-400">
                      Verified Student ({rev.studentEmail})
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">
                No reviews yet. Enrolled students can share feedback after sessions.
              </p>
            )}

            {/* Leave Review Form (For Students) */}
            {user?.role === 'student' && (
              <form onSubmit={handleReviewSubmit} className="pt-4 border-t border-slate-100 dark:border-slate-700 space-y-3">
                <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">
                  Enrolled in this batch? Leave a Review
                </h3>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500">Rating:</span>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setReviewRating(star)}
                      className="text-amber-400 focus:outline-none"
                    >
                      <Star className={`w-5 h-5 ${reviewRating >= star ? 'fill-amber-400' : 'text-slate-300'}`} />
                    </button>
                  ))}
                </div>
                <textarea
                  rows={2}
                  required
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Share your experience regarding teaching methodology..."
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  disabled={reviewSubmitting}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 transition-all disabled:opacity-50"
                >
                  {reviewSubmitting ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Right Column: Pricing & Enrollment Action */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Tuition Fee Card */}
          <div className="p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 shadow-xl space-y-6 sticky top-28">
            
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">
                Monthly Tuition Fee
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">
                  ৳{tuition.monthlyFee.toLocaleString()}
                </span>
                <span className="text-xs font-semibold text-slate-400">/ month</span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 border-y border-slate-100 dark:border-slate-700/60 py-4">
              <div className="flex justify-between">
                <span>Batch Mode:</span>
                <strong className="text-slate-900 dark:text-white">{tuition.mode}</strong>
              </div>
              <div className="flex justify-between">
                <span>Class Frequency:</span>
                <strong className="text-slate-900 dark:text-white">{tuition.daysPerWeek} Days Weekly</strong>
              </div>
              <div className="flex justify-between">
                <span>Target Level:</span>
                <strong className="text-slate-900 dark:text-white">{tuition.classLevel}</strong>
              </div>
              <div className="flex justify-between">
                <span>Location:</span>
                <strong className="text-slate-900 dark:text-white truncate max-w-[160px]">{tuition.location || 'Online'}</strong>
              </div>
            </div>

            {/* Role-Restricted Apply Action */}
            {user?.role === 'student' ? (
              <button
                onClick={handleApplyClick}
                className="w-full py-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-xl shadow-emerald-600/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Apply for Tuition</span>
              </button>
            ) : user ? (
              /* Notice if logged in as Tutor or Admin */
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs text-amber-800 dark:text-amber-300 font-medium space-y-1.5">
                <div className="flex items-center gap-1.5 font-bold">
                  <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
                  <span>Student Application Only</span>
                </div>
                <p>
                  You are logged in as a <strong>{user.role}</strong>. Tuition applications can only be submitted by Student accounts.
                </p>
              </div>
            ) : (
              /* Unauthenticated user */
              <button
                onClick={handleApplyClick}
                className="w-full py-4 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-xl shadow-emerald-600/25 hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
              >
                <span>Sign In to Apply</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

            {/* Tutor Profile Summary Card */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-3">
                Instructor Profile
              </span>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 font-extrabold flex items-center justify-center text-base border border-indigo-200 shrink-0">
                  {tuition.tutorName.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                    {tuition.tutorName}
                  </h4>
                  <p className="text-xs text-slate-400 truncate max-w-[180px]">
                    {tuition.tutorEmail}
                  </p>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                    <Award className="w-3 h-3" /> Verified Academic Mentor
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Apply Modal (Accessible by Students) */}
      {applyModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-lg bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-2xl p-7 space-y-6">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Apply for Tuition Enrollment
                </h3>
                <p className="text-xs text-slate-500">
                  {tuition.title}
                </p>
              </div>
              <button
                onClick={() => setApplyModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmApplication} className="space-y-4">
              
              {/* Student Name & Email (Read-Only) */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Student Name
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user?.name || ''}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    Student Email
                  </label>
                  <input
                    type="text"
                    disabled
                    value={user?.email || ''}
                    className="w-full p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 font-medium"
                  />
                </div>
              </div>

              {/* Student Contact Phone */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Contact Phone Number <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    placeholder="e.g. +880 1711-223344"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                </div>
              </div>

              {/* Preferred Schedule */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Preferred Schedule / Batch Timing
                </label>
                <input
                  type="text"
                  required
                  value={preferredSchedule}
                  onChange={(e) => setPreferredSchedule(e.target.value)}
                  placeholder="e.g. Mon, Wed, Fri (7:00 PM)"
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Student Note */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-1">
                  Learning Goal & Note to Tutor
                </label>
                <textarea
                  rows={3}
                  value={studentNote}
                  onChange={(e) => setStudentNote(e.target.value)}
                  placeholder="Mention your target exam, current preparation level, or specific chapters you want to master..."
                  className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-700 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={applySubmitting}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 disabled:opacity-50"
                >
                  {applySubmitting ? 'Submitting Application...' : 'Confirm Application'}
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
