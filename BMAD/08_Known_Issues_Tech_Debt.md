# Known Issues & Technical Debt

**Source:** BMAD Method validation reports, Architecture document, Epic 5 (Technical Improvements)  
**Last Updated:** February 2026

---

## Executive Summary

This document consolidates all known issues, technical debt, and security vulnerabilities identified during the BMAD architecture review. Items are categorized by severity and type, with specific attention to **critical security risks** that should be addressed immediately.

---

## 1. Critical Security Risks

### 1.1 Authentication Tokens Exposed in URL Parameters

| Attribute         | Details                                                                                                     |
| ----------------- | ----------------------------------------------------------------------------------------------------------- |
| **Severity**      | **CRITICAL**                                                                                                |
| **Location**      | `/auth/callback` route, SSO integration                                                                     |
| **Current State** | Tokens are passed via URL query parameters after SSO authentication                                         |
| **Risk**          | Browser history, server logs, referrer headers, and shared links can expose authentication tokens           |
| **Attack Vector** | Session hijacking via browser history inspection, log file access, or man-in-the-middle on referrer headers |

**Evidence from Architecture Review:**

> "Tokens received via URL query params (known limitation)"  
> "Security risk (browser history, logs)"

**Recommended Fix:**

- Implement PKCE (Proof Key for Code Exchange) flow
- Use hash fragments (`#access_token=...`) instead of query params
- Store tokens in httpOnly cookies where possible
- Minimize localStorage usage for sensitive data

**Reference:** Epic 5, Story 5.2 - Secure Token Handling

---

### 1.2 Client-Side Only Route Protection

| Attribute         | Details                                                                                      |
| ----------------- | -------------------------------------------------------------------------------------------- |
| **Severity**      | **HIGH**                                                                                     |
| **Location**      | `src/components/layout/index.tsx` (protectedRoutes array)                                    |
| **Current State** | Route protection is implemented client-side only                                             |
| **Risk**          | Unauthorized users can briefly view protected content before JavaScript redirects them       |
| **Attack Vector** | Disable JavaScript, slow network connections, or direct URL access to view protected content |

**Evidence from Architecture Review:**

> "Client-side route protection - Routes can be accessed briefly before redirect"  
> "Currently client-side only. Server-side middleware recommended for future."

**Protected Routes Affected:**

- `/profile` - Contains personal user information and donation history

**Recommended Fix:**

- Create `middleware.ts` in the project root
- Use Supabase server client to verify session before rendering
- Configure matcher for all protected routes

**Reference:** Epic 5, Story 5.1 - Implement Server-Side Route Protection; Epic 2, Story 2.F1

---

## 2. Architecture Limitations

| Limitation               | Risk Level | Impact                                                   | Recommended Fix                                                               |
| ------------------------ | ---------- | -------------------------------------------------------- | ----------------------------------------------------------------------------- |
| **No webhook handlers**  | High       | Payment status relies solely on client-side confirmation | Add `app/api/webhooks/stripe/route.ts` and `app/api/webhooks/paypal/route.ts` |
| **Backend out-of-repo**  | Medium     | Payment logic not version-controlled in this repository  | Document API contracts clearly                                                |
| **Webflow/Vercel split** | Medium     | SEO and routing complexity                               | Use Cloudflare for unified routing                                            |
| **Multiple CMS sources** | Low        | Content consistency challenges                           | Standardize on Strapi for app content                                         |

### 2.1 Missing Payment Webhooks (High Priority)

**Current State:** Payment confirmation relies entirely on client-side callbacks.

**Risk:**

- Failed client-side callbacks can result in successful payments not being recorded
- No retry mechanism for failed payment status updates
- No server-side validation of payment completion

**Recommended Fix:**

- Create webhook endpoints with signature verification
- Implement idempotent payment status handlers
- Add reconciliation logic for failed callbacks

**Reference:** Epic 5, Story 5.3 - Add Payment Webhook Handlers

---

## 3. Code Quality Debt

### High Priority Items

