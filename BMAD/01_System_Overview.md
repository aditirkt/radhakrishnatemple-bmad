# System Overview

**Project:** Radha Krishna Temple Digital Platform  
**Version:** 1.0  
**Last Updated:** February 2026

---

## 1. Purpose

The **Radha Krishna Temple** digital platform is a Next.js web application serving the Dallas-area Hindu community. It provides a unified online presence for devotees to:

- **Discover and register** for temple events, festivals, and spiritual retreats
- **Make donations** (one-time or recurring) via Stripe and PayPal
- **Book sacred services** including Puja ceremonies and Seva sponsorships
- **Manage accounts** with donation history and profile management
- **Enroll in community programs** such as Bal Mukund (children's classes), Youth Club, and Toastmasters

The goal is to connect devotees with the temple's spiritual offerings from anywhere, enabling seamless participation and effortless giving.

---

## 2. Target Users

| Role                    | Description                             | Primary Actions                                                    |
| ----------------------- | --------------------------------------- | ------------------------------------------------------------------ |
| **Visitor (Anonymous)** | Unauthenticated user browsing the site  | Browse events, view content, make guest donations                  |
| **Devotee**             | Registered user with an account         | Profile management, donation history, saved preferences            |
| **Donor**               | User making financial contributions     | One-time/recurring donations, seva sponsorships, cover fees option |
| **Registrant**          | User registering for events or programs | Ticket booking, program registration, family member management     |

---

## 3. Key Features

### 3.1 Donation System

- One-time and recurring donations (daily, weekly, monthly, quarterly, yearly)
- USD and INR currency support
- Stripe (card) and PayPal payment processing
- Option to cover processing fees
- Scheduled future donations
- Email confirmations

### 3.2 Event Management

- Dynamic event pages generated from CMS (Strapi)
- Support for festivals (Diwali, Janmashtami), retreats (LTP), and programs
- Event schedules with multiple days/sub-events
- Venue maps, FAQ sections, and live streaming integration
- SEO metadata and schema.org structured data

### 3.3 User Authentication & Profile

- Authentication via JKYog SSO with Supabase session management
- Profile editing (name, phone, address, avatar)
- Donation history with pagination and sorting

### 3.4 Ticket Booking

- Multiple ticket categories (Adult, Kids, Family)
- Date range selection for multi-day events
- Add-ons (workshops, special activities)
- Family member and kids registration

### 3.5 Puja Services

- Catalog of available puja types
- Personal and address information capture
- Preferred date selection
- WhatsApp opt-in for temple updates

### 3.6 Community Programs

- **Bal Mukund**: Hindu cultural classes for children
- **Youth Club**: Activities for teens and young adults
- **Toastmasters**: Public speaking practice
- **Prem Yoga / Dallas Yoga Fest**: Yoga classes and festivals

---

## 4. Architecture Overview

The platform uses a **hybrid architecture** with traffic routed through Cloudflare:

```
                      CLOUDFLARE (Traffic Management)
                               │
               ┌───────────────┴───────────────┐
               │                               │
            WEBFLOW                      VERCEL (Next.js 15)
        (Marketing Pages)                (Application Features)
        - Static content                 - /donation
        - SEO landing pages              - /profile
        - Blog/News                      - /[eventSlug]
                                         - /book-tickets
                                         - /puja-services
                                                │
                        ┌───────────────────────┴───────────────────────┐
                        │                                               │
                   STRAPI CMS                               EXTERNAL BACKEND API
                   (Content)                                (Business Logic)
                   - Event data                             - Payment processing
                   - FAQs                                   - User accounts
                   - Schedules                              - Registrations
                        │                                               │
                        └───────────────┬───────────────────────────────┘
                                        │
                        ┌───────────────┴───────────────┐
                        │                               │
                   SUPABASE                       STRIPE / PAYPAL
                   (Authentication)               (Payments)
```

### Key Integrations

| Service          | Purpose                                                    |
| ---------------- | ---------------------------------------------------------- |
| **Strapi CMS**   | Event content, FAQs, schedules                             |
| **Supabase**     | User authentication and sessions                           |
| **Stripe**       | Credit/debit card payments                                 |
| **PayPal**       | Alternative payment method                                 |
| **External API** | Backend business logic (payments, accounts, registrations) |

---

## 5. Technology Stack

| Layer             | Technology               | Version   |
| ----------------- | ------------------------ | --------- |
| **Framework**     | Next.js (App Router)     | 15.2.x    |
| **Runtime**       | React                    | 19.0      |
| **Language**      | TypeScript               | 5.x       |
| **Styling**       | Tailwind CSS             | 3.4.x     |
| **State**         | Zustand                  | 5.x       |
| **HTTP Client**   | Axios                    | 1.7.x     |
| **Forms**         | React Hook Form + Yup    | 7.x / 1.6 |
| **UI Components** | Radix UI                 | Various   |
| **Animations**    | AOS, GSAP, Framer Motion | Various   |
| **Payments**      | Stripe, PayPal           | 3.x       |
| **Auth**          | Supabase SSR             | 0.6.x     |

---

## 6. Environment Configuration

The application requires the following environment variables:

| Variable                         | Purpose                                    |
| -------------------------------- | ------------------------------------------ |
| `NEXT_PUBLIC_API_URL`            | External backend API for payments/accounts |
| `NEXT_PUBLIC_STRAPI_URL`         | Strapi CMS endpoint for event content      |
| `NEXT_PUBLIC_SUPABASE_URL`       | Supabase project URL                       |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | Supabase anonymous key                     |
| `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` | Stripe publishable key                     |
| `NEXT_PUBLIC_DOMAIN`             | Application domain                         |

---

## 7. Business Objectives

| Objective                  | Success Metric                             |
| -------------------------- | ------------------------------------------ |
| Increase online donations  | Track donation volume and conversion rates |
| Grow event participation   | Event registration counts                  |
| Build community engagement | User account creation and return visits    |
| Streamline operations      | Reduce manual registration processing      |

---

## 8. Quick Reference: Main Routes

| Route               | Purpose                         | Auth Required |
| ------------------- | ------------------------------- | ------------- |
| `/`                 | Main donation form (home)       | No            |
| `/upcoming-events`  | Event listing                   | No            |
| `/[eventSlug]`      | Dynamic event page              | No            |
| `/book-tickets`     | Ticket registration             | No            |
| `/donation-page`    | Seva donations                  | No            |
| `/puja-services`    | Puja booking                    | No            |
| `/profile`          | User profile & donation history | **Yes**       |
| `/balmukund`        | Children's program              | No            |
| `/youthclub`        | Youth program                   | No            |
| `/toastmasters`     | Public speaking program         | No            |
| `/diwali`           | Diwali festival event           | No            |
| `/janmashtami`      | Janmashtami event               | No            |
| `/ltp`              | Life Transformation Program     | No            |
| `/dallas-yoga-fest` | Yoga festival event             | No            |

---

_This document provides a high-level overview. For detailed code structure, see `04_Code_Structure.md`._
