# Architecture

**Project:** Radha Krishna Temple Digital Platform  
**Architecture Type:** Split-Stack Hybrid (Webflow + Next.js)  
**Last Updated:** February 2026

---

## 1. High-Level Architecture

The Radha Krishna Temple website uses a **split-stack architecture** where different parts of the website are served by different platforms. This is not a single monolithic application—traffic is routed to different systems based on the URL path.

```
                         ┌─────────────────────────────────┐
                         │          USER REQUEST           │
                         │    radhakrishnatemple.net/*     │
                         └───────────────┬─────────────────┘
                                         │
                                         ▼
                         ┌─────────────────────────────────┐
                         │     CLOUDFLARE (CDN + Router)   │
                         │                                 │
                         │  Routes traffic based on URL:   │
                         └───────────┬─────────┬───────────┘
                                     │         │
                    ┌────────────────┘         └────────────────┐
                    ▼                                           ▼
    ┌───────────────────────────────┐       ┌───────────────────────────────┐
    │           WEBFLOW             │       │    VERCEL (This Repository)   │
    │       (Marketing Site)        │       │        Next.js 15 App         │
    │                               │       │                               │
    │  • Home page (/)              │       │  • /donation                  │
    │  • About Us                   │       │  • /profile                   │
    │  • Temple History             │       │  • /upcoming-events           │
    │  • Contact                    │       │  • /[eventSlug]               │
    │  • Blog/News                  │       │  • /book-tickets              │
    │  • Static marketing pages     │       │  • /puja-services             │
    └───────────────────────────────┘       └───────────────────────────────┘
```

---

## 2. Platform Responsibilities

### 2.1 Webflow (Marketing)

Webflow handles the **static marketing content** that doesn't require dynamic functionality:

| Content Type  | Examples                       |
| ------------- | ------------------------------ |
| Landing pages | Home, About, Contact           |
| Informational | Temple history, directions     |
| Blog/News     | Temple announcements, articles |
| SEO content   | Marketing landing pages        |

**Why Webflow?** Non-technical staff can update marketing content without developer involvement.

### 2.2 Next.js on Vercel (Application)

This repository handles all **functional features** requiring:

- User authentication
- Payment processing
- Dynamic data from CMS
- Form submissions
- User accounts

| Feature   | Route                              | Description                  |
| --------- | ---------------------------------- | ---------------------------- |
| Donations | `/`, `/donation-page`              | Stripe/PayPal payment flows  |
| Events    | `/upcoming-events`, `/[eventSlug]` | Dynamic event pages from CMS |
| Profile   | `/profile`                         | User account management      |
| Tickets   | `/book-tickets`                    | Event registration           |
| Puja      | `/puja-services`                   | Ceremony booking             |
| Programs  | `/balmukund`, `/youthclub`, etc.   | Community program pages      |

### 2.3 Cloudflare (Traffic Router)

Cloudflare sits in front of both platforms and routes requests:

```
URL Pattern                    → Destination
─────────────────────────────────────────────
/                              → Webflow
/about, /contact, /blog/*      → Webflow
/donation, /profile, /auth/*   → Vercel (Next.js)
/upcoming-events, /book-tickets → Vercel (Next.js)
/[any-event-slug]              → Vercel (Next.js)
```

---

## 3. The Webflow ↔ Next.js ↔ Supabase Relationship

Understanding how these three systems interact is critical:

```mermaid
flowchart TB
    subgraph User["👤 User Browser"]
        Browser[Browser]
    end

    subgraph Cloudflare["☁️ Cloudflare CDN"]
        Router[Traffic Router]
    end

    subgraph Webflow["📄 Webflow"]
        Marketing[Static Marketing Pages]
    end

    subgraph Vercel["⚡ Vercel"]
        NextJS[Next.js 15 App]

        subgraph Features["App Features"]
            Donations[Donation Forms]
            Events[Event Pages]
            Profile[User Profile]
            Booking[Ticket Booking]
        end
    end

    subgraph Supabase["🔐 Supabase"]
        Auth[Authentication]
        Session[Session Management]
    end

    subgraph ExternalSSO["🔑 JKYog SSO"]
        SSO[OAuth Provider]
    end

    subgraph Strapi["📚 Strapi CMS"]
        Content[Event Content, FAQs, Schedules]
    end

    subgraph Backend["🖥️ External Backend API"]
        Payments[Payment Processing]
        Accounts[User Accounts]
        Registrations[Event Registrations]
    end

    Browser --> Router
    Router -->|Marketing URLs| Marketing
    Router -->|App URLs| NextJS

    NextJS --> Features
    NextJS -->|Auth Flow| Auth
    Auth -->|OAuth| SSO
    SSO -->|Callback| Auth
    Auth -->|Session Token| Session

    NextJS -->|Fetch Events| Content
    NextJS -->|API Calls| Payments
    NextJS -->|API Calls| Accounts
    NextJS -->|API Calls| Registrations
```

