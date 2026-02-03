# Dependencies & Environment

**Project:** Radha Krishna Temple Digital Platform  
**Package Manager:** pnpm  
**Last Updated:** February 2026

---

## 1. Technology Stack Summary

| Layer             | Technology              | Version | Purpose                                |
| ----------------- | ----------------------- | ------- | -------------------------------------- |
| **Framework**     | Next.js (App Router)    | 15.2.x  | React framework with server components |
| **Runtime**       | React                   | 19.0    | UI library                             |
| **Language**      | TypeScript              | 5.x     | Type safety                            |
| **Styling**       | Tailwind CSS            | 3.4.x   | Utility-first CSS                      |
| **State**         | Zustand                 | 5.x     | Client-side state management           |
| **HTTP**          | Axios                   | 1.7.x   | API requests                           |
| **Forms**         | React Hook Form         | 7.x     | Form management                        |
| **Validation**    | Yup                     | 1.6.x   | Schema validation                      |
| **UI Primitives** | Radix UI                | Various | Accessible components                  |
| **Payments**      | @stripe/react-stripe-js | 3.x     | Stripe Elements                        |
| **Auth**          | @supabase/ssr           | 0.6.x   | Server-side auth                       |

---

## 2. Core Dependencies

### 2.1 Framework & React

```json
{
  "next": "^15.2.0",
  "react": "^19.0.0",
  "react-dom": "^19.0.0",
  "typescript": "^5.0.0"
}
```

### 2.2 Styling

```json
{
  "tailwindcss": "^3.4.0",
  "postcss": "^8.4.0",
  "autoprefixer": "^10.4.0",
  "clsx": "^2.0.0",
  "tailwind-merge": "^2.0.0"
}
```

### 2.3 State Management

```json
{
  "zustand": "^5.0.0"
}
```

### 2.4 Forms & Validation

```json
{
  "react-hook-form": "^7.50.0",
  "yup": "^1.6.0",
  "@hookform/resolvers": "^3.3.0"
}
```

### 2.5 HTTP & API

```json
{
  "axios": "^1.7.0"
}
```

### 2.6 UI Components

```json
{
  "@radix-ui/react-dialog": "^1.0.0",
  "@radix-ui/react-popover": "^1.0.0",
  "@radix-ui/react-select": "^2.0.0",
  "@radix-ui/react-scroll-area": "^1.0.0",
  "@radix-ui/react-slot": "^1.0.0",
  "react-phone-number-input": "^3.3.0",
  "react-datepicker": "^6.0.0"
}
```

### 2.7 Payments

```json
{
  "@stripe/react-stripe-js": "^3.0.0",
  "@stripe/stripe-js": "^4.0.0"
}
```

### 2.8 Authentication

```json
{
  "@supabase/supabase-js": "^2.45.0",
  "@supabase/ssr": "^0.6.0"
}
```

### 2.9 Animations

```json
{
  "aos": "^2.3.4",
  "gsap": "^3.12.0",
  "framer-motion": "^11.0.0"
}
```

### 2.10 Utilities

```json
{
  "date-fns": "^3.0.0",
  "react-toastify": "^10.0.0",
  "lucide-react": "^0.400.0"
}
```

---

## 3. Environment Variables

### 3.1 Required Variables

All environment variables must be set for the application to function:

| Variable                         | Description                   | Example                             |
| -------------------------------- | ----------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL`            | External backend API base URL | `https://api.jkyog.org/api`         |
| `NEXT_PUBLIC_STRAPI_URL`         | Strapi CMS API base URL       | `https://prod-strapi.jkyog.org/api` |
| `NEXT_PUBLIC_SUPABASE_URL`       | Supabase project URL          | `https://xxx.supabase.co`           |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | Supabase anonymous key        | `eyJxxx...`                         |
| `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` | Stripe publishable key        | `pk_live_xxx`                       |
| `NEXT_PUBLIC_DOMAIN`             | Application domain            | `https://radhakrishnatemple.net`    |