| Issue                         | Location                        | Impact                              | Recommended Fix                             |
| ----------------------------- | ------------------------------- | ----------------------------------- | ------------------------------------------- |
| **Duplicated checkout forms** | Multiple donation flows         | Maintenance burden, inconsistent UX | Extract shared `src/components/checkout/`   |
| **Small touch targets**       | Various buttons and form inputs | Accessibility issues on mobile      | Enforce 48px minimum touch targets          |
| **Missing form persistence**  | All multi-step forms            | User frustration on page refresh    | Add `useFormPersistence` hook               |
| **Generic error messages**    | Form validation throughout      | Poor user experience                | Implement friendly, specific error messages |
| **Basic success screens**     | Payment confirmations           | Missed engagement opportunity       | Create celebratory success states           |

### Medium Priority Items

| Issue                       | Location                     | Impact                               | Recommended Fix                                   |
| --------------------------- | ---------------------------- | ------------------------------------ | ------------------------------------------------- |
| **Verbose console logging** | Auth, events, donation flows | Security risk, noisy production logs | Create `src/utils/logger.ts`, gate by environment |

### Low Priority Items

| Issue                         | Location                                            | Impact                  | Recommended Fix                                       |
| ----------------------------- | --------------------------------------------------- | ----------------------- | ----------------------------------------------------- |
| **Duplicated event fetching** | `src/api/events.ts`, direct fetches in components   | Code inconsistency      | Consolidate to single pattern, create `useEvent` hook |
| **Mixed SEO patterns**        | Some pages use `next/head`, others use metadata API | Technical inconsistency | Standardize on Next.js metadata API                   |

---

## 4. Performance Debt

| Issue                         | Impact                                     | Metrics                                  | Recommended Fix                              |
| ----------------------------- | ------------------------------------------ | ---------------------------------------- | -------------------------------------------- |
| **Large public/ assets**      | Slow builds, large bundle size             | 534 files (182 jpg, 145 webp, 71 JPG...) | Move to CDN (Cloudinary), optimize images    |
| **Heavy animation libraries** | Performance degradation on low-end devices | Multiple libs: AOS, GSAP, Framer Motion  | Lazy load animations, reduce usage           |
| **Hardcoded route lists**     | Doesn't scale with app growth              | Manual maintenance required              | Use route metadata or config-driven approach |

### Performance Targets (Not Yet Measured)

| Metric                       | Target | Current Status |
| ---------------------------- | ------ | -------------- |
| First Contentful Paint (FCP) | < 1.5s | ⚠️ To Measure  |
| Time to Interactive (TTI)    | < 3.5s | ⚠️ To Measure  |
| Lighthouse Score             | > 80   | ⚠️ To Measure  |

---

## 5. Non-Functional Requirements Status

| Category                  | Target            | Status                |
| ------------------------- | ----------------- | --------------------- |
| **Security - HTTPS**      | Enforced          | ✅ Implemented        |
| **Security - PCI**        | Via Stripe/PayPal | ✅ Implemented        |
| **SEO - Structured Data** | JSON-LD           | ✅ Implemented        |
| **Accessibility - WCAG**  | 2.1 AA            | ⚠️ Partial compliance |
| **Performance - FCP**     | < 1.5s            | ⚠️ To Measure         |
| **Performance - TTI**     | < 3.5s            | ⚠️ To Measure         |

### Known Gaps (Acceptable for Brownfield)

- ⚠️ No automated tests documented (out of scope for architecture)
- ⚠️ CI/CD not fully documented (managed by Vercel)
- ⚠️ External backend API contracts not included (separate system)

---

## 6. Epic 5 Stories Summary

All technical improvements are tracked in **Epic 5: Technical Improvements** with the following stories:

