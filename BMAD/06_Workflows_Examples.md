# Workflows & Examples

**Project:** Radha Krishna Temple Digital Platform  
**Last Updated:** February 2026

---

## 1. Overview

This document details the two primary user workflows in the Radha Krishna Temple platform:

1. **Processing a Donation** — One-time and recurring donations via Stripe/PayPal
2. **Registering for an Event** — Free and paid event ticket registration

Each workflow includes sequence diagrams, state transitions, code references, and payload examples.

---

## 2. Workflow 1: Processing a Donation

### 2.1 User Journey Overview

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Seva      │    │   Amount    │    │  Personal   │    │  Payment    │    │   Success   │
│   Picker    │───▶│  Selection  │───▶│    Info     │───▶│   Method    │───▶│   Screen    │
│             │    │             │    │             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
```

### 2.2 Sequence Diagram — Stripe Payment

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Donation Form<br/>(Next.js)
    participant API as 🖥️ Backend API
    participant Stripe as 💳 Stripe
    participant Email as 📧 Email Service

    Note over User,Email: STEP 1: Form Completion
    User->>Form: Select seva/amount
    User->>Form: Enter personal details
    User->>Form: Choose "Pay with Card"

    Note over User,Email: STEP 2: Create PaymentIntent
    Form->>API: POST /payment/create-donation-payment
    activate API
    API->>Stripe: Create PaymentIntent
    Stripe-->>API: Return PaymentIntent
    API-->>Form: { clientSecret: "pi_..." }
    deactivate API

    Note over User,Email: STEP 3: Card Payment
    Form->>Form: Display Stripe Elements
    User->>Form: Enter card details
    Form->>Stripe: stripe.confirmPayment(clientSecret)
    Stripe->>Stripe: Process payment
    Stripe-->>Form: PaymentIntent succeeded

    Note over User,Email: STEP 4: Confirmation
    Form->>User: Show success screen
    API->>Email: Send confirmation email
    Email-->>User: Receipt email delivered
```

### 2.3 Sequence Diagram — PayPal Payment

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Donation Form<br/>(Next.js)
    participant API as 🖥️ Backend API
    participant PayPal as 🅿️ PayPal
    participant Email as 📧 Email Service

    Note over User,Email: STEP 1: Form Completion
    User->>Form: Select seva/amount
    User->>Form: Enter personal details
    User->>Form: Choose "Pay with PayPal"

    Note over User,Email: STEP 2: Create PayPal Payment
    Form->>API: POST /payment/create-donation-payment
    activate API
    API->>PayPal: Create payment
    PayPal-->>API: Return approval URL
    API-->>Form: { approvalUrl: "https://paypal.com/..." }
    deactivate API

    Note over User,Email: STEP 3: PayPal Approval
    Form->>PayPal: Redirect user to approvalUrl
    User->>PayPal: Login & approve payment
    PayPal->>Form: Redirect with paymentId & payerId

    Note over User,Email: STEP 4: Execute Payment
    Form->>API: POST /paypal/execute-payment
    activate API
    API->>PayPal: Execute payment
    PayPal-->>API: Payment completed
    API-->>Form: { amount, currency }
    deactivate API

    Note over User,Email: STEP 5: Confirmation
    Form->>User: Show success screen
    API->>Email: Send confirmation email
```

### 2.4 State Machine — Donation Flow

```
                    ┌──────────────────────────────────────────────────┐
                    │                                                  │
                    ▼                                                  │
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│  IDLE   │───▶│  FORM   │───▶│ PAYMENT │───▶│PROCESSING│───▶│ SUCCESS │
│         │    │         │    │         │    │         │    │         │
└─────────┘    └────┬────┘    └────┬────┘    └────┬────┘    └─────────┘
                    │              │              │
                    │              │              │
                    ▼              ▼              ▼
               ┌─────────┐   ┌─────────┐   ┌─────────┐
               │VALIDATION│   │ CANCEL  │   │  ERROR  │
               │  ERROR  │   │         │   │         │
               └─────────┘   └─────────┘   └─────────┘
