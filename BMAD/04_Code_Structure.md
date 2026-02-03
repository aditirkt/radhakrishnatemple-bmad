# Code Structure

**Project:** Radha Krishna Temple Digital Platform  
**Framework:** Next.js 15 (App Router)  
**Last Updated:** February 2026

---

## 1. Repository Overview

```
radhakrishnatemple2.0/
├── app/                    # Next.js App Router pages (entry points)
├── src/                    # Application source code
│   ├── api/                # API client functions
│   ├── components/         # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility libraries
│   ├── modules/            # Feature modules (self-contained)
│   ├── pages-ui/           # Page-level UI components (the "views")
│   ├── styles/             # Global CSS
│   ├── types/              # TypeScript type definitions
│   ├── utils/              # Helper functions and constants
│   └── zustand/            # Global state stores
├── public/                 # Static assets (images, fonts)
├── _bmad/                  # BMAD methodology templates
├── _bmad-output/           # Generated BMAD documentation
└── BMAD/                   # Project documentation
```

---

## 2. Core Directories Explained

### 2.1 `app/` — Route Definitions (Entry Points)

The `app/` directory uses **Next.js 15 App Router** conventions. Each folder represents a route, and `page.tsx` files define the page component.

```
app/
├── page.tsx                     # Home page (donation form)
├── layout.tsx                   # Root layout (header, footer, providers)
├── [eventSlug]/                 # Dynamic event pages (e.g., /diwali, /ltp)
│   └── page.tsx
├── auth/callback/               # OAuth callback handler
├── profile/                     # User profile (auth required)
├── book-tickets/                # Ticket registration flow
├── donation-page/               # Seva donation listings
├── puja-services/               # Puja booking form
├── puja-payment/                # Puja payment processing
├── upcoming-events/             # Events listing
├── balmukund/                   # Children's program
│   └── registration/            # Bal Mukund registration
├── youthclub/                   # Youth program
├── toastmasters/                # Toastmasters program
├── dallas-yoga-fest/            # Yoga festival
│   └── health-fair/             # Health fair sub-page
├── diwali/                      # Diwali event
├── janmashtami/                 # Janmashtami event
├── sanskriti/                   # Cultural games/contests
│   ├── all-rules/
│   ├── carrom-rules/
│   ├── chess-rules/
│   ├── contests/
│   └── terms-and-conditions/
├── ltp/                         # Life Transformation Program
├── media/                       # Media gallery
├── temple-social-media/         # Social links
└── texas-flood-relief/          # Relief campaign
```

**Pattern:** Many pages use a split pattern:

- `page.server.tsx` — Server-side data fetching
- `page.client.tsx` — Client-side interactive component
- `page.tsx` — Composition of server + client

---

### 2.2 `src/api/` — API Client Layer

All backend communication lives here. Functions call the external backend API and Strapi CMS.

```
src/api/
├── api.ts                      # Base API utilities
├── axios.ts                    # Axios instance with interceptors
├── debug.ts                    # Debug logging utilities
├── events.ts                   # Event data fetching (Strapi)
├── donation/                   # Donation-related API calls
│   ├── create-donation.ts      # Create Stripe PaymentIntent
│   ├── create-subscription.ts  # Create recurring donation
│   ├── donations-history.ts    # Fetch donation history
│   ├── execute-payment.ts      # Execute PayPal payment
│   └── get-subscription-details.ts
└── user-account/               # User account API calls
    ├── account-details.ts      # Get/update user profile
    └── user-avatar.ts          # Avatar upload/delete
```

**Key endpoints used:**

- `/payment/create-donation-payment` — Stripe payments
- `/subscription/create-subscription` — Recurring donations
- `/paypal/execute-payment` — PayPal processing
- `/account/get-account-details` — User profile
- `/event-registration/create-event-registration` — Event signup

---

### 2.3 `src/components/` — Reusable UI Components

Generic, reusable components used across the application.