### 3.2 Optional Variables

| Variable                | Description           | Default       |
| ----------------------- | --------------------- | ------------- |
| `NEXT_PUBLIC_IMAGE_URL` | CDN prefix for images | Empty (local) |

### 3.3 Environment File Template

Create a `.env.local` file in the project root:

```bash
# ===========================================
# Radha Krishna Temple - Environment Config
# ===========================================

# External Backend API (payments, accounts, registrations)
NEXT_PUBLIC_API_URL=https://api.jkyog.org/api

# Strapi CMS (event content, FAQs, schedules)
NEXT_PUBLIC_STRAPI_URL=https://prod-strapi.jkyog.org/api

# Supabase (authentication)
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Stripe (payments)
NEXT_PUBLIC_STRIPE_PUBLISH_KEY=pk_live_...

# Application
NEXT_PUBLIC_DOMAIN=https://radhakrishnatemple.net

# Optional: Image CDN
NEXT_PUBLIC_IMAGE_URL=
```

---

## 4. Environment-Specific Configuration

### 4.1 Development vs Production

| Variable                         | Development                            | Production                          |
| -------------------------------- | -------------------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL`            | `https://api-stg.jkyog.org/api`        | `https://api.jkyog.org/api`         |
| `NEXT_PUBLIC_STRAPI_URL`         | `https://staging-strapi.jkyog.org/api` | `https://prod-strapi.jkyog.org/api` |
| `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` | `pk_test_xxx`                          | `pk_live_xxx`                       |
| `NEXT_PUBLIC_DOMAIN`             | `http://localhost:3000`                | `https://radhakrishnatemple.net`    |

### 4.2 Vercel Environment Setup

In Vercel dashboard, set environment variables for each environment:

1. **Production** - Use production API URLs and live Stripe key
2. **Preview** - Use staging API URLs and test Stripe key
3. **Development** - Same as Preview

---

## 5. External Services

### 5.1 Service Dependencies

```mermaid
flowchart LR
    subgraph ThisRepo["This Repository"]
        NextJS[Next.js App]
    end

    subgraph External["External Services"]
        Supabase[(Supabase)]
        Strapi[(Strapi CMS)]
        Backend[(Backend API)]
        Stripe[(Stripe)]
        PayPal[(PayPal)]
    end

    NextJS -->|Auth| Supabase
    NextJS -->|Content| Strapi
    NextJS -->|Business Logic| Backend
    NextJS -->|Payments| Stripe
    NextJS -->|Payments| PayPal
```

### 5.2 Service URLs

| Service         | Environment | URL                                |
| --------------- | ----------- | ---------------------------------- |
| **Supabase**    | All         | `https://[project-id].supabase.co` |
| **Strapi CMS**  | Production  | `https://prod-strapi.jkyog.org`    |
| **Strapi CMS**  | Staging     | `https://staging-strapi.jkyog.org` |
| **Backend API** | Production  | `https://api.jkyog.org`            |
| **Backend API** | Staging     | `https://api-stg.jkyog.org`        |
| **Stripe**      | Production  | Uses live keys                     |
| **Stripe**      | Development | Uses test keys                     |

### 5.3 Service Responsibilities

| Service         | What It Handles                                  | What This App Does                         |
| --------------- | ------------------------------------------------ | ------------------------------------------ |
| **Supabase**    | User sessions, OAuth flow                        | Calls auth SDK methods                     |
| **Strapi CMS**  | Event content, FAQs, schedules                   | Fetches via REST API                       |
| **Backend API** | Payment processing, user accounts, registrations | Sends form data, receives responses        |
| **Stripe**      | Card payment processing                          | Renders Stripe Elements, confirms payments |
| **PayPal**      | PayPal payment processing                        | Redirects to PayPal, executes on callback  |

---

## 6. Development Setup

### 6.1 Prerequisites