```

**State Definitions:**

| State      | Description                                    |
| ---------- | ---------------------------------------------- |
| IDLE       | Initial state, no form interaction             |
| FORM       | User filling out donation form                 |
| PAYMENT    | Stripe Elements displayed, awaiting card entry |
| PROCESSING | Payment being processed by Stripe/PayPal       |
| SUCCESS    | Payment completed, confirmation shown          |
| ERROR      | Payment failed, error message displayed        |
| CANCEL     | User cancelled (PayPal only)                   |

### 2.5 Code Flow Reference

**Entry Point:** `app/page.tsx` → `src/pages-ui/make-donation/donation-form/index.tsx`

```
src/pages-ui/make-donation/
├── donation-form/
│   ├── index.tsx           # Form container & state management
│   ├── amount.tsx          # Amount selection step
│   ├── checkout-form.tsx   # Personal info collection
│   ├── payment.tsx         # Payment method selection
│   ├── submit.tsx          # Form submission handler
│   ├── success-donation.tsx # Success screen
│   ├── types.ts            # TypeScript interfaces
│   └── validation.ts       # Yup validation schemas
└── seva-picker/
    └── index.tsx           # Seva category selector
```

**API Call Location:** `src/api/donation/create-donation.ts`

### 2.6 Complete Example — One-Time Stripe Donation

**Step 1: User fills form**

```typescript
// Form values after user completion
const formValues: DonationFormValues = {
  firstName: 'Priya',
  lastName: 'Sharma',
  phoneNumber: '4155551234',
  email: 'priya.sharma@example.com',
  amount: '51',
  comment: 'In loving memory of my grandmother',
  consentToContact: true,
  coverFees: true,
};
```

**Step 2: API request payload**

```json
{
  "contactDetails": {
    "firstName": "Priya",
    "lastName": "Sharma",
    "phoneNumber": "+14155551234",
    "email": "priya.sharma@example.com"
  },
  "amount": 5100,
  "currency": "USD",
  "paymentService": "stripe",
  "coverFees": true,
  "senderEmail": "priya.sharma@example.com",
  "comment": "In loving memory of my grandmother",
  "consentToContact": true
}
```

**Step 3: API response**

```json
{
  "clientSecret": "pi_3OaB1cD2eF3gH4iJ_secret_KlMnOpQrStUv"
}
```

**Step 4: Stripe confirmation**

```typescript
// Using Stripe.js
const { error, paymentIntent } = await stripe.confirmPayment({
  elements,
  clientSecret: 'pi_3OaB1cD2eF3gH4iJ_secret_KlMnOpQrStUv',
  confirmParams: {
    return_url: `${window.location.origin}/donation-success`,
  },
  redirect: 'if_required',
});

// On success, paymentIntent.status === "succeeded"
```

**Step 5: Success screen data**

```typescript
// Display to user
{
  amount: "$51.00",
  date: "February 3, 2026",
  transactionId: "pi_3OaB1cD2eF3gH4iJ",
  message: "Thank you for your generous donation!"
}
```

### 2.7 Complete Example — Recurring Monthly Donation

**API Request:**

```json
{
  "contactDetails": {
    "firstName": "Rajesh",
    "lastName": "Kumar",
    "phoneNumber": "+12145559876",
    "email": "rajesh.kumar@example.com"
  },
  "amount": 2500,
  "currency": "USD",
  "paymentService": "stripe",
  "billingPeriod": "monthly",
  "comment": "Monthly temple support",
  "consentToContact": true
}
```

**API Response:**

```json
{
  "clientSecret": "seti_1OaB2cD3eF4gH5iJ_secret_WxYz"
}
```

---

## 3. Workflow 2: Registering for an Event

### 3.1 User Journey Overview

```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Event     │    │   Ticket    │    │  Registrant │    │   Payment   │    │   Success   │
│   Page      │───▶│  Selection  │───▶│   Details   │───▶│  (if paid)  │───▶│  Confirm    │
│             │    │             │    │             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
                         │
                         ▼
                   ┌─────────────┐
                   │   Add-ons   │
                   │  (optional) │
                   └─────────────┘
