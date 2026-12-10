'use client';

import React from 'react';
import Link from 'next/link';
import { GraduationCap, Mail, Phone, MapPin, Github, Linkedin, Facebook, ShieldCheck, HeartHandshake } from 'lucide-react';

// Modern X Logo SVG Component (per requirement: Use new X logo instead of old Twitter bird)
function XIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-600/30">
                <GraduationCap className="w-5 h-5 stroke-[2.2]" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Mentor<span className="text-emerald-400">Lagbe</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed">
              Bangladesh's premier role-based tuition & mentorship platform. Connecting qualified tutors with ambitious learners for personalized academic success and batch excellence.
            </p>

            {/* Social Icons with New X Logo */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (formerly Twitter)"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              >
                <XIcon className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl bg-slate-900 hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-white tracking-wider text-xs uppercase mb-4 border-l-2 border-emerald-500 pl-2">
              Explore Tuitions
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/tuitions?subject=Mathematics" className="hover:text-emerald-400 transition-colors">
                  Higher Mathematics & Calculus
                </Link>
              </li>
              <li>
                <Link href="/tuitions?subject=Physics" className="hover:text-emerald-400 transition-colors">
                  HSC & SSC Physics Batches
                </Link>
              </li>
              <li>
                <Link href="/tuitions?subject=English" className="hover:text-emerald-400 transition-colors">
                  IELTS & Spoken English
                </Link>
              </li>
              <li>
                <Link href="/tuitions?subject=Programming" className="hover:text-emerald-400 transition-colors">
                  Full-Stack Web Mentorship
                </Link>
              </li>
              <li>
                <Link href="/tuitions" className="hover:text-emerald-400 transition-colors">
                  All Approved Tuition Listings
                </Link>
              </li>
            </ul>
          </div>

          {/* Platform Portal */}
          <div>
            <h3 className="font-bold text-white tracking-wider text-xs uppercase mb-4 border-l-2 border-emerald-500 pl-2">
              Platform & Tutors
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/sign-up" className="hover:text-emerald-400 transition-colors">
                  Become a Verified Tutor
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-emerald-400 transition-colors">
                  Pro Plan Subscription
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-emerald-400 transition-colors">
                  How MentorLagbe Works
                </Link>
              </li>
              <li>
                <Link href="/sign-in" className="hover:text-emerald-400 transition-colors">
                  Dashboard Access
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-3.5">
            <h3 className="font-bold text-white tracking-wider text-xs uppercase mb-4 border-l-2 border-emerald-500 pl-2">
              Get in Touch
            </h3>
            <div className="flex items-start gap-3 text-sm text-slate-400">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Dhanmondi 27, Dhaka-1209, Bangladesh</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>+880 1800-MENTOR (9 AM - 9 PM)</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-400">
              <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>support@mentorlagbe.com</span>
            </div>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-950/60 text-emerald-400 border border-emerald-800">
                <ShieldCheck className="w-3.5 h-3.5" /> 100% Verified Tutors
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} MentorLagbe Platform. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with Next.js, Express & MongoDB for Assignment 9
          </p>
        </div>
      </div>
    </footer>
  );
}