- Node.js 18.x or later
- pnpm 8.x or later
- Git

### 6.2 Installation Steps

```bash
# 1. Clone the repository
git clone [repository-url]
cd radhakrishnatemple2.0

# 2. Install dependencies
pnpm install

# 3. Copy environment template
cp .env.example .env.local

# 4. Fill in environment variables
# Edit .env.local with your values

# 5. Start development server
pnpm dev
```

### 6.3 Available Scripts

| Script       | Command           | Description                          |
| ------------ | ----------------- | ------------------------------------ |
| `dev`        | `pnpm dev`        | Start development server (port 3000) |
| `build`      | `pnpm build`      | Build for production                 |
| `start`      | `pnpm start`      | Start production server              |
| `lint`       | `pnpm lint`       | Run ESLint                           |
| `type-check` | `pnpm type-check` | Run TypeScript compiler              |

---

## 7. Deployment

### 7.1 Vercel Deployment

The application is deployed on Vercel with automatic deployments:

| Branch           | Environment | URL                        |
| ---------------- | ----------- | -------------------------- |
| `main`           | Production  | `radhakrishnatemple.net`   |
| `develop`        | Preview     | Auto-generated preview URL |
| Feature branches | Preview     | Auto-generated preview URL |

### 7.2 Build Configuration

```json
// next.config.ts essentials
{
  "output": "standalone",
  "images": {
    "remotePatterns": [{ "hostname": "prod-strapi.jkyog.org" }, { "hostname": "*.supabase.co" }]
  }
}
```

### 7.3 Deployment Checklist

Before deploying to production:

- [ ] All environment variables set in Vercel
- [ ] Using production API URLs (not staging)
- [ ] Using live Stripe key (not test)
- [ ] `NEXT_PUBLIC_DOMAIN` set to production URL
- [ ] Build passes locally (`pnpm build`)
- [ ] No TypeScript errors (`pnpm type-check`)

---

## 8. Troubleshooting

### 8.1 Common Issues

| Issue                                         | Cause                     | Solution                               |
| --------------------------------------------- | ------------------------- | -------------------------------------- |
| "Cannot read properties of undefined" on auth | Missing Supabase env vars | Check `NEXT_PUBLIC_SUPABASE_*` vars    |
| Events not loading                            | Wrong Strapi URL          | Verify `NEXT_PUBLIC_STRAPI_URL`        |
| Payments failing                              | Wrong Stripe key          | Check `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` |
| API errors                                    | Backend URL mismatch      | Verify `NEXT_PUBLIC_API_URL`           |
| CORS errors                                   | Domain mismatch           | Check `NEXT_PUBLIC_DOMAIN`             |

### 8.2 Verifying Environment

```typescript
// Quick check in browser console
console.log({
  api: process.env.NEXT_PUBLIC_API_URL,
  strapi: process.env.NEXT_PUBLIC_STRAPI_URL,
  supabase: process.env.NEXT_PUBLIC_SUPABASE_URL,
  stripe: process.env.NEXT_PUBLIC_STRIPE_PUBLISH_KEY?.slice(0, 10) + '...',
  domain: process.env.NEXT_PUBLIC_DOMAIN,
});
```

---

## 9. Security Notes

### 9.1 Public vs Private Keys

| Variable               | Type    | Safe to Expose?             |
| ---------------------- | ------- | --------------------------- |
| `NEXT_PUBLIC_*`        | Public  | Yes - designed for browser  |
| `SUPABASE_SERVICE_KEY` | Private | **NO** - server only        |
| `STRIPE_SECRET_KEY`    | Private | **NO** - never in this repo |

### 9.2 Sensitive Data Handling

- **Never commit `.env.local`** - it's in `.gitignore`
- **Never log tokens** - avoid `console.log(accessToken)`
- **Payment data** - never touches our servers (handled by Stripe)
- **User passwords** - not stored here (JKYog SSO handles auth)

---

_For architecture details, see `03_Architecture.md`._