| Story | Title                                  | Priority | Complexity | Status |
| ----- | -------------------------------------- | -------- | ---------- | ------ |
| 5.1   | Implement Server-Side Route Protection | High     | Medium     | FUTURE |
| 5.2   | Secure Token Handling                  | High     | High       | FUTURE |
| 5.3   | Add Payment Webhook Handlers           | High     | Medium     | FUTURE |
| 5.4   | Consolidate Event Fetching Patterns    | Medium   | Low        | FUTURE |
| 5.5   | Standardize Checkout Form Components   | Medium   | Medium     | FUTURE |
| 5.6   | Migrate to Metadata API Consistently   | Low      | Low        | FUTURE |
| 5.7   | Optimize Public Assets                 | Medium   | Medium     | FUTURE |
| 5.8   | Remove Verbose Console Logging         | Low      | Low        | FUTURE |
| 5.F1  | WCAG 2.1 AA Audit                      | Medium   | Medium     | FUTURE |
| 5.F2  | Lighthouse Performance Audit           | Medium   | Low        | FUTURE |

---

## 7. Immediate Modernization Steps for New Engineers

If you're a new engineer joining this project, here are **3 immediate modernization steps** you should take to significantly improve the security and maintainability of the codebase:

### Step 1: Implement Next.js Middleware for Route Protection (1-2 days)

**Why:** This addresses a critical security gap where protected content can be briefly visible to unauthorized users.

**Actions:**

1. Create `middleware.ts` in the project root
2. Import Supabase server client from `@supabase/ssr`
3. Verify session on every request to protected routes
4. Redirect unauthenticated users before any page content loads

```typescript
// middleware.ts - Example structure
import { createServerClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // 1. Create Supabase server client
  // 2. Get session
  // 3. If protected route && no session, redirect to login
  // 4. Return response
}

export const config = {
  matcher: ['/profile/:path*'],
};
```

**Reference:** Epic 5, Story 5.1

---

### Step 2: Secure Authentication Token Handling (2-3 days)

**Why:** Tokens in URL parameters are a significant security vulnerability that can lead to session hijacking.

**Actions:**

1. Modify the SSO callback to use PKCE flow instead of implicit flow
2. If PKCE is not possible, use hash fragments (`#access_token=...`) instead of query parameters (`?access_token=...`)
3. Clear tokens from URL immediately after extraction
4. Store tokens in httpOnly cookies when possible, or secure storage alternatives

```typescript
// auth/callback - Key changes needed
// BEFORE: const token = searchParams.get('access_token') // INSECURE
// AFTER: const hash = window.location.hash
//        const token = new URLSearchParams(hash.substring(1)).get('access_token')
//        window.history.replaceState({}, '', window.location.pathname) // Clear immediately
```

**Reference:** Epic 5, Story 5.2

---

### Step 3: Add Payment Webhook Endpoints (2-3 days)

**Why:** Relying solely on client-side payment confirmation is unreliable and can result in lost transactions.

**Actions:**

1. Create `app/api/webhooks/stripe/route.ts`
2. Create `app/api/webhooks/paypal/route.ts`
3. Implement webhook signature verification
4. Add idempotent payment status update logic
5. Configure webhook URLs in Stripe/PayPal dashboards

```typescript
// app/api/webhooks/stripe/route.ts - Example structure
import { headers } from 'next/headers';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: Request) {
  const body = await request.text();
  const signature = headers().get('stripe-signature')!;

  // 1. Verify webhook signature
  // 2. Handle payment_intent.succeeded event
  // 3. Update payment status in backend
  // 4. Return 200 OK
}
```

**Reference:** Epic 5, Story 5.3

---

## 8. Prioritized Remediation Roadmap

| Phase                      | Items                                                            | Effort   | Impact   |
| -------------------------- | ---------------------------------------------------------------- | -------- | -------- |
| **Phase 1: Security**      | Middleware route protection, Secure token handling               | 3-5 days | Critical |
| **Phase 2: Reliability**   | Payment webhooks                                                 | 2-3 days | High     |
| **Phase 3: UX**            | Form persistence, Error messages, Touch targets, Success screens | 5-7 days | High     |
| **Phase 4: Code Quality**  | Consolidate checkout forms, Event fetching, Console logging      | 3-5 days | Medium   |
| **Phase 5: Performance**   | Asset optimization, Animation lazy loading, Performance audit    | 3-5 days | Medium   |
| **Phase 6: Accessibility** | WCAG 2.1 AA audit and fixes                                      | 5-7 days | Medium   |

---

_Document generated via BMAD Method - Technical Debt and Known Issues consolidation from architecture review and Epic 5._