```
src/components/
├── avatar/                     # User avatar display
├── button/                     # Primary button component
├── checkbox/                   # Checkbox input
├── custom-select/              # Custom dropdown
├── datepicker/                 # Date selection
├── heading/                    # Typography headings
├── icons/                      # Icon components (Apple, Google, arrows, etc.)
├── input/                      # Text input fields
├── layout/                     # Layout components
│   ├── auth-layout/            # Authenticated layout wrapper
│   └── header/                 # Site header with auth
├── loading-screen/             # Loading spinner/skeleton
├── modal/                      # Modal dialogs
│   ├── ImageModal.tsx          # Image lightbox
│   ├── modal.tsx               # Base modal
│   └── sign-in-view.tsx        # Sign-in prompt
├── personal-information/       # Personal info form section
├── phone-input-container/      # Phone number input
├── radio/ & radio-group/       # Radio button components
├── select/                     # Select dropdown
├── sunday-calendar/            # Custom calendar for Sundays
├── switch/                     # Toggle switch
├── table/                      # Table components
├── time-picker/                # Time selection
├── ui/                         # Shadcn/Radix-based UI primitives
│   ├── card.tsx
│   ├── command.tsx
│   ├── dialog.tsx
│   ├── phone-input.tsx
│   ├── popover.tsx
│   ├── scroll-area.tsx
│   ├── shad-button.tsx
│   └── shad-input.tsx
└── WeeklyPujaTag.tsx           # Weekly puja badge
```

---

### 2.4 `src/pages-ui/` — Page-Level Views (Core Logic Lives Here)

**This is where most feature code resides.** Each subfolder contains the UI and logic for a specific page or feature.

```
src/pages-ui/
├── auth/                       # Auth callback handling
├── layout/                     # Layout components (8 files)
│
├── make-donation/              # 💰 MAIN DONATION FLOW
│   ├── donation-form/          # Multi-step donation form
│   │   ├── index.tsx           # Form container
│   │   ├── amount.tsx          # Amount selection step
│   │   ├── checkout-form.tsx   # Personal info step
│   │   ├── payment.tsx         # Payment method selection
│   │   ├── submit.tsx          # Form submission
│   │   ├── success-donation.tsx# Success screen
│   │   ├── types.ts            # Form types
│   │   └── validation.ts       # Yup schemas
│   └── seva-picker/            # Seva selection widget
│
├── donation-page/              # 💰 SEVA DONATIONS PAGE
│   └── sevas-donations/        # Seva listings and selection
│
├── book-tickets/               # 🎫 TICKET BOOKING
│   ├── TicketsRegistration.tsx # Main registration component
│   ├── components/
│   │   ├── DateSelectionSection.tsx
│   │   ├── TicketSelection.tsx
│   │   ├── RegistrantForm.tsx
│   │   ├── KidsForm.tsx
│   │   ├── PaymentSummary.tsx
│   │   └── GarbaWorkshopSection.tsx
│   ├── types/                  # Ticket types
│   └── utils/                  # Date/validation helpers
│
├── profile/                    # 👤 USER PROFILE
│   ├── index.tsx               # Profile page container
│   ├── left-part/              # Profile sidebar
│   └── right-part/
│       ├── details-tab/        # Personal details editing
│       │   ├── personal-details.tsx
│       │   ├── user-avatar.tsx
│       │   └── validation.ts
│       └── history-tab/        # Donation history
│           └── history-table/  # Paginated history table
│
├── puja-services/              # 🙏 PUJA BOOKING
│   ├── registration.tsx        # Puja registration form
│   └── sponsorship.tsx         # Sponsorship options
│
├── puja-payment/               # 🙏 PUJA PAYMENT
│   ├── HeroSection.tsx
│   ├── registration.tsx
│   └── sponsorship.tsx
│
├── payment-summary/            # 💳 SHARED PAYMENT COMPONENTS
│   ├── checkout-form.tsx
│   └── payment-summary.tsx
│
├── upcoming-events/            # 📅 EVENTS LISTING
│   ├── Events.tsx
│   ├── HeroSection.tsx
│   ├── CommunityOfferings.tsx
│   └── UpcomingEvents.tsx
│
├── event-pages/                # 📅 GENERIC EVENT COMPONENTS
│   ├── HeroSection.tsx
│   ├── DescriptionSection.tsx
│   ├── ScheduleSection.tsx
│   ├── Gallery.tsx
│   ├── Faq.tsx
│   ├── Registration.tsx
│   ├── sponsorship.tsx
│   └── broadcast.tsx
│
├── balmukund/                  # 👶 CHILDREN'S PROGRAM (13 files)
├── youthclub/                  # 🧑 YOUTH PROGRAM (9 files)
├── toastmasters/               # 🎤 TOASTMASTERS (11 files)
├── prem-yoga/                  # 🧘 YOGA CLASSES (12 files)
├── dallas-yoga-fest/           # 🧘 YOGA FESTIVAL (17 files)
├── diwali/                     # 🪔 DIWALI EVENT (13 files)
├── janmashtami/                # 🎂 JANMASHTAMI (16 files)
├── sanskriti/                  # 🎲 CULTURAL GAMES (16 files)
├── ltp-2025/                   # 🧘 LIFE TRANSFORMATION (52 files)
├── media/                      # 📸 MEDIA GALLERY
├── temple-social-media/        # 📱 SOCIAL LINKS
└── texas-flood-relief/         # 🌊 RELIEF CAMPAIGN
```

