# Setup and Runbook

**Project:** Radha Krishna Temple Digital Platform  
**Package Manager:** pnpm  
**Last Updated:** February 2026

---

## 1. Prerequisites

Before setting up the project, ensure you have the following installed:

| Requirement | Version | How to Check     | Install Guide                       |
| ----------- | ------- | ---------------- | ----------------------------------- |
| **Node.js** | 18.x+   | `node --version` | [nodejs.org](https://nodejs.org/)   |
| **pnpm**    | 8.x+    | `pnpm --version` | `npm install -g pnpm`               |
| **Git**     | 2.x+    | `git --version`  | [git-scm.com](https://git-scm.com/) |

---

## 2. Installation Steps

### Step 1: Clone the Repository

```bash
git clone [repository-url]
cd radhakrishnatemple2.0
```

### Step 2: Install Dependencies

```bash
pnpm install
```

This installs all packages listed in `package.json`. The project uses pnpm for faster, disk-efficient package management.

### Step 3: Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
cp .env.example .env.local
```

If `.env.example` doesn't exist, create `.env.local` manually with the variables listed in Section 3 below.

### Step 4: Start Development Server

```bash
pnpm dev
```

The application will be available at **http://localhost:3000**.

---

## 3. Environment Variables

### 3.1 Required Variables

All of the following must be set for the application to function:

| Variable                         | Description                                | Example Value                       |
| -------------------------------- | ------------------------------------------ | ----------------------------------- |
| `NEXT_PUBLIC_API_URL`            | External backend API for payments/accounts | `https://api.jkyog.org/api`         |
| `NEXT_PUBLIC_STRAPI_URL`         | Strapi CMS for event content               | `https://prod-strapi.jkyog.org/api` |
| `NEXT_PUBLIC_SUPABASE_URL`       | Supabase project URL for authentication    | `https://xxx.supabase.co`           |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY`  | Supabase anonymous key                     | `eyJhbGciOiJIUzI1Ni...`             |
| `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` | Stripe publishable key for payments        | `pk_live_xxx` or `pk_test_xxx`      |
| `NEXT_PUBLIC_DOMAIN`             | Application domain                         | `https://radhakrishnatemple.net`    |

### 3.2 Optional Variables

| Variable                | Description           | Default       |
| ----------------------- | --------------------- | ------------- |
| `NEXT_PUBLIC_IMAGE_URL` | CDN prefix for images | Empty (local) |

### 3.3 Environment File Template

Create `.env.local` with the following content (fill in actual values):

```bash
# ===========================================
# Radha Krishna Temple - Environment Config
# ===========================================

# External Backend API (payments, accounts, registrations)
# Contact team lead for staging/production URLs
NEXT_PUBLIC_API_URL=https://api.jkyog.org/api

# Strapi CMS (event content, FAQs, schedules)
NEXT_PUBLIC_STRAPI_URL=https://prod-strapi.jkyog.org/api

# Supabase (authentication)
# Get these from Supabase dashboard → Settings → API
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# Stripe (payments)
# Get from Stripe dashboard → Developers → API keys
# Use test key for development, live key for production
NEXT_PUBLIC_STRIPE_PUBLISH_KEY=pk_test_...

# Application domain
# Use localhost for local development
NEXT_PUBLIC_DOMAIN=http://localhost:3000

# Optional: Image CDN (leave empty for local)
NEXT_PUBLIC_IMAGE_URL=
```

### 3.4 Development vs Production Values

| Variable                         | Development (Staging)                  | Production                          |
| -------------------------------- | -------------------------------------- | ----------------------------------- |
| `NEXT_PUBLIC_API_URL`            | `https://api-stg.jkyog.org/api`        | `https://api.jkyog.org/api`         |
| `NEXT_PUBLIC_STRAPI_URL`         | `https://staging-strapi.jkyog.org/api` | `https://prod-strapi.jkyog.org/api` |
| `NEXT_PUBLIC_STRIPE_PUBLISH_KEY` | `pk_test_xxx`                          | `pk_live_xxx`                       |
| `NEXT_PUBLIC_DOMAIN`             | `http://localhost:3000`                | `https://radhakrishnatemple.net`    |

---

## 4. Available Scripts

| Command      | Description                             |
| ------------ | --------------------------------------- |
| `pnpm dev`   | Start development server with Turbopack |
| `pnpm build` | Build for production                    |
| `pnpm start` | Start production server                 |
| `pnpm lint`  | Run ESLint for code quality checks      |

### Running Scripts

```bash
# Development (with hot reload)
pnpm dev

# Production build
pnpm build

# Start production server (after build)
pnpm start

# Check code quality
pnpm lint
```

---

## 5. Verifying Your Setup

After starting the dev server, verify these pages load correctly:

| Route              | What It Tests                     |
| ------------------ | --------------------------------- |
| `/`                | Home page (donation form) loads   |
| `/upcoming-events` | Events page fetches from Strapi   |
| `/profile`         | Redirects to login (auth working) |

### Common Setup Issues

| Issue                                         | Cause                     | Solution                                 |
| --------------------------------------------- | ------------------------- | ---------------------------------------- |
| Events page shows "No events"                 | Wrong Strapi URL          | Check `NEXT_PUBLIC_STRAPI_URL`           |
| "Cannot read properties of undefined" on load | Missing Supabase env vars | Check `NEXT_PUBLIC_SUPABASE_*` variables |
| Payment form not rendering                    | Wrong Stripe key          | Check `NEXT_PUBLIC_STRIPE_PUBLISH_KEY`   |
| API errors (401/403)                          | Backend URL mismatch      | Verify `NEXT_PUBLIC_API_URL`             |
| CORS errors in console                        | Domain mismatch           | Check `NEXT_PUBLIC_DOMAIN`               |

### Quick Debug: Check Environment in Browser

Open browser console and run:

```javascript
console.log({
  api: process.env.NEXT_PUBLIC_API_URL,
  strapi: process.env.NEXT_PUBLIC_STRAPI_URL,
  supabase: process.env.NEXT_PUBLIC_SUPABASE_URL,
  stripe: process.env.NEXT_PUBLIC_STRIPE_PUBLISH_KEY?.slice(0, 15) + '...',
  domain: process.env.NEXT_PUBLIC_DOMAIN,
});
```

---

## 6. Development Workflow

### 6.1 Daily Development

```bash
# 1. Pull latest changes
git pull origin main

# 2. Install any new dependencies
pnpm install

# 3. Start dev server
pnpm dev
```

### 6.2 Before Committing

```bash
# Run linter
pnpm lint

# Test production build locally
pnpm build
```

### 6.3 Branch Strategy

| Branch    | Purpose                         |
| --------- | ------------------------------- |
| `main`    | Production-ready code           |
| `develop` | Integration branch for features |
| Feature   | Individual feature branches     |

---

## 7. Deployment

### 7.1 Vercel Deployment

The application is deployed on Vercel with automatic deployments:

| Branch           | Environment | URL                        |
| ---------------- | ----------- | -------------------------- |
| `main`           | Production  | `radhakrishnatemple.net`   |
| `develop`        | Preview     | Auto-generated preview URL |
| Feature branches | Preview     | Auto-generated preview URL |

### 7.2 Pre-Deployment Checklist

Before deploying to production:

- [ ] All environment variables set in Vercel dashboard
- [ ] Using production API URLs (not staging)
- [ ] Using live Stripe key (`pk_live_*`, not `pk_test_*`)
- [ ] `NEXT_PUBLIC_DOMAIN` set to production URL
- [ ] Build passes locally (`pnpm build`)
- [ ] No linter errors (`pnpm lint`)

### 7.3 Setting Vercel Environment Variables

1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add each required variable
3. Select which environments (Production, Preview, Development)
4. Save and redeploy

---

## 8. External Service Access

### 8.1 Services You'll Need Access To

| Service        | Purpose                  | Who Has Access              |
| -------------- | ------------------------ | --------------------------- |
| **Supabase**   | Authentication dashboard | Team leads                  |
| **Strapi CMS** | Content management       | Content editors, team leads |
| **Stripe**     | Payment dashboard        | Finance team, team leads    |
| **Vercel**     | Deployment platform      | All developers              |

### 8.2 Requesting Access

Contact your team lead for access to:

- Supabase project credentials
- Strapi CMS login
- Stripe test/live API keys
- Vercel team membership

---

## 9. Runbook: Common Operations

### 9.1 Updating Event Content

Event content is managed in **Strapi CMS**, not in this codebase.

1. Log into Strapi admin panel
2. Navigate to Content Manager → Events
3. Edit or create event
4. Publish changes
5. Changes appear automatically on the site

### 9.2 Testing Payments

For development, always use **Stripe test mode**:

| Card Number           | Scenario           |
| --------------------- | ------------------ |
| `4242 4242 4242 4242` | Successful payment |
| `4000 0000 0000 0002` | Card declined      |
| `4000 0000 0000 9995` | Insufficient funds |

Use any future expiry date and any 3-digit CVC.

### 9.3 Clearing Local State

If you experience auth or caching issues:

1. Clear browser localStorage
2. Clear browser cookies for localhost
3. Restart dev server

```bash
# Stop server (Ctrl+C)
# Clear Next.js cache
rm -rf .next

# Restart
pnpm dev
```

### 9.4 Debugging API Issues

1. Check browser Network tab for failed requests
2. Look at response body for error messages
3. Verify environment variables are correct
4. Check if backend services are online

---

## 10. Security Notes

### Do NOT Commit

- `.env.local` (in `.gitignore`)
- Any file containing API keys or secrets
- Supabase service keys
- Stripe secret keys

### Safe to Commit

- `.env.example` (template without real values)
- Code changes
- Configuration files (without secrets)

### If You Accidentally Commit Secrets

1. **Immediately** rotate the exposed keys
2. Remove the commit from git history
3. Notify the team lead

---

_For architecture details, see [03_Architecture.md](./03_Architecture.md). For dependency information, see [07_Dependencies_Environment.md](./07_Dependencies_Environment.md)._