```

### 3.2 Sequence Diagram — Free Event Registration

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Event as 📅 Event Page
    participant Form as 📝 Registration Form
    participant API as 🖥️ Backend API
    participant Email as 📧 Email Service

    Note over User,Email: STEP 1: Event Discovery
    User->>Event: Visit /diwali (or any event page)
    Event->>Event: Display event details
    User->>Event: Click "Register Now"

    Note over User,Email: STEP 2: Fill Registration
    Event->>Form: Navigate to registration form
    User->>Form: Enter primary registrant info
    User->>Form: Add family members (optional)

    Note over User,Email: STEP 3: Submit Registration
    Form->>API: POST /event-registration/create-event-registration
    activate API
    API->>API: Validate & save registration
    API-->>Form: { success: true }
    deactivate API

    Note over User,Email: STEP 4: Confirmation
    Form->>User: Show success message
    API->>Email: Send confirmation email
    Email-->>User: Registration confirmation delivered
```

### 3.3 Sequence Diagram — Paid Event Registration (with Tickets)

```mermaid
sequenceDiagram
    participant User as 👤 User
    participant Form as 📝 Ticket Form
    participant API as 🖥️ Backend API
    participant Stripe as 💳 Stripe
    participant Email as 📧 Email Service

    Note over User,Email: STEP 1: Ticket Selection
    User->>Form: Select ticket type(s)
    User->>Form: Select dates
    User->>Form: Add add-ons (dandiya sticks, etc.)

    Note over User,Email: STEP 2: Registrant Info
    User->>Form: Enter primary registrant details
    User->>Form: Add family members
    User->>Form: Add kids information

    Note over User,Email: STEP 3: Review & Submit
    Form->>Form: Calculate total price
    User->>Form: Review payment summary
    User->>Form: Click "Proceed to Payment"

    Note over User,Email: STEP 4: Create Registration + Payment
    Form->>API: POST /event-registration/create-event-registration
    activate API
    API->>API: Validate registration
    API->>Stripe: Create PaymentIntent
    Stripe-->>API: Return clientSecret
    API-->>Form: { clientSecret, totalAmount }
    deactivate API

    Note over User,Email: STEP 5: Payment
    Form->>Form: Display Stripe Elements
    User->>Form: Enter card details
    Form->>Stripe: confirmPayment(clientSecret)
    Stripe-->>Form: Payment succeeded

    Note over User,Email: STEP 6: Confirmation
    Form->>User: Show success + WhatsApp link
    API->>Email: Send tickets & confirmation
```

### 3.4 State Machine — Registration Flow

```
┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐
│ TICKET  │───▶│REGISTRANT│───▶│ REVIEW  │───▶│ PAYMENT │
│SELECTION│    │  INFO   │    │ SUMMARY │    │  FORM   │
└────┬────┘    └────┬────┘    └────┬────┘    └────┬────┘
     │              │              │              │
     │              │              │              ▼
     │              │              │         ┌─────────┐
     │              │              └────────▶│ SUCCESS │◀───┐
     │              │                        └─────────┘    │
     │              │                             ▲         │
     ▼              ▼                             │         │
┌─────────┐   ┌─────────┐                   ┌────┴────┐    │
│ ADD-ONS │   │VALIDATION│                   │ FREE    │────┘
│(optional)│   │ ERROR   │                   │REGISTER │
└─────────┘   └─────────┘                   └─────────┘
```

### 3.5 Code Flow Reference

**Entry Points:**

- Event Page: `app/[eventSlug]/page.tsx`
- Ticket Booking: `app/book-tickets/page.tsx`

**Main Component:** `src/pages-ui/book-tickets/TicketsRegistration.tsx`

```
src/pages-ui/book-tickets/
├── TicketsRegistration.tsx     # Main form component (5000+ lines)
├── components/
│   ├── DateSelectionSection.tsx   # Date range picker
│   ├── TicketSelection.tsx        # Ticket type selection
│   ├── RegistrantForm.tsx         # Primary registrant form
│   ├── KidsForm.tsx               # Kids registration
│   ├── PaymentSummary.tsx         # Price breakdown
│   └── GarbaWorkshopSection.tsx   # Special event sections
├── types/
│   └── index.ts                   # TypeScript interfaces
└── utils/
    ├── date-logic.ts              # Date calculations
    └── validation.ts              # Form validation
```