---

### 2.5 `src/modules/` — Feature Modules

Self-contained feature modules with components and context.

```
src/modules/
└── events/
    ├── components/
    │   ├── EventNotFound.tsx    # 404 for events
    │   ├── EventPage.tsx        # Server component wrapper
    │   └── EventPageClient.tsx  # Client-side event page
    └── context/
        └── EventContext.tsx     # Event data context provider
```

---

### 2.6 `src/zustand/` — Global State Management

Zustand stores for application-wide state.

```
src/zustand/
├── auth-store.ts               # Authentication state (tokens, user)
├── user-store.ts               # User profile data
├── loading-store.ts            # Global loading state
└── modal-store.ts              # Modal visibility state
```

---

### 2.7 `src/utils/` — Utilities and Helpers

```
src/utils/
├── constants/                  # App constants
│   ├── api-urls.ts             # API endpoint URLs
│   ├── billing-options.ts      # Recurring billing periods
│   ├── payment-options.ts      # Payment method options
│   └── regex.ts                # Validation regex patterns
├── supabase/                   # Supabase client setup
│   ├── client.ts               # Browser client
│   ├── server.ts               # Server client
│   └── middleware.ts           # Auth middleware
├── validation/                 # Validation helpers
│   ├── name.ts
│   ├── no-special-characters.ts
│   └── numbers-only.ts
├── date-utils.ts               # Date formatting
├── event-utils.ts              # Event data helpers
├── format-date.ts              # Date display formatting
├── format-phone-number.ts      # Phone formatting
├── format-price.ts             # Currency formatting
├── helpers.ts                  # General helpers
├── icons.ts                    # Icon utilities
├── metatags.ts                 # SEO metadata generation
├── seva-url-helper.ts          # Seva URL construction
├── sunday-date-helper.ts       # Sunday date calculations
└── tailwind.ts                 # Tailwind class utilities
```

---

### 2.8 `src/types/` — TypeScript Definitions

```
src/types/
├── component.ts                # Shared component props
├── event.ts                    # Event data types
├── icons.ts                    # Icon type definitions
├── user-account-details.ts     # User profile types
└── yup/
    └── index.d.ts              # Yup type extensions
```

---

### 2.9 `src/hooks/` — Custom React Hooks

```
src/hooks/
├── use-block-scroll.ts         # Prevent body scroll (modals)
├── use-breakpoint.ts           # Responsive breakpoint detection
├── use-click-outside.ts        # Click outside detection
├── use-gsap-animation.ts       # GSAP animation helpers
└── use-is-mount.tsx            # First mount detection
```

---

## 3. Quick Reference: Where to Find Things

| Looking for...            | Location                       |
| ------------------------- | ------------------------------ |
| Route definition          | `app/[route]/page.tsx`         |
| Page UI/logic             | `src/pages-ui/[feature]/`      |
| Reusable components       | `src/components/`              |
| API calls                 | `src/api/`                     |
| Global state              | `src/zustand/`                 |
| TypeScript types          | `src/types/`                   |
| Utility functions         | `src/utils/`                   |
| Constants (URLs, options) | `src/utils/constants/`         |
| Supabase config           | `src/utils/supabase/`          |
| Form validation           | `src/pages-ui/*/validation.ts` |
| Static assets             | `public/`                      |

---

## 4. Key Files for New Developers

| File                           | Purpose                               |
| ------------------------------ | ------------------------------------- |
| `app/layout.tsx`               | Root layout, global providers         |
| `src/api/axios.ts`             | API client configuration              |
| `src/zustand/auth-store.ts`    | Auth state management                 |
| `src/utils/supabase/client.ts` | Supabase browser client               |
| `src/pages-ui/make-donation/`  | Main donation flow (study this first) |
| `src/modules/events/`          | Event page rendering logic            |
| `tailwind.config.ts`           | Tailwind CSS configuration            |
| `next.config.ts`               | Next.js configuration                 |

---

## 5. Naming Conventions

| Convention             | Example                                |
| ---------------------- | -------------------------------------- |
| Route folders          | kebab-case (`book-tickets/`)           |
| Component files        | PascalCase (`TicketSelection.tsx`)     |
| Utility files          | kebab-case (`format-date.ts`)          |
| Type files             | kebab-case (`user-account-details.ts`) |
| Store files            | kebab-case with `-store` suffix        |
| Page client components | `page.client.tsx`                      |
| Page server components | `page.server.tsx`                      |

---

_For system overview and features, see `01_System_Overview.md`._
