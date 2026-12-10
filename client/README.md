# 🎓 MentorLagbe — Smart Tuition & Mentorship Platform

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

## 🛠️ Technology Stack

### Client (Frontend)
- **Framework:** Next.js 14.2 (App Router with Server & Client Components)
- **Language:** TypeScript 5.0
- **Styling:** Tailwind CSS, PostCSS, Custom Design Tokens
- **Icons:** Lucide React, Modern SVG icons
- **State & Context:** React Context API (AuthContext, ThemeContext)
- **Alerts & Modals:** Custom Glassmorphic ConfirmModal & Toast notifications

### Server (Backend)
- **Runtime:** Node.js (v20+ / v24)
- **Framework:** Express.js
- **Database:** MongoDB Native Driver (with in-memory dual-mode resilient fallback)
- **Authentication:** BetterAuth Adapter specifications + JSON Web Tokens (JWT) + BCryptJS
- **Payments:** Stripe SDK (`stripe`)
- **Image CDN:** ImgBB V1 REST API

---

## 🚀 Local Installation & Setup Guide

### 1. Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 2. Backend Setup
```bash
cd Assignment-9/server
npm install
npm run dev
# Server initiates on http://localhost:5000
```

### 3. Frontend Setup
```bash
cd Assignment-9/client
npm install
npm run dev
# Client initiates on http://localhost:3000 (or http://localhost:3001)
```

### 4. Build Verification
```bash
cd Assignment-9/client
npm run build
# Verified 0 errors across all 23 static & dynamic routes
```

---

## 📄 API Route Reference

| Method | Endpoint | Access | Purpose |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Register new user account |
| `POST` | `/api/auth/login` | Public | Authenticate with credentials and issue JWT |
| `GET` | `/api/tuitions` | Public | Search, filter, and paginate tuitions |
| `GET` | `/api/tuitions/:id` | Public | Fetch individual tuition details |
| `POST` | `/api/tuitions` | Tutor | Post new tuition listing (checks 2-post limit) |
| `GET` | `/api/tutor/my-tuitions` | Tutor | Retrieve tutor's own listings |
| `PATCH` | `/api/tuitions/:id` | Tutor | Update tuition details |
| `DELETE`| `/api/tuitions/:id` | Tutor | Delete tuition listing |
| `POST` | `/api/applications` | Student | Submit tuition mentorship application |
| `GET` | `/api/student/my-applications` | Student | List applications submitted by student |
| `DELETE`| `/api/applications/:id` | Student | Cancel pending application |
| `GET` | `/api/tutor/applicants` | Tutor | List applicants for tutor's tuitions |
| `PATCH` | `/api/applications/:id/status` | Tutor | Accept or reject application |
| `POST` | `/api/create-checkout-session` | User | Generate Stripe checkout session |
| `POST` | `/api/verify-payment` | User | Confirm Stripe payment and activate Pro plan |
| `GET` | `/api/admin/stats` | Admin | Retrieve aggregate platform analytics |
| `GET` | `/api/admin/users` | Admin | View user directory |
| `PATCH` | `/api/admin/users/:id/role` | Admin | Update user role (Student/Tutor/Admin) |
| `GET` | `/api/admin/tuitions` | Admin | Moderate all tuitions |
| `PATCH` | `/api/admin/tuitions/:id/approval` | Admin | Approve or reject tuition listing |
| `GET` | `/api/admin/transactions` | Admin | Audit Stripe payment history |

---

## 👨‍💻 Developer & Evaluation Notes
- **No Native Alert/Confirm:** All confirmation and alert mechanisms are implemented with custom glassmorphic modals (`ConfirmModal.tsx`) and animated toasts.
- **Reload Session Persistence:** Client state persists authentication across hard reloads on private routes without redirects.
- **Responsive Design:** 100% fluid responsive support across Mobile, Tablet, Laptop, and Ultra-wide Desktop displays.

© 2026 **MentorLagbe**. All Rights Reserved.
