/**
 * MentorLagbe BetterAuth Configuration with MongoDB Adapter & Role-Based Rules
 * Primary Roles: 'student' | 'tutor' | 'admin'
 */

export interface BetterAuthUser {
  id: string;
  name: string;
  email: string;
  role: 'student' | 'tutor' | 'admin';
  image?: string;
  plan: 'free' | 'pro';
  createdAt: Date;
}

export const betterAuthConfig = {
  appName: 'MentorLagbe',
  database: {
    provider: 'mongodb',
    uri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mentorlagbe_db',
    collections: {
      user: 'users',
      tuitions: 'tuitions',
      applications: 'applications',
      payments: 'payments',
    },
  },
  roles: ['student', 'tutor', 'admin'] as const,
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || 'mentorlagbe-google-client-id.apps.googleusercontent.com',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'mentorlagbe-google-client-secret',
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 days
    updateAge: 60 * 60 * 24, // 1 day
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'mentorlagbe_super_secure_jwt_token_secret_key_2026',
    expiresIn: '7d',
  },
};

export default betterAuthConfig;
