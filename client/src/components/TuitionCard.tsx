'use client';

import React from 'react';
import Link from 'next/link';
import { Tuition } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { toggleBookmark } from '@/lib/api';
import toast from 'react-hot-toast';
import { MapPin, Calendar, ArrowRight, Bookmark, Sparkles, UserCheck, Star } from 'lucide-react';

interface TuitionCardProps {
  tuition: Tuition;
  onBookmarkChanged?: () => void;
}

export default function TuitionCard({ tuition, onBookmarkChanged }: TuitionCardProps) {
  const { user, token, updateUser } = useAuth();
  const isBookmarked = user?.bookmarks?.includes(tuition._id);

  const handleBookmark = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      toast.error('Please sign in to bookmark tuitions.');
      return;
    }
    if (user.role !== 'student') {
      toast.error('Only students can bookmark tuitions.');
      return;
    }

    try {
      const res = await toggleBookmark(tuition._id, token);
      toast.success(res.message || 'Bookmark updated!');
      const newBookmarks = res.bookmarked
        ? [...(user.bookmarks || []), tuition._id]
        : (user.bookmarks || []).filter(id => id !== tuition._id);

      updateUser({ bookmarks: newBookmarks });
      if (onBookmarkChanged) onBookmarkChanged();
    } catch (err: any) {
      toast.error(err.message || 'Failed to update bookmark');
    }
  };

  // Calculate average rating
  const avgRating = tuition.ratings && tuition.ratings.length > 0
    ? (tuition.ratings.reduce((sum, r) => sum + r.rating, 0) / tuition.ratings.length).toFixed(1)
    : null;

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/90 dark:border-slate-700/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden group">
      
      {/* Banner Image Container */}
      <div className="relative w-full h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
        <img
          src={tuition.bannerImage}
          alt={tuition.title}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60" />

        {/* Subject Badge */}
        <div className="absolute top-3.5 left-3.5">
          <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wide bg-white/90 dark:bg-slate-900/90 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 shadow-sm backdrop-blur-md">
            {tuition.subject}
          </span>
        </div>

        {/* Mode Pill (Online / Offline) */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
          <span className={`px-2.5 py-1 rounded-full text-xs font-bold tracking-wide shadow-sm backdrop-blur-md ${
            tuition.mode === 'Online'
              ? 'bg-blue-600/90 text-white'
              : 'bg-amber-600/90 text-white'
          }`}>
            {tuition.mode}
          </span>

          {/* Bookmark Button (For Students) */}
          {user?.role === 'student' && (
            <button
              onClick={handleBookmark}
              title={isBookmarked ? 'Remove Bookmark' : 'Save Tuition'}
              className={`p-1.5 rounded-full backdrop-blur-md transition-all ${
                isBookmarked
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-200 hover:bg-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
            </button>
          )}
        </div>

        {/* Class Level Badge */}
        <div className="absolute bottom-3 left-3.5">
          <span className="text-xs font-semibold text-white/95 bg-black/40 px-2.5 py-0.5 rounded-lg backdrop-blur-xs">
            {tuition.classLevel}
          </span>
        </div>

        {/* Rating if present */}
        {avgRating && (
          <div className="absolute bottom-3 right-3.5 flex items-center gap-1 text-xs font-bold text-amber-300 bg-black/50 px-2 py-0.5 rounded-lg backdrop-blur-xs">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{avgRating} ({tuition.ratings?.length})</span>
          </div>
        )}
      </div>

      {/* Card Content (Equal height flex-grow) */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          {/* Tutor Info */}
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
            <UserCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Tutor: {tuition.tutorName}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {tuition.title}
          </h3>

          {/* Description Snippet */}
          <p className="mt-2 text-xs text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
            {tuition.description || 'Experienced mentorship tailored for academic excellence and conceptual mastery.'}
          </p>

          {/* Schedule & Days */}
          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-emerald-600" />
              <span>{tuition.daysPerWeek} Days / Week</span>
            </div>
            <div className="flex items-center gap-1 max-w-[130px] truncate">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">{tuition.location || 'Online'}</span>
            </div>
          </div>
        </div>

        {/* Card Footer: Monthly Fee & CTA */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
          <div>
            <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold block">
              Monthly Tuition
            </span>
            <span className="text-lg font-extrabold text-emerald-600 dark:text-emerald-400">
              ৳{tuition.monthlyFee.toLocaleString()}
            </span>
          </div>

          <Link
            href={`/tuitions/${tuition._id}`}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-500 shadow-sm shadow-emerald-600/20 group-hover:gap-2 transition-all"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>

    </div>
  );
}