### 3.6 Complete Example — Free Event Registration (Diwali)

**Step 1: User fills registration form**

```typescript
const primaryRegistrant = {
  firstName: 'Vikram',
  lastName: 'Singh',
  email: 'vikram.singh@example.com',
  phone: '2145559876',
  countryCode: '+1',
  city: 'Dallas',
  age: 35,
};

const familyMembers = [
  {
    firstName: 'Meera',
    lastName: 'Singh',
    email: 'meera.singh@example.com',
    phone: '2145559877',
    countryCode: '+1',
    age: 32,
  },
];
```

**Step 2: API request payload**

```json
{
  "eventUuid": "evt-diwali-2026",
  "contactInformation": {
    "firstName": "Vikram",
    "lastName": "Singh",
    "email": "vikram.singh@example.com",
    "phoneNumber": "+12145559876",
    "city": "Dallas",
    "age": 35
  },
  "personalInformation": {
    "city": "Dallas"
  },
  "saveForFutureUse": true,
  "familyMembers": [
    {
      "firstName": "Meera",
      "lastName": "Singh",
      "email": "meera.singh@example.com",
      "phoneNumber": "+12145559877",
      "city": "Dallas",
      "age": 32
    }
  ]
}
```

**Step 3: API response**

```json
{
  "success": true
}
```

**Step 4: Success message displayed**

```
Thank you! Your submission has been received!
A confirmation email has been sent to vikram.singh@example.com
```

### 3.7 Complete Example — Paid Event Registration (Navratri Garba)

**Step 1: User selections**

```typescript
// Ticket selection
const selectedBaseTicket = {
  ticketId: 101,
  ticketName: 'Adult Day Pass',
  price: 2500, // $25.00
  quantity: 2,
  totalPrice: 5000,
  ticketType: 'adult-pass',
};

// Add-ons
const selectedAddons = [
  {
    addonId: 201,
    addonTitle: 'Dandiya Sticks (Pair)',
    price: 500, // $5.00
    quantity: 4,
    totalPrice: 2000,
  },
];

// Primary registrant
const primaryRegistrant = {
  firstName: 'Amit',
  lastName: 'Patel',
  email: 'amit.patel@example.com',
  phone: '9725551234',
  countryCode: '+1',
  city: 'Plano',
  age: 28,
  startDate: '2026-10-01',
  endDate: '2026-10-03',
  selectedDates: ['2026-10-01', '2026-10-02', '2026-10-03'],
};

// Family member
const familyMembers = [
  {
    firstName: 'Neha',
    lastName: 'Patel',
    email: 'neha.patel@example.com',
    phone: '9725551235',
    countryCode: '+1',
    age: 26,
  },
];

// Kids
const kidsForms = [
  {
    firstName: 'Arjun',
    lastName: 'Patel',
    age: 8,
  },
];
```

**Step 2: API request payload**

```json
{
  "eventUuid": "evt-navratri-2026",
  "registrationFormat": "in_person",
  "currency": "usd",
  "promocode": "",
  "contactInformation": {
    "firstName": "Amit",
    "lastName": "Patel",
    "email": "amit.patel@example.com",
    "phoneNumber": "+19725551234",
    "consentToContact": true,
    "age": 28
  },
  "personalInformation": {
    "country": "United States",
    "state": "Texas",
    "city": "Plano",
    "zipCode": "75024",
    "age": 28,
    "gender": "male"
  },
  "saveForFutureUse": true,
  "qrCodeCheckinQuantity": 3,
  "discoveryMethod": "",
  "additionalInformation": {
    "arrivalDate": "2026-10-01",
    "arrivalTime": "18:00:00",
    "departureDate": "2026-10-03",
    "departureTime": "22:00:00"
  },
  "comment": "2 adult tickets x 3 days on Oct 1, Oct 3 + 1 kid ticket + 4 dandiya sticks",
  "familyMembers": [
    {
      "firstName": "Neha",
      "lastName": "Patel",
      "email": "neha.patel@example.com",
      "phoneNumber": "+19725551235",
      "city": "Plano",
      "age": 26
    }
  ],
  "kids": [
    {
      "firstName": "Arjun",
      "lastName": "Patel",
      "age": 8
    }
  ],
  "subevents": [
    {
      "ticketId": 101,
      "quantity": 2,
      "startDate": "2026-10-01T18:00:00.000Z",
      "endDate": "2026-10-03T22:00:00.000Z",
      "description": "Adult Day Pass x 3 days"
    },
    {
      "ticketId": 102,
      "quantity": 1,
      "startDate": "2026-10-01T18:00:00.000Z",
      "endDate": "2026-10-03T22:00:00.000Z",
      "description": "Kids Day Pass x 3 days"
    },
    {
      "addonId": 201,
      "quantity": 4,
      "startDate": "2026-10-01T18:00:00.000Z",
      "endDate": "2026-10-01T18:00:00.000Z",
      "description": "Registration for Dandiya Sticks (Pair) - Quantity: 4"
    }
  ],
  "paymentService": "stripe"
}
```

