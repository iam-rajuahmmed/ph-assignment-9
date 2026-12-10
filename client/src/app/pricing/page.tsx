'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { createCheckoutSession } from '@/lib/api';
import toast from 'react-hot-toast';
import { Check, Sparkles, Zap, Award, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export default function PricingPage() {
  const router = useRouter();
  const { user, token } = useAuth();
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const handleSubscribe = async (planKey: 'tutor_pro' | 'student_pro', price: number, planName: string) => {
    if (!user) {
      toast.error('Please sign in to subscribe to a Pro Plan.');
      router.push(`/sign-in?callbackUrl=/pricing`);
      return;
    }

    setLoadingPlan(planKey);
    try {
      const res = await createCheckoutSession(planName, price, token);
      if (res.url) {
        toast.loading('Redirecting to secure Stripe Checkout...', { duration: 1500 });
        setTimeout(() => {
          router.push(res.url);
        }, 800);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to initiate Stripe Checkout session');
      setLoadingPlan(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
          Transparent Subscriptions
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Choose the Right Plan for Your Academic Journey
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Upgrade your MentorLagbe account with Stripe. Tutors get unlimited listing capacity and priority badges, while Students unlock unlimited bookmarks and fast-track applications.
        </p>
      </div>

      {/* Plan Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        
        {/* 1. Free Student Plan */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              For Learners
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Student Free
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$0</span>
              <span className="text-xs font-semibold text-slate-400">/ forever</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Ideal for students looking to explore local tuition listings and submit batch applications.
            </p>

            <ul className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Browse all approved tuitions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Apply for up to 3 active batches</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Save up to 5 bookmarked tuitions</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Leave reviews for accepted batches</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <button
              disabled
              className="w-full py-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-default"
            >
              Current Free Tier
            </button>
          </div>
        </div>

        {/* 2. Pro Student Plan */}
        <div className="p-8 rounded-3xl bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-slate-800 dark:via-slate-800 dark:to-slate-850 border-2 border-emerald-500 shadow-xl flex flex-col justify-between relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-600 text-white shadow-md">
            Most Popular for Students
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Priority Learner
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Student Pro Plan
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-emerald-600 dark:text-emerald-400">$10</span>
              <span className="text-xs font-semibold text-slate-400">/ one-time</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Unlocks unlimited bookmarks, priority application dispatch, and fast-track tutor reviews.
            </p>

            <ul className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Unlimited saved & bookmarked tuitions</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Priority applicant badge to tutors</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Unlimited batch applications</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Direct SMS & WhatsApp notification</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <button
              onClick={() => handleSubscribe('student_pro', 10, 'Pro Student Plan')}
              disabled={loadingPlan === 'student_pro' || (user?.plan === 'pro' && user?.role === 'student')}
              className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all hover:scale-[1.02] disabled:opacity-50"
            >
              {user?.plan === 'pro' && user?.role === 'student'
                ? 'Active Pro Plan'
                : loadingPlan === 'student_pro'
                ? 'Connecting Stripe...'
                : 'Subscribe with Stripe ($10)'}
            </button>
          </div>
        </div>

        {/* 3. Free Tutor Plan */}
        <div className="p-8 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              For Tutors
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Tutor Free
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-slate-900 dark:text-white">$0</span>
              <span className="text-xs font-semibold text-slate-400">/ forever</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Standard tier allowing qualified tutors to post initial batches and test student reach.
            </p>

            <ul className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Post up to 2 tuition batches</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Manage student applicants</span>
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Direct ImgBB cover image upload</span>
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <span>Standard listing visibility</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <button
              disabled
              className="w-full py-3 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300 cursor-default"
            >
              Current Free Tier
            </button>
          </div>
        </div>

        {/* 4. Pro Tutor Plan */}
        <div className="p-8 rounded-3xl bg-gradient-to-b from-indigo-50/50 via-white to-white dark:from-slate-800 dark:via-slate-800 dark:to-slate-850 border-2 border-indigo-500 shadow-xl flex flex-col justify-between relative">
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-600 text-white shadow-md">
            Best Value for Educators
          </div>

          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Master Educator
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Tutor Pro Plan
            </h3>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-extrabold text-indigo-600 dark:text-indigo-400">$15</span>
              <span className="text-xs font-semibold text-slate-400">/ one-time</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Create unlimited tuition posts, unlock the verified tutor badge, and receive priority applicant leads.
            </p>

            <ul className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-200">
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Unlimited tuition posts creation</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Verified Pro Tutor Badge (★)</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Top placement in Browse Tuitions</span>
              </li>
              <li className="flex items-center gap-2 font-semibold">
                <Check className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>Direct student messaging contact</span>
              </li>
            </ul>
          </div>

          <div className="mt-8 pt-4">
            <button
              onClick={() => handleSubscribe('tutor_pro', 15, 'Pro Tutor Plan')}
              disabled={loadingPlan === 'tutor_pro' || (user?.plan === 'pro' && user?.role === 'tutor')}
              className="w-full py-3.5 rounded-xl font-bold text-xs text-white bg-indigo-600 hover:bg-indigo-700 shadow-md shadow-indigo-600/20 transition-all hover:scale-[1.02] disabled:opacity-50"
            >
              {user?.plan === 'pro' && user?.role === 'tutor'
                ? 'Active Pro Plan'
                : loadingPlan === 'tutor_pro'
                ? 'Connecting Stripe...'
                : 'Subscribe with Stripe ($15)'}
            </button>
          </div>
        </div>

      </div>

      {/* Security Guarantee Box */}
      <div className="p-6 rounded-3xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-emerald-600 shrink-0" />
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
              Bank-Grade 256-bit Encryption via Stripe Checkout
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Your payment information is handled directly by Stripe. MentorLagbe never stores your credit card details.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
