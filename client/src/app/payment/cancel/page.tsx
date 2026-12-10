'use client';

import React from 'react';
import Link from 'next/link';
import { XCircle, ArrowLeft, RefreshCw } from 'lucide-react';

export default function PaymentCancelPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-6 animate-in fade-in duration-300">
      <div className="w-20 h-20 rounded-3xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto shadow-lg border border-rose-200 dark:border-rose-900">
        <XCircle className="w-10 h-10" />
      </div>

      <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
        Payment Cancelled
      </h1>

      <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
        Your Stripe Checkout session was cancelled and no charges were made to your account. You can return to review our plans at any time.
      </p>

      <div className="flex items-center justify-center gap-3 pt-4">
        <Link
          href="/pricing"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-600/20 transition-all"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Review Plans</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Home</span>
        </Link>
      </div>
    </div>
  );
}
