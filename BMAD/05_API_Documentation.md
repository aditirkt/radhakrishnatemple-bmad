# API Documentation

**Project:** Radha Krishna Temple Digital Platform  
**Last Updated:** February 2026

---

## 1. API Overview

The Radha Krishna Temple platform communicates with two primary backend services:

| Service         | Base URL Environment Variable | Purpose                           |
| --------------- | ----------------------------- | --------------------------------- |
| **Backend API** | `NEXT_PUBLIC_API_URL`         | Payments, accounts, registrations |
| **Strapi CMS**  | `NEXT_PUBLIC_STRAPI_URL`      | Event content, FAQs, schedules    |

### 1.1 API Client Configuration

```typescript
// src/api/axios.ts

// External Backend - for payments, accounts, registrations
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
});

// Strapi CMS - for event content
export const strapi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_STRAPI_URL,
});
```

### 1.2 Authentication

Protected endpoints require a Bearer token in the `Authorization` header:

```typescript
const config = {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
};
```

---

## 2. Donation API Endpoints

### 2.1 Create One-Time Donation

Creates a payment intent for a one-time donation via Stripe or initiates a PayPal payment flow.

**Endpoint:** `POST /payment/create-donation-payment`

**Request Payload:**

```typescript
interface CreateDonationRequest {
  contactDetails: {
    firstName: string; // Required: Donor's first name
    lastName: string; // Required: Donor's last name
    phoneNumber: string; // Required: Phone with country code (e.g., "+14155551234")
    email: string; // Required: Donor's email address
  };
  amount: number; // Required: Donation amount in cents (e.g., 5000 = $50.00)
  currency: 'USD' | 'INR'; // Required: Currency code
  paymentService: 'stripe' | 'paypal'; // Required: Payment processor
  coverFees: boolean; // Required: Whether donor covers processing fees
  senderEmail: string; // Required: Email for confirmation
  comment?: string; // Optional: Donation note/dedication
  consentToContact?: boolean; // Optional: Marketing consent
  donationDate?: string; // Optional: ISO date for scheduled donations
}
```

**Example Request (Stripe):**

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
  "comment": "In memory of my grandmother",
  "consentToContact": true
}
```

**Response (Stripe):**

```json
{
  "clientSecret": "pi_3Abc123def456_secret_xyz789"
}
```

**Example Request (PayPal):**

```json
{
  "contactDetails": {
    "firstName": "Rajesh",
    "lastName": "Patel",
    "phoneNumber": "+14085551234",
    "email": "rajesh.patel@example.com"
  },
  "amount": 10000,
  "currency": "USD",
  "paymentService": "paypal",
  "coverFees": false,
  "senderEmail": "rajesh.patel@example.com"
}
```

**Response (PayPal):**

```json
{
  "approvalUrl": "https://www.paypal.com/checkoutnow?token=EC-ABC123XYZ"
}
```

---

### 2.2 Create Recurring Donation (Subscription)

Creates a recurring donation subscription with specified billing frequency.

**Endpoint:** `POST /subscription/create-subscription`

**Request Payload:**

```typescript
interface CreateSubscriptionRequest {
  contactDetails: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    email: string;
    PAN?: string; // Optional: PAN for INR donations (tax purposes)
  };
  amount: number; // Amount in cents
  currency: 'USD' | 'INR';
  paymentService: 'stripe' | 'paypal';
  billingPeriod: BillingPeriod;
  comment?: string;
  consentToContact?: boolean;
}

enum BillingPeriod {
  DAILY = 'daily',
  WEEKLY = 'weekly',
  BI_WEEKLY = 'bi_weekly',
  MONTHLY = 'monthly',
  QUARTERLY = 'quarterly',
  SEMI_ANNUALLY = 'semi_annually',
  YEARLY = 'yearly',
}
```

**Example Request:**

```json
{
  "contactDetails": {
    "firstName": "Anita",
    "lastName": "Desai",
    "phoneNumber": "+12145551234",
    "email": "anita.desai@example.com"
  },
  "amount": 2500,
  "currency": "USD",
  "paymentService": "stripe",
  "billingPeriod": "monthly",
  "comment": "Monthly seva contribution",
  "consentToContact": true
}
```

**Response:**

```json
{
  "clientSecret": "seti_1Abc123def456_secret_xyz789"
}
```

---

### 2.3 Execute PayPal Payment

Completes a PayPal payment after user approval.

**Endpoint:** `POST /paypal/execute-payment`

**Request Payload:**

```typescript
interface ExecutePayPalRequest {
  paymentId: string; // PayPal payment ID from redirect
  payerId: string; // PayPal payer ID from redirect
}
```

**Example Request:**

```json
{
  "paymentId": "PAYID-ABC123XYZ",
  "payerId": "PAYER-456DEF"
}
```

**Response:**

```json
{
  "amount": 10000,
  "currency": "USD"
}
```

---

### 2.4 Get Donation History

Retrieves paginated donation history for authenticated user.

**Endpoint:** `GET /transaction/get-donations-history`

**Authentication:** Required (Bearer token)

**Query Parameters:**

| Parameter | Type   | Description                    |
| --------- | ------ | ------------------------------ |
| `page`    | number | Page number (default: 1)       |
| `limit`   | number | Items per page (default: 10)   |
| `sort`    | string | Sort field (e.g., "createdAt") |
| `order`   | string | Sort order ("asc" or "desc")   |

**Example Request:**

```
GET /transaction/get-donations-history?page=1&limit=10&sort=createdAt&order=desc
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

