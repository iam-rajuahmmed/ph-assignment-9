'use client';

import React from 'react';
import { GraduationCap } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg' | string;
  className?: string;
}

export default function LoadingSpinner({
  message = 'Loading MentorLagbe academic portal...',
  size = 'md',
  className = '',
}: LoadingSpinnerProps) {
  const getDimensions = () => {
    switch (size) {
      case 'sm':
        return { container: 'min-h-[120px] py-4', spinner: 'w-10 h-10 border-2', icon: 'w-4 h-4', text: 'text-xs mt-2' };
      case 'lg':
        return { container: 'min-h-[50vh] py-12', spinner: 'w-20 h-20 border-4', icon: 'w-8 h-8', text: 'text-base mt-5' };
      case 'md':
      default:
        return { container: 'min-h-[200px] py-8', spinner: 'w-14 h-14 border-3', icon: 'w-6 h-6', text: 'text-sm mt-3' };
    }
  };

  const dim = getDimensions();

  return (
    <div className={`flex flex-col items-center justify-center px-4 animate-in fade-in duration-300 ${dim.container} ${className}`}>
      <div className="relative flex items-center justify-center">
        {/* Outer glowing pulsing circle */}
        <div className={`rounded-full border-indigo-200 dark:border-indigo-950/80 border-t-indigo-600 dark:border-t-indigo-400 animate-spin ${dim.spinner}`} />
        {/* Inner icon */}
        <div className="absolute text-indigo-600 dark:text-indigo-400">
          <GraduationCap className={`${dim.icon} animate-pulse`} />
        </div>
      </div>
      {message && (
        <p className={`font-semibold text-slate-600 dark:text-slate-300 tracking-wide text-center ${dim.text}`}>
          {message}
        </p>
      )}
    </div>
  );
}
