import { Tuition, Application, Payment, AdminStats, User } from '@/types';

const API_BASE = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:5000';

// Helper for auth headers
function getHeaders(token?: string | null): HeadersInit {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

// ---------------- CHALLENGE 3: DIRECT IMAGE UPLOAD VIA IMGBB API ----------------
export async function uploadImageToImgBB(file: File): Promise<string> {
  const IMGBB_KEY = process.env.NEXT_PUBLIC_IMGBB_API_KEY || 'd5a0c8e2270923055ba2e6467362df5b';

  // Check file size (max 5MB)
  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Image file size must be less than 5MB');
  }

  const formData = new FormData();
  formData.append('image', file);

  try {
    const res = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_KEY}`, {
      method: 'POST',
      body: formData,
    });
    const data = await res.json();
    if (data.success && data.data?.url) {
      return data.data.url;
    }
  } catch (err) {
    console.warn('ImgBB upload error, using local data URL fallback');
  }

  // Fallback to data URL
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(file);
  });
}

// ---------------- TUITIONS API ----------------

export async function getTuitions(params?: {
  search?: string;
  subject?: string;
  classLevel?: string;
  mode?: string;
  page?: number;
  limit?: number;
  sort?: string;
  all?: boolean;
}): Promise<{ tuitions: Tuition[]; total: number; page: number; totalPages: number }> {
  const query = new URLSearchParams();
  if (params?.search) query.append('search', params.search);
  if (params?.subject && params.subject !== 'All') query.append('subject', params.subject);
  if (params?.classLevel && params.classLevel !== 'All') query.append('classLevel', params.classLevel);
  if (params?.mode && params.mode !== 'All') query.append('mode', params.mode);
  if (params?.page) query.append('page', params.page.toString());
  if (params?.limit) query.append('limit', params.limit.toString());
  if (params?.sort) query.append('sort', params.sort);
  if (params?.all) query.append('all', 'true');

  const res = await fetch(`${API_BASE}/api/tuitions?${query.toString()}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch tuitions');
  return res.json();
}

export async function getTuitionById(id: string): Promise<Tuition> {
  const res = await fetch(`${API_BASE}/api/tuitions/${id}`, {
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch tuition details');
  return res.json();
}

// ---------------- TUTOR ENDPOINTS ----------------

export async function createTuition(data: Partial<Tuition>, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/tuitions`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to create tuition');
  return json;
}

export async function getTutorTuitions(token: string | null): Promise<Tuition[]> {
  const res = await fetch(`${API_BASE}/api/tutor/my-tuitions`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch your tuitions');
  return res.json();
}

export async function updateTuition(id: string, data: Partial<Tuition>, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/tuitions/${id}`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update tuition');
  return json;
}

export async function deleteTuition(id: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/tuitions/${id}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete tuition');
  return json;
}

export async function getTutorApplicants(token: string | null): Promise<Application[]> {
  const res = await fetch(`${API_BASE}/api/tutor/applicants`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch applicants');
  return res.json();
}

export async function updateApplicationStatus(id: string, status: 'accepted' | 'rejected', token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/applications/${id}/status`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify({ status }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update status');
  return json;
}

// ---------------- STUDENT ENDPOINTS ----------------

export async function applyForTuition(data: {
  tuitionId: string;
  studentPhone?: string;
  preferredSchedule?: string;
  studentNote?: string;
}, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/applications`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to apply for tuition');
  return json;
}

export async function getStudentApplications(token: string | null): Promise<Application[]> {
  const res = await fetch(`${API_BASE}/api/student/my-applications`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch your applications');
  return res.json();
}

export async function cancelApplication(id: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/applications/${id}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to cancel application');
  return json;
}

export async function toggleBookmark(tuitionId: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/student/bookmarks/${tuitionId}`, {
    method: 'POST',
    headers: getHeaders(token),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update bookmark');
  return json;
}

export async function getSavedTuitions(token: string | null): Promise<Tuition[]> {
  const res = await fetch(`${API_BASE}/api/student/bookmarks`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch saved tuitions');
  return res.json();
}

export async function submitReview(tuitionId: string, rating: number, review: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/tuitions/${tuitionId}/reviews`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify({ rating, review }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to submit review');
  return json;
}

// ---------------- STRIPE CHECKOUT & PAYMENTS ----------------

export async function createCheckoutSession(planName: string, price: number, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/create-checkout-session`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify({ planName, price }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to initiate Stripe session');
  return json;
}

export async function verifyPayment(sessionId: string, planName: string, amount: number, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/verify-payment`, {
    method: 'POST',
    headers: getHeaders(token),
    body: JSON.stringify({ sessionId, planName, amount }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to verify payment');
  return json;
}

// ---------------- ADMIN ENDPOINTS ----------------

export async function getAdminStats(token: string | null): Promise<AdminStats> {
  const res = await fetch(`${API_BASE}/api/admin/stats`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch admin stats');
  return res.json();
}

export async function getAdminUsers(token: string | null): Promise<User[]> {
  const res = await fetch(`${API_BASE}/api/admin/users`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json();
}

export async function updateUserRole(id: string, role: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/admin/users/${id}/role`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify({ role }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update user role');
  return json;
}

export async function updateAdminUser(id: string, data: Partial<User>, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/admin/users/${id}`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update user');
  return json;
}

export async function deleteAdminUser(id: string, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/admin/users/${id}`, {
    method: 'DELETE',
    headers: getHeaders(token),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete user');
  return json;
}

export async function getAdminTuitions(token: string | null): Promise<Tuition[]> {
  const res = await fetch(`${API_BASE}/api/admin/tuitions`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch tuitions');
  return res.json();
}

export async function updateTuitionApproval(id: string, approvalStatus: 'approved' | 'rejected', token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/admin/tuitions/${id}/approval`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify({ approvalStatus }),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update tuition approval');
  return json;
}

export async function getAdminTransactions(token: string | null): Promise<Payment[]> {
  const res = await fetch(`${API_BASE}/api/admin/transactions`, {
    headers: getHeaders(token),
    cache: 'no-store',
  });
  if (!res.ok) throw new Error('Failed to fetch transactions');
  return res.json();
}

// ---------------- PROFILE UPDATE ----------------

export async function updateProfile(data: { name?: string; phone?: string; bio?: string; image?: string }, token: string | null): Promise<any> {
  const res = await fetch(`${API_BASE}/api/users/profile`, {
    method: 'PATCH',
    headers: getHeaders(token),
    body: JSON.stringify(data),
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to update profile');
  return json;
}
