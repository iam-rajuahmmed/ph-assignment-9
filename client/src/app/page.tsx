'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Tuition } from '@/types';
import { getTuitions } from '@/lib/api';
import TuitionCard from '@/components/TuitionCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import { 
  GraduationCap, 
  Search, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  Award, 
  CheckCircle2, 
  Star, 
  BookOpen, 
  Code2, 
  Atom, 
  Compass, 
  Globe2, 
  Zap,
  TrendingUp,
  CreditCard
} from 'lucide-react';

export default function HomePage() {
  const [featuredTuitions, setFeaturedTuitions] = useState<Tuition[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.title = 'MentorLagbe – Smart Tuition & Mentorship Platform';

    async function loadFeatured() {
      try {
        const data = await getTuitions({ limit: 6, sort: 'newest' });
        setFeaturedTuitions(data.tuitions || []);
      } catch (err) {
        console.error('Failed to load featured tuitions:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const topCategories = [
    { name: 'Mathematics', count: '48+ Batches', icon: Compass, color: 'from-blue-500 to-indigo-600', href: '/tuitions?subject=Mathematics' },
    { name: 'Physics', count: '35+ Batches', icon: Atom, color: 'from-amber-500 to-orange-600', href: '/tuitions?subject=Physics' },
    { name: 'Programming', count: '29+ Mentors', icon: Code2, color: 'from-emerald-500 to-teal-600', href: '/tuitions?subject=Programming' },
    { name: 'English & IELTS', count: '42+ Batches', icon: Globe2, color: 'from-purple-500 to-pink-600', href: '/tuitions?subject=English' },
    { name: 'Chemistry', count: '24+ Batches', icon: Zap, color: 'from-rose-500 to-red-600', href: '/tuitions?subject=Chemistry' },
    { name: 'Biology', count: '20+ Batches', icon: BookOpen, color: 'from-cyan-500 to-blue-600', href: '/tuitions?subject=Biology' },
  ];

  const workflowSteps = [
    {
      step: '01',
      title: 'Discover & Filter',
      desc: 'Browse hundreds of verified tuition batches by subject, class level, mode (Online/Offline), and budget.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Apply in One Click',
      desc: 'Submit your enrollment application with preferred timings and a personalized note to the tutor.',
      icon: CheckCircle2,
    },
    {
      step: '03',
      title: 'Tutor Approval',
      desc: 'Qualified tutors review your profile and confirm your seat in their batch or 1-on-1 mentorship.',
      icon: Users,
    },
    {
      step: '04',
      title: 'Excel Academically',
      desc: 'Attend interactive sessions, receive comprehensive study materials, and track your ongoing progress.',
      icon: Award,
    },
  ];

  const testimonials = [
    {
      name: 'Tanvir Hossain',
      role: 'HSC Science Candidate (Dhaka College)',
      image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=200&q=80',
      content: 'Finding a specialized Higher Mathematics tutor was effortless on MentorLagbe. The weekly problem-solving batches helped me secure top grades in model tests.',
      rating: 5,
    },
    {
      name: 'Nusrat Jahan',
      role: 'IELTS Candidate (Target: Band 8)',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      content: 'The 1-on-1 speaking evaluations and real-time writing feedback boosted my confidence tremendously. Highly recommended for all competitive learners!',
      rating: 5,
    },
    {
      name: 'Md. Asif Rahman',
      role: 'Full-Stack Web Dev Learner',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      content: 'MentorLagbe connects you with industry professionals who actually code. The hands-on project reviews on Git and Next.js were invaluable.',
      rating: 5,
    },
  ];

  return (
    <div className="space-y-24 pb-20 animate-in fade-in duration-300">
      
      {/* 1. HERO / BANNER SECTION */}
      <section className="relative overflow-hidden pt-12 md:pt-20 pb-16 bg-gradient-to-b from-emerald-50/50 via-white to-white dark:from-slate-900/60 dark:via-slate-900 dark:to-slate-900 border-b border-emerald-100/60 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide bg-emerald-100/80 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Smart EdTech & Tuition Marketplace</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
                Find Your Ideal <span className="text-emerald-600 dark:text-emerald-400">Tutor</span> or Mentorship Batch Today
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
                Connect with verified tutors for HSC, SSC, University Admission, IELTS, and Software Engineering. High-impact learning, real-time seat availability, and transparent monthly fees.
              </p>

              {/* Quick Search Bar */}
              <form 
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = `/tuitions?search=${encodeURIComponent(searchQuery)}`;
                }}
                className="max-w-xl mx-auto lg:mx-0 p-2 rounded-2xl bg-white dark:bg-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-slate-950/50 border border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row gap-2"
              >
                <div className="relative flex-grow flex items-center pl-3">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by subject, title (e.g. Physics, Calculus)..."
                    className="w-full pl-3 pr-3 py-3 text-sm bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-md shadow-emerald-600/20 transition-all shrink-0 flex items-center justify-center gap-2"
                >
                  <span>Explore Tuitions</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              {/* Trust Badges */}
              <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>Admin-Approved Listings</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span>4.9 / 5 Rating</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-600" />
                  <span>10,000+ Active Students</span>
                </div>
              </div>
            </div>

            {/* Right Graphic Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Hero Card */}
                <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-800">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80"
                    alt="Mentorship Session"
                    className="w-full h-80 object-cover"
                  />
                  <div className="p-6 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                        Interactive Live Cohort
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        HSC & University
                      </span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-base">
                      Mentorship That Drives Real Examination Results
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Small-batch peer interactions, custom lecture slides, and weekly performance reviews with verified mentors.
                    </p>
                  </div>
                </div>

                {/* Floating Stats Pill */}
                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 flex items-center gap-3 animate-bounce duration-1000">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-semibold uppercase">Platform Verified</p>
                    <p className="text-sm font-extrabold text-slate-900 dark:text-white">100% Quality Guarantee</p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. DYNAMIC FEATURED TUITIONS (6 Latest from MongoDB) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Latest Approved Batches</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured Tuition Listings
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm max-w-xl">
              Freshly approved academic batches and 1-on-1 sessions from top-tier verified educators across Bangladesh.
            </p>
          </div>

          <Link
            href="/tuitions"
            className="inline-flex items-center gap-2 text-sm font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 group shrink-0"
          >
            <span>View All Tuitions</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner message="Fetching verified tuition batches from database..." />
        ) : featuredTuitions.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTuitions.slice(0, 6).map((tuition) => (
              <TuitionCard key={tuition._id} tuition={tuition} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
            <BookOpen className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <p className="text-slate-600 dark:text-slate-300 font-semibold">
              No tuition listings available right now.
            </p>
          </div>
        )}

        {/* See All Tuitions Button */}
        <div className="mt-12 text-center">
          <Link
            href="/tuitions"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 shadow-xl shadow-emerald-600/25 hover:scale-105 transition-all duration-200"
          >
            <span>Browse Full Catalog ({featuredTuitions.length}+ Listings)</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* 3. EXTRA SECTION 1: HOW MENTORLAGBE WORKS */}
      <section id="how-it-works" className="py-16 bg-slate-50/80 dark:bg-slate-900/40 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/60 px-3.5 py-1.5 rounded-full border border-emerald-200 dark:border-emerald-800">
              Clear 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
              How MentorLagbe Works
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
              We eliminate the friction of finding dependable academic support with a streamlined application and approval ecosystem.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {workflowSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.step}
                  className="p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shadow-xs">
                        <Icon className="w-6 h-6 stroke-[2.2]" />
                      </div>
                      <span className="text-3xl font-extrabold text-slate-200 dark:text-slate-700 font-mono">
                        {step.step}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. EXTRA SECTION 2: TOP SUBJECTS & PLATFORM STATISTICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs uppercase font-extrabold tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-100 dark:bg-indigo-950/60 px-3.5 py-1.5 rounded-full border border-indigo-200 dark:border-indigo-800">
            Subject-Wise Batches
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mt-4 tracking-tight">
            Explore Top Categories
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            Choose your target academic field to find matched batches tailored to your current curriculum.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {topCategories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.name}
                href={cat.href}
                className="p-5 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-200 text-center flex flex-col items-center group"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${cat.color} text-white flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6 stroke-[2]" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {cat.name}
                </h4>
                <span className="mt-1 text-[11px] font-semibold text-slate-400">
                  {cat.count}
                </span>
              </Link>
            );
          })}
        </div>

        {/* Platform Stat Counters */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 p-8 rounded-3xl bg-gradient-to-tr from-slate-900 to-slate-800 text-white shadow-2xl">
          <div className="text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-emerald-400 font-mono">2,500+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Verified Tutors</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-teal-400 font-mono">15,000+</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Enrolled Students</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono">98%</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Satisfaction Rate</p>
          </div>
          <div className="text-center space-y-1">
            <p className="text-3xl sm:text-4xl font-extrabold text-indigo-400 font-mono">100%</p>
            <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">Secure Stripe Billing</p>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-7 rounded-3xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                  "{t.content}"
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-emerald-300"
                />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white">{t.name}</h5>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PRICING / SUBSCRIPTION PREVIEW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 md:p-14 rounded-3xl bg-gradient-to-tr from-emerald-950 via-slate-900 to-teal-950 text-white shadow-2xl border border-emerald-900/60">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-amber-400 text-slate-950 inline-block">
                ★ Pro Membership
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Upgrade to Pro Plan for Unlimited Mentorship Power
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                Tutors get unlimited tuition post creation and verified badge visibility for just $15. Students enjoy unlimited bookmarks and priority application dispatch for $10.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <Link
                href="/pricing"
                className="px-8 py-4 rounded-2xl font-extrabold text-sm text-center text-slate-950 bg-amber-400 hover:bg-amber-300 shadow-xl transition-all hover:scale-105"
              >
                View Plans & Upgrade with Stripe
              </Link>
              <Link
                href="/tuitions"
                className="px-8 py-3.5 rounded-2xl font-bold text-sm text-center text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-all"
              >
                Browse Free Tuitions
              </Link>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
