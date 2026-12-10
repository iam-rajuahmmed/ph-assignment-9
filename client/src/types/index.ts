export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'admin';
  image?: string;
  phone?: string;
  bio?: string;
  plan: 'free' | 'pro';
  bookmarks?: string[];
  createdAt: string;
}

export interface RatingReview {
  studentName: string;
  studentEmail?: string;
  rating: number;
  review: string;
  date: string;
}

export interface Tuition {
  _id: string;
  title: string;
  subject: string;
  classLevel: string;
  mode: 'online' | 'offline' | 'both' | 'Online' | 'Offline' | string;
  location: string;
  monthlyFee: number;
  daysPerWeek: number;
  image?: string;
  bannerImage?: string;
  description: string;
  tutorName: string;
  tutorEmail: string;
  approvalStatus: 'pending' | 'approved' | 'rejected';
  isActive?: boolean;
  status?: 'active' | 'closed';
  ratings?: RatingReview[];
  createdAt: string;
}

export interface Application {
  _id: string;
  tuitionId: string;
  tuitionTitle: string;
  subject?: string;
  tuitionSubject?: string;
  monthlyFee?: number;
  tutorName?: string;
  tutorEmail: string;
  studentName: string;
  studentEmail: string;
  studentPhone?: string;
  preferredSchedule?: string;
  studentNote?: string;
  status: 'pending' | 'accepted' | 'rejected';
  appliedAt?: string;
  createdAt: string;
}

export interface Payment {
  _id: string;
  userEmail: string;
  userName: string;
  userRole?: 'student' | 'tutor' | 'admin';
  planName: string;
  amount: number;
  currency?: string;
  transactionId?: string;
  stripeSessionId?: string;
  paymentStatus?: 'paid' | 'succeeded';
  paidAt?: string;
  createdAt: string;
}

export interface AdminStats {
  totalUsers: number;
  totalTutors: number;
  totalStudents: number;
  pendingTuitions: number;
  approvedTuitions: number;
  totalRevenue: number;
  totalTuitions?: number;
  totalApplications?: number;
  totalTransactions?: number;
  totalRevenueUSD?: number;
  totalRevenueBDT?: number;
}
