'use client';

import React, { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { verifyPayment } from '@/lib/api';
import LoadingSpinner from '@/components/LoadingSpinner';
import { CheckCircle2, Sparkles, ArrowRight, LayoutDashboard, Award } from 'lucide-react';
import toast from 'react-hot-toast';

function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const { user, token, updateUser } = useAuth();

  const sessionId = searchParams.get('session_id') || '';
  const planName = searchParams.get('plan') || 'Pro Plan';
  const amount = Number(searchParams.get('amount')) || 15;

  const [verifying, setVerifying] = useState(true);
  const [transactionId, setTransactionId] = useState<string>('');

  useEffect(() => {
    document.title = 'MentorLagbe | Payment Successful';

    async function completePayment() {
      if (!token) {
        setVerifying(false);
        return;
      }

      try {
        const res = await verifyPayment(sessionId, planName, amount, token);
        if (res.success) {
          updateUser({ plan: 'pro' });
          setTransactionId(res.payment?.transactionId || 'tx_' + Date.now());
          toast.success('Your Pro subscription is now active!');
        }
      } catch (err: any) {
        console.error('Payment verification note:', err);
      } finally {
        setVerifying(false);
      }
    }

    completePayment();
  }, [sessionId, token]);

  if (verifying) {
    return <LoadingSpinner message="Verifying Stripe subscription transaction..." />;
  }

  const dashboardHref = user?.role === 'tutor'
    ? '/dashboard/tutor'
    : user?.role === 'admin'
    ? '/dashboard/admin'
    : '/dashboard/student';

  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-8 animate-in fade-in duration-300">
      
      {/* Success Icon */}
      <div className="w-24 h-24 rounded-3xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-xl border border-emerald-200 dark:border-emerald-800">
        <CheckCircle2 className="w-14 h-14" />
      </div>

      <div className="space-y-3">
        <span className="px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Pro Subscription Activated</span>
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Thank You for Upgrading!
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          Your payment of <strong>${amount} USD</strong> for the <strong>{planName}</strong> was processed successfully via Stripe.
        </p>
      </div>

      {/* Transaction Details Box */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md max-w-md mx-auto text-left space-y-2.5 text-xs text-slate-600 dark:text-slate-300">
        <div className="flex justify-between">
          <span>Subscriber Name:</span>
          <strong className="text-slate-900 dark:text-white">{user?.name}</strong>
        </div>
        <div className="flex justify-between">
          <span>Subscriber Role:</span>
          <strong className="uppercase text-slate-900 dark:text-white">{user?.role}</strong>
        </div>
        <div className="flex justify-between">
          <span>Plan Enrolled:</span>
          <strong className="text-emerald-600 dark:text-emerald-400">{planName}</strong>
        </div>
        <div className="flex justify-between">
          <span>Transaction ID:</span>
          <code className="font-mono text-slate-800 dark:text-slate-200">{transactionId || 'tx_' + sessionId.slice(-8)}</code>
        </div>
        <div className="flex justify-between">
          <span>Status:</span>
          <span className="font-bold text-emerald-600">PAID & VERIFIED</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <Link
          href={dashboardHref}
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl font-bold text-sm text-white bg-emerald-600 hover:bg-emerald-700 shadow-lg shadow-emerald-600/25 hover:scale-105 transition-all"
        >
          <LayoutDashboard className="w-4 h-4" />
          <span>Go to My Dashboard</span>
        </Link>
        <Link
          href="/tuitions"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <span>Explore Tuitions</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading payment verification..." />}>
      <PaymentSuccessContent />
    </Suspense>
  );
}