### 3.1 Authentication Flow (Supabase + JKYog SSO)

The authentication uses **external SSO** with Supabase managing sessions:

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   User       │     │  JKYog SSO   │     │  /auth/      │     │  Supabase    │
│   clicks     │────▶│  (External)  │────▶│  callback    │────▶│  Session     │
│   "Login"    │     │  OAuth Flow  │     │  page.tsx    │     │  Created     │
└──────────────┘     └──────────────┘     └──────────────┘     └──────────────┘
                                                │
                                                ▼
                                    ┌──────────────────────┐
                                    │  Zustand auth-store  │
                                    │  stores token in     │
                                    │  client state        │
                                    └──────────────────────┘
```

**Key Points:**

- **Webflow pages have NO authentication** - users browsing marketing pages are anonymous
- **Authentication only exists in Next.js** - the `/auth/callback` route handles OAuth
- **Supabase manages sessions** - tokens are stored server-side with Supabase
- **Zustand syncs to client** - the `auth-store` keeps the client in sync

### 3.2 Data Flow Summary

| Data Type           | Source               | Consumer                 |
| ------------------- | -------------------- | ------------------------ |
| Marketing content   | Webflow CMS          | Webflow pages            |
| Event content       | Strapi CMS           | Next.js event pages      |
| User authentication | JKYog SSO → Supabase | Next.js protected routes |
| Payment processing  | External Backend API | Next.js donation forms   |
| User account data   | External Backend API | Next.js profile page     |

---

## 4. Payment Flow Architecture

### 4.1 Complete Payment Data Flow

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Donation Form
    participant API as 🖥️ Backend API
    participant Stripe as 💳 Stripe
    participant PayPal as 🅿️ PayPal
    participant Email as 📧 Email Service

    Note over User,Email: STRIPE PAYMENT FLOW
    User->>Form: Fill donation details
    Form->>API: POST /payment/create-donation-payment
    API->>Stripe: Create PaymentIntent
    Stripe-->>API: Return clientSecret
    API-->>Form: Return clientSecret
    Form->>Stripe: confirmPayment(clientSecret)
    Stripe-->>Form: Payment confirmed
    Form->>User: Show success screen
    API->>Email: Send confirmation email

    Note over User,Email: PAYPAL PAYMENT FLOW
    User->>Form: Fill donation details
    Form->>API: POST /payment/create-donation-payment
    API->>PayPal: Create payment
    PayPal-->>API: Return approvalUrl
    API-->>Form: Return approvalUrl
    Form->>PayPal: Redirect user to PayPal
    PayPal-->>Form: User approves, redirect back
    Form->>API: POST /paypal/execute-payment
    API->>PayPal: Execute payment
    PayPal-->>API: Payment complete
    API-->>Form: Success response
    Form->>User: Show success screen
```

### 4.2 Stripe Payment Intent Flow

For credit/debit card payments via Stripe:

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Donation Form  │     │  Backend API    │     │     Stripe      │
│  (Next.js)      │     │  (External)     │     │                 │
├─────────────────┤     ├─────────────────┤     ├─────────────────┤
│                 │     │                 │     │                 │
│ 1. User fills   │     │                 │     │                 │
│    form data    │     │                 │     │                 │
│       │         │     │                 │     │                 │
│       ▼         │     │                 │     │                 │
│ 2. Submit ──────┼────▶│ 3. Create      │     │                 │
│                 │     │    PaymentIntent├────▶│ 4. Generate     │
│                 │     │                 │     │    clientSecret │
│                 │     │                 │◀────┤                 │
│ 5. Receive ◀────┼─────┤    Return      │     │                 │
│    clientSecret │     │    clientSecret │     │                 │
│       │         │     │                 │     │                 │
│       ▼         │     │                 │     │                 │
│ 6. Stripe       │     │                 │     │                 │
│    Elements ────┼─────┼─────────────────┼────▶│ 7. Process      │
│    confirmPayment     │                 │     │    payment      │
│                 │     │                 │     │                 │
│ 8. Success ◀────┼─────┼─────────────────┼─────┤                 │
│    screen       │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 4.3 PayPal Redirect Flow

