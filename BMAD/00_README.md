# Radha Krishna Temple - Technical Documentation

**Project:** Radha Krishna Temple Digital Platform  
**Version:** 1.0  
**Last Updated:** February 2026  
**Audience:** Engineers joining the team

---

## Welcome

Welcome to the Radha Krishna Temple digital platform! This documentation will help you understand the system architecture, codebase structure, and development workflows. Whether you're fixing bugs, adding features, or maintaining the platform, these docs will get you up to speed quickly.

---

## Table of Contents

| #   | Document                                                               | Description                                           |
| --- | ---------------------------------------------------------------------- | ----------------------------------------------------- |
| 01  | [System Overview](./01_System_Overview.md)                             | Purpose, features, target users, and business goals   |
| 02  | [Setup and Runbook](./02_Setup_and_Runbook.md)                         | Installation steps, environment variables, and scripts |
| 03  | [Architecture](./03_Architecture.md)                                   | High-level system design and platform relationships   |
| 04  | [Code Structure](./04_Code_Structure.md)                               | Folder organization and file locations                |
| 05  | [API Documentation](./05_API_Documentation.md)                         | Backend endpoints for donations and events            |
| 06  | [Workflows & Examples](./06_Workflows_Examples.md)                     | Step-by-step flows for donations and registrations    |
| 07  | [Dependencies & Environment](./07_Dependencies_Environment.md)         | Major libraries and external service configuration    |
| 08  | [Known Issues & Technical Debt](./08_Known_Issues_Tech_Debt.md)        | Security risks, code quality issues, and remediation  |

---

## Quick Start Guide

### For New Engineers

1. **Read first:** Start with [01_System_Overview.md](./01_System_Overview.md) to understand what this platform does
2. **Set up your environment:** Follow [02_Setup_and_Runbook.md](./02_Setup_and_Runbook.md) to get the app running locally
3. **Understand the architecture:** Review [03_Architecture.md](./03_Architecture.md) to learn how the split-stack system works
4. **Explore the code:** Use [04_Code_Structure.md](./04_Code_Structure.md) as your map to navigate the codebase

### For Feature Development

1. **API contracts:** Reference [05_API_Documentation.md](./05_API_Documentation.md) for endpoint details
2. **User flows:** Study [06_Workflows_Examples.md](./06_Workflows_Examples.md) for donation and event registration patterns
3. **Dependencies:** Check [07_Dependencies_Environment.md](./07_Dependencies_Environment.md) before adding new packages

### For Maintenance & Improvements

1. **Known issues:** Review [08_Known_Issues_Tech_Debt.md](./08_Known_Issues_Tech_Debt.md) for security priorities and tech debt

---

## Key Concepts

### This Repository vs. The Full Website

**Important:** This Next.js repository is **NOT** the entire `radhakrishnatemple.net` website. 

The temple uses a **split-stack architecture**:

| Platform     | Handles                                                      |
| ------------ | ------------------------------------------------------------ |
| **Webflow**  | Marketing pages (home, about, contact, blog)                 |
| **This App** | Functional features (donations, events, profile, bookings)   |

Traffic is routed by **Cloudflare** based on URL paths.

### Technology Stack

| Layer         | Technology                      |
| ------------- | ------------------------------- |
| Framework     | Next.js 15 (App Router)         |
| Runtime       | React 19                        |
| Language      | TypeScript 5.x                  |
| Styling       | Tailwind CSS 3.4                |
| State         | Zustand 5.x                     |
| Payments      | Stripe + PayPal                 |
| Auth          | Supabase (with JKYog SSO)       |
| CMS           | Strapi (external)               |

---

## Repository Structure (Summary)

```
radhakrishnatemple2.0/
├── app/                    # Next.js routes (entry points)
├── src/
│   ├── api/                # Backend API client functions
│   ├── components/         # Reusable UI components
│   ├── hooks/              # Custom React hooks
│   ├── modules/            # Feature modules (events)
│   ├── pages-ui/           # Page-level view components
│   ├── types/              # TypeScript definitions
│   ├── utils/              # Utilities and helpers
│   └── zustand/            # Global state stores
├── public/                 # Static assets
└── BMAD/                   # This documentation
```

For detailed structure, see [04_Code_Structure.md](./04_Code_Structure.md).

---

## Getting Help

### Where to Find Answers

| Question                         | Document                                                    |
| -------------------------------- | ----------------------------------------------------------- |
| "How do I run this locally?"     | [02_Setup_and_Runbook.md](./02_Setup_and_Runbook.md)        |
| "Where is the donation code?"    | [04_Code_Structure.md](./04_Code_Structure.md)              |
| "What API does this call?"       | [05_API_Documentation.md](./05_API_Documentation.md)        |
| "How does payment flow work?"    | [06_Workflows_Examples.md](./06_Workflows_Examples.md)      |
| "What packages are installed?"   | [07_Dependencies_Environment.md](./07_Dependencies_Environment.md) |
| "What security issues exist?"    | [08_Known_Issues_Tech_Debt.md](./08_Known_Issues_Tech_Debt.md)     |

### Key Files to Study First

| File                                | Purpose                              |
| ----------------------------------- | ------------------------------------ |
| `app/layout.tsx`                    | Root layout and global providers     |
| `src/api/axios.ts`                  | API client configuration             |
| `src/zustand/auth-store.ts`         | Authentication state management      |
| `src/pages-ui/make-donation/`       | Main donation flow (study this first)|
| `src/modules/events/`               | Event page rendering logic           |

---

## Document Maintenance

These documents were generated via the **BMAD Method** (Business Method for Agile Development). When making significant changes to the codebase:

1. Update relevant documentation
2. Keep the Last Updated date current
3. Add new patterns to the appropriate document

---

_This documentation is aimed at engineers joining the Radha Krishna Temple development team. For questions, reach out to the team lead._
