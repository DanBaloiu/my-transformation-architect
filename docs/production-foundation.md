# Production foundation

The current `login.html` and `portal.html` are an interactive front-end prototype. They intentionally display a prototype banner and must not be deployed as a real client portal until the following server-side controls exist.

## Recommended architecture

- Server-rendered application: Next.js with TypeScript
- Database: managed PostgreSQL with encrypted backups
- Authentication: managed email/password authentication with verified email, password reset, rate limiting, breached-password protection and secure HTTP-only sessions
- Calendar: Google Calendar API with OAuth; calculate free/busy availability server-side and never expose Alexandra's calendar credentials or unrelated events
- Payments: Stripe Invoicing and Hosted Invoice Page; treat signed webhooks as the source of payment status
- Email: transactional provider for verification, appointment, contract, invoice and reminder messages
- Files: private object storage with time-limited signed downloads
- Contracts: an e-signature provider or server-side signing workflow with document hash, signer identity, timestamp, IP/user-agent audit data and an immutable signed copy

## Required account flow

1. Register first name, last name, email and password.
2. Send a single-use email verification link.
3. Do not allow booking until verification succeeds.
4. Allow one free 15-minute discovery call per client.
5. Alexandra records the outcome as `approved` or `not_proceeding`.
6. Only approved clients can request a paid 60-minute planning consultation.
7. Hold a selected slot for a short expiry period and create a Stripe invoice.
8. Confirm the booking only after a verified `invoice.paid` webhook.
9. Release the hold when payment expires or fails.

## Core data model

- `users`: identity, verified email, timezone and account status
- `client_profiles`: onboarding state and communication preferences
- `appointments`: type, UTC start/end, timezone, Google event ID and status
- `programmes`: name, start/end dates and included-session allowance
- `programme_sessions`: programme usage linked to appointments
- `contracts`: version, immutable file, status and issued/signed timestamps
- `contract_signatures`: signer and audit evidence
- `shared_notes`: client-visible note content and published timestamp
- `private_notes`: separate access-controlled records, never returned by client APIs
- `invoices`: Stripe IDs, currency, amount and payment status
- `notification_log`: message type, recipient, provider ID and delivery status
- `audit_log`: security-relevant actions without storing unnecessary sensitive content

## Security and privacy gates

- Obtain UK legal review of coaching terms, cancellation wording and privacy documents.
- Obtain UK accountancy advice for VAT and international clients.
- Complete a data inventory, lawful-basis assessment, retention schedule and DPIA screening before collecting coaching notes.
- Keep client-shared notes separate from Alexandra's private records.
- Encrypt data in transit and at rest; restrict Alexandra's admin account with multi-factor authentication.
- Add CSRF protection, output encoding, strict validation, rate limiting and security headers.
- Provide export, correction and deletion-request procedures.
- Use processor agreements and international-transfer safeguards for every external provider.
- Never store card numbers; redirect clients to Stripe-hosted pages.

## Production events

- `user.registered` → verification email
- `email.verified` → allow discovery booking
- `appointment.requested` → create calendar hold
- `discovery.completed` → Alexandra records fit decision
- `planning.requested` → calendar hold + Stripe invoice email
- `invoice.paid` → confirm appointment + calendar event + confirmation email
- `invoice.payment_due` → reminder email
- `appointment.upcoming` → scheduled reminder email
- `contract.issued` / `contract.signed` → notification and immutable copy
- `shared_note.published` → optional notification without sensitive note content in email
