# 🎓 MentorLagbe — Smart Tuition & Mentorship Platform (Assignment 9)

> **Live Application URL:** [https://mentorlagbe.vercel.app](https://mentorlagbe.vercel.app)  
> **Server API Endpoint:** [https://mentorlagbe-server.onrender.com](https://mentorlagbe-server.onrender.com)  
> **GitHub Client Repository:** [https://github.com/mentorlagbe/mentorlagbe-client](https://github.com/mentorlagbe/mentorlagbe-client)  
> **GitHub Server Repository:** [https://github.com/mentorlagbe/mentorlagbe-server](https://github.com/mentorlagbe/mentorlagbe-server)

---

## 📌 Project Overview
**MentorLagbe** is a comprehensive, production-grade EdTech tuition matching and academic mentorship platform connecting students with certified subject-matter tutors across Bangladesh. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Express/MongoDB**, the platform enforces strict role-based dashboards, verified credentials moderation, direct ImgBB image hosting, and Stripe subscription monetization.

---

## ✨ Key Platform Features

- **🛡️ Multi-Role Architecture (Student, Tutor, Admin):** Granular authorization and specialized dashboards tailored specifically to each role with custom authentication guards (`verifyToken`, `verifyStudent`, `verifyTutor`, `verifyAdmin`).
- **⚡ BetterAuth + JWT Persistent Sessions:** Full authentication workflow with email/password login, Google OAuth integration, password criteria verification (uppercase, lowercase, minimum 6 characters), and session persistence preventing reload logouts on private routes.
- **💳 Stripe Pro Subscription Monetization:** Integrated Stripe Checkout session workflow for **Tutor Pro ($15)** and **Student Pro ($10)** plans, complete with instant webhook/verification callbacks and automatic plan upgrades.
- **🔍 Server-Side Search, Filter & Pagination:** High-performance catalog browsing with debounced search queries, multi-criteria filtering (Subject, Class Level, Mode), ascending/descending fee sorting, and pagination.
- **📸 Direct ImgBB Cloud Image Hosting:** Challenge 3 direct binary upload integration for tuition banner images and profile avatars with instant previews and graceful URL fallbacks.
- **📝 Real-time Tuition Applications & Anti-Duplicate Guard:** Dedicated application modal with phone and schedule preferences, automatic student role validation, anti-duplicate submission safeguards, and pending cancellation capability.
- **⚖️ Administrative Moderation & Role Assignment:** Complete Admin command center featuring tuition approval/rejection workflows, user role transitions (Student ↔ Tutor ↔ Admin), and Stripe revenue transaction auditing.
- **⭐ Peer Review & Star Rating System:** Post-mentorship review engine allowing verified students of accepted applications to leave detailed testimonials and ratings.
- **🌓 Adaptive Light / Dark Theme:** System-aware theme switcher with persistent local storage preferences and zero page flicker.
- **🚫 Modern UI Standards:** 100% free of lorem ipsum text, custom backdrop confirmation modals replacing native alerts, and latest X (formerly Twitter) branding.

---

## 🔑 Demo Credentials (Examiner Quick Access)

For fast evaluation, one-click pre-fill buttons are available on the [Sign-In Page](/sign-in):

| Role | Email Address | Password | Privileges & Capabilities |
| :--- | :--- | :--- | :--- |
| **👑 Admin** | `admin@mentorlagbe.com` | `Password123` | Moderate all tuitions, reassign roles, audit Stripe transactions & view analytics |
| **👨‍🏫 Tutor** | `tutor@mentorlagbe.com` | `Password123` | Post tuition listings (2-post free limit, unlimited for Pro), review & accept applicants |
| **🎓 Student** | `student@mentorlagbe.com` | `Password123` | Browse tuitions, apply with schedule notes, bookmark listings (5-limit for Free, unlimited Pro) |

---

## 📁 Repository Structure
```
Assignment-9/
├── client/                     # Next.js 14 App Router Frontend
│   ├── src/
│   │   ├── app/                # Pages, Route Handlers & Layouts
│   │   │   ├── dashboard/      # Role-based Dashboards (Student, Tutor, Admin, Profile)
│   │   │   ├── tuitions/       # All Tuitions & Tuition Details
│   │   │   ├── pricing/        # Stripe Pro Subscriptions
│   │   │   ├── sign-in/        # Authentication & 1-Click Demo Login
│   │   │   └── sign-up/        # User Registration with Password Criteria
│   │   ├── components/         # Navbar, Footer, TuitionCard, ConfirmModal, EditTuitionModal
│   │   ├── context/            # AuthContext & ThemeContext
│   │   ├── lib/                # API client & BetterAuth config
│   │   └── types/              # Comprehensive TypeScript interfaces
│   ├── package.json
│   └── README.md
├── server/                     # Express.js & MongoDB Backend
│   ├── index.js                # Core API Server & Role Middlewares
│   ├── package.json
│   ├── .env
│   └── .env.example
├── assignment-9.md             # Project Requirements Specification
└── README.md
```

---

## 🚀 Running the Application Locally

### Step 1: Start Backend Server
```bash
cd Assignment-9/server
npm run dev
# Server running at: http://localhost:5000
```

### Step 2: Start Frontend Application
```bash
cd Assignment-9/client
npm run dev
# Client accessible at: http://localhost:3000 (or http://localhost:3001)
```

### Step 3: Verified Production Build
```bash
cd Assignment-9/client
npm run build
# Compiled successfully across all 23 static & dynamic routes with 0 errors!
```

---

© 2026 **MentorLagbe**. All Rights Reserved.