**Step 3: API response (with payment required)**

```json
{
  "success": true,
  "clientSecret": "pi_3OaB1cD2eF3gH4iJ_secret_abc123xyz",
  "totalAmount": 17000,
  "discount": 0,
  "discountAmount": 0,
  "promocode": "",
  "currency": "usd"
}
```

**Step 4: Payment summary displayed**

```
┌─────────────────────────────────────────────────┐
│             Payment Summary                      │
├─────────────────────────────────────────────────┤
│ Adult Day Pass (x2) × 3 days        $150.00     │
│ Kids Day Pass (x1) × 3 days          $45.00     │
│ Dandiya Sticks (x4)                  $20.00     │
├─────────────────────────────────────────────────┤
│ Total                               $170.00     │
└─────────────────────────────────────────────────┘
```

**Step 5: After successful payment**

```
Thank you! Your payment has been processed successfully
and your registration is complete!

A confirmation email has been sent to amit.patel@example.com

[Join WhatsApp Group for Updates]
```

---

## 4. Error Handling

### 4.1 Donation Errors

| Error Scenario        | User Message                                           | Recovery Action              |
| --------------------- | ------------------------------------------------------ | ---------------------------- |
| Invalid card          | "Your card was declined. Please try a different card." | Retry with different card    |
| Network timeout       | "Connection lost. Please try again."                   | Retry submission             |
| Invalid amount        | "Please enter a valid donation amount."                | Fix form validation          |
| PayPal cancelled      | "Payment was cancelled."                               | Restart payment flow         |
| Duplicate transaction | "A similar donation was just processed."               | Check email for confirmation |

### 4.2 Registration Errors

| Error Scenario        | User Message                                | Recovery Action               |
| --------------------- | ------------------------------------------- | ----------------------------- |
| Event full            | "Sorry, this event is fully booked."        | Join waitlist or choose dates |
| Invalid promo code    | "Promo code is invalid or expired."         | Remove code or try another    |
| Tickets unavailable   | "Selected tickets are no longer available." | Refresh and reselect          |
| Age validation failed | "Kids must be between 3-12 years old."      | Update age in form            |
| Payment failed        | "Payment failed. Please try again."         | Retry with different card     |

---

## 5. Integration Points Summary

### 5.1 Donation Flow Integrations

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Zustand Store  │     │   Backend API   │     │     Stripe      │
│  (auth-store)   │────▶│   /payment/*    │────▶│   PaymentIntent │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │                       │
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  User Token     │     │  Email Service  │     │  Stripe.js      │
│  (if logged in) │     │  (confirmation) │     │  (card form)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

### 5.2 Registration Flow Integrations

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Strapi CMS    │     │   Backend API   │     │     Stripe      │
│  (event data)   │────▶│  /event-reg/*   │────▶│  (paid events)  │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │                       │
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│  Event Context  │     │  Email Service  │     │  WhatsApp Link  │
│  (React Context)│     │  (tickets)      │     │  (community)    │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

---

_For API endpoint details and payload schemas, see `05_API_Documentation.md`._