**Response:**

```json
{
  "data": [
    {
      "id": "txn_123abc",
      "amount": 5100,
      "currency": "USD",
      "status": "completed",
      "paymentMethod": "stripe",
      "createdAt": "2026-01-15T10:30:00Z",
      "comment": "In memory of my grandmother"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "totalPages": 3
  }
}
```

---

## 3. Event Registration API Endpoints

### 3.1 Create Event Registration

Registers a user for an event, with optional ticket purchase.

**Endpoint:** `POST /event-registration/create-event-registration`

**Request Payload (Free Registration - No Tickets):**

```typescript
interface FreeRegistrationRequest {
  eventUuid: string;
  contactInformation: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    city: string;
    age: number;
  };
  personalInformation: {
    city: string;
  };
  saveForFutureUse: boolean;
  familyMembers?: FamilyMember[];
}

interface FamilyMember {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  city: string;
  age: number;
}
```

**Example Request (Free Event):**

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

**Request Payload (Paid Event with Tickets):**

```typescript
interface PaidRegistrationRequest {
  eventUuid: string;
  registrationFormat: 'in_person' | 'online' | 'both';
  currency: 'usd' | 'inr';
  promocode?: string;
  contactInformation: {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string;
    consentToContact: boolean;
    age: number;
  };
  personalInformation: {
    country: string;
    state: string;
    city: string;
    zipCode: string;
    age: number;
    gender: string;
  };
  saveForFutureUse: boolean;
  qrCodeCheckinQuantity: number;
  discoveryMethod?: string;
  additionalInformation: {
    arrivalDate: string; // ISO date
    arrivalTime: string; // HH:mm:ss
    departureDate: string; // ISO date
    departureTime: string; // HH:mm:ss
  };
  comment?: string;
  familyMembers?: FamilyMember[];
  kids?: KidRegistration[];
  subevents: SubeventItem[];
  paymentService?: 'stripe';
}

interface KidRegistration {
  firstName: string;
  lastName: string;
  age: number;
}

interface SubeventItem {
  ticketId?: number;
  addonId?: number;
  quantity: number;
  startDate: string; // ISO datetime
  endDate: string; // ISO datetime
  description: string;
}
```

**Example Request (Paid Event - Navratri Garba):**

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
  "discoveryMethod": "social_media",
  "additionalInformation": {
    "arrivalDate": "2026-10-01",
    "arrivalTime": "18:00:00",
    "departureDate": "2026-10-03",
    "departureTime": "22:00:00"
  },
  "comment": "2 adult tickets x 3 days on Oct 1, Oct 3",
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
      "description": "Registration for Dandiya Sticks - Quantity: 4"
    }
  ],
  "paymentService": "stripe"
}
```

**Response (Free Event):**

```json
{
  "success": true
}
```

**Response (Paid Event):**

```json
{
  "success": true,
  "clientSecret": "pi_3Xyz789abc123_secret_def456",
  "totalAmount": 12500,
  "discount": 0,
  "discountAmount": 0,
  "promocode": "",
  "currency": "usd"
}
```

---

## 4. User Account API Endpoints

### 4.1 Get Account Details

**Endpoint:** `GET /account/get-account-details`

**Authentication:** Required

**Response:**

```json
{
  "firstName": "Priya",
  "lastName": "Sharma",
  "email": "priya.sharma@example.com",
  "phoneNumber": "+14155551234",
  "avatarUrl": "https://storage.example.com/avatars/user123.jpg",
  "country": "United States",
  "state": "Texas",
  "city": "Dallas",
  "zipCode": "75001",
  "age": "35",
  "gender": "female"
}
```

### 4.2 Update Account Details

**Endpoint:** `PUT /account/update-account-details`

**Authentication:** Required

**Request Payload:**

```json
{
  "firstName": "Priya",
  "lastName": "Sharma",
  "phoneNumber": "+14155551234",
  "country": "United States",
  "state": "Texas",
  "city": "Dallas",
  "zipCode": "75001",
  "age": "36",
  "gender": "female"
}
```

**Response:**

```json
{
  "success": true,
  "message": "Account details updated successfully"
}
```

---

## 5. Error Responses

All API endpoints follow a consistent error response format:

```typescript
interface ErrorResponse {
  error: string;
  message: string;
  statusCode: number;
}
```

**Common Error Codes:**

| Status | Error          | Description                   |
| ------ | -------------- | ----------------------------- |
| 400    | Bad Request    | Invalid request payload       |
| 401    | Unauthorized   | Missing or invalid auth token |
| 403    | Forbidden      | Insufficient permissions      |
| 404    | Not Found      | Resource not found            |
| 409    | Conflict       | Duplicate registration        |
| 422    | Unprocessable  | Validation failed             |
| 500    | Internal Error | Server error                  |

**Example Error Response:**

```json
{
  "error": "ValidationError",
  "message": "Email address is required",
  "statusCode": 422
}
```

---

## 6. Rate Limiting

API endpoints are rate-limited to prevent abuse:

| Endpoint Type     | Rate Limit          |
| ----------------- | ------------------- |
| Payment endpoints | 10 requests/minute  |
| Read endpoints    | 100 requests/minute |
| Write endpoints   | 30 requests/minute  |

Rate limit headers are included in responses:

```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1706745600
```

---

_For workflow diagrams and step-by-step examples, see `06_Workflows_Examples.md`._