For PayPal payments (redirect-based):

```
Form → Backend (get approvalUrl) → Redirect to PayPal → User approves
    → Redirect back to app → Backend (executePayment) → Success screen
```

---

## 5. State Management Architecture

### 5.1 Zustand Stores

The application uses Zustand for client-side state management with domain-specific stores:

```
src/zustand/
├── auth-store.ts      # Authentication state
│   ├── isAuth: boolean
│   ├── accessToken: string | null
│   ├── setAuth(token)
│   └── signOut()
│
├── user-store.ts      # User profile & history
│   ├── accountDetails: UserAccountDetails
│   ├── donationHistory: Transaction[]
│   ├── fetchAccountDetails()
│   └── fetchDonationHistory()
│
├── modal-store.ts     # UI modal state
│   ├── isOpen: boolean
│   └── handleModalOpen(view)
│
└── loading-store.ts   # Global loading
    ├── isLoading: boolean
    └── toggleLoading()
```

### 5.2 Store Dependencies

```
┌─────────────────┐
│   auth-store    │◄─────────────────┐
│   (tokens)      │                  │
└────────┬────────┘                  │
         │                           │
         │ provides token            │ reads token
         ▼                           │
┌─────────────────┐         ┌────────┴────────┐
│   user-store    │         │   API calls     │
│   (profile)     │         │   (donations,   │
└────────┬────────┘         │   events, etc.) │
         │                  └─────────────────┘
         │ uses
         ▼
┌─────────────────┐
│  loading-store  │
│  (UI spinners)  │
└─────────────────┘
```

---

## 6. API Architecture

### 6.1 Dual API Clients

The application communicates with two different backends:

```typescript
// src/api/axios.ts

// Strapi CMS - for event content
export const strapi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STRAPI_URL,
});

// External Backend - for payments, accounts, registrations
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});
```

### 6.2 API Endpoint Categories

| Category        | Base URL                   | Purpose        | Example Endpoints          |
| --------------- | -------------------------- | -------------- | -------------------------- |
| **Strapi CMS**  | `NEXT_PUBLIC_STRAPI_URL`   | Event content  | `/events`, `/faqs`         |
| **Backend API** | `NEXT_PUBLIC_API_URL`      | Business logic | `/payment/*`, `/account/*` |
| **Supabase**    | `NEXT_PUBLIC_SUPABASE_URL` | Auth only      | Auth SDK methods           |

### 6.3 Key API Endpoints

| Endpoint                                        | Method | Purpose                     |
| ----------------------------------------------- | ------ | --------------------------- |
| `/payment/create-donation-payment`              | POST   | Create Stripe PaymentIntent |
| `/subscription/create-subscription`             | POST   | Create recurring donation   |
| `/paypal/execute-payment`                       | POST   | Execute PayPal payment      |
| `/account/get-account-details`                  | GET    | Fetch user profile          |
| `/account/update-account-details`               | PUT    | Update user profile         |
| `/event-registration/create-event-registration` | POST   | Register for event          |

---

## 7. Developer Implications

### 7.1 Working with the Split Architecture

| Concern                | Impact                                    | How to Handle                    |
| ---------------------- | ----------------------------------------- | -------------------------------- |
| **Header/Footer sync** | Must visually match Webflow               | Manual sync when Webflow updates |
| **Session isolation**  | Auth only exists in Next.js               | Users on Webflow are anonymous   |
| **SEO coordination**   | Two platforms = two sitemaps              | Coordinate via Cloudflare        |
| **Routing conflicts**  | Don't create routes that exist in Webflow | Check Webflow routes first       |

### 7.2 Adding New Features

1. **If it needs auth/payments/dynamic data** → Add to Next.js (this repo)
2. **If it's static marketing content** → Add to Webflow
3. **If it's event content** → Add to Strapi CMS
4. **If it's new business logic** → Coordinate with backend API team

---

## 8. Security Boundaries

| Boundary             | Protection Level    | Notes                                       |
| -------------------- | ------------------- | ------------------------------------------- |
| **Payment data**     | PCI compliant       | Never touches our servers (Stripe Elements) |
| **User tokens**      | Supabase managed    | Server-side session storage                 |
| **API calls**        | Token-authenticated | Bearer token in headers                     |
| **Protected routes** | Client-side         | `/profile` redirects if not auth'd          |

**Known Limitation:** Route protection is client-side only. A malicious user could briefly see protected content before redirect. Recommended fix: Add Next.js middleware for server-side protection.

---

_For environment setup and dependencies, see `07_Dependencies_Environment.md`._
