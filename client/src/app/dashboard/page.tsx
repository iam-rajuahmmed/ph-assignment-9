'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import LoadingSpinner from '@/components/LoadingSpinner';

export default function DashboardIndexPage() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace('/sign-in');
      } else if (user.role === 'admin') {
        router.replace('/dashboard/admin');
      } else if (user.role === 'tutor') {
        router.replace('/dashboard/tutor');
      } else {
        router.replace('/dashboard/student');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <LoadingSpinner size="lg" message="Routing to your dashboard..." />
    </div>
  );
}
