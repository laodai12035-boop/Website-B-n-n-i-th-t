# ADR 002: Tokenized Payment Integration Strategy (PCI-DSS Compliance)

**Status**: Accepted  
**Date**: 2026-08-10  
**Context**: Secure handling of credit card and digital wallet transactions for furniture purchases.  

## Decision
Outsource raw card processing to **Stripe Elements** and **PayPal REST SDK** via **Tokenization**:
- Client-side React application captures user payment details directly into provider SDKs and receives a secure payment token (`payment_token`).
- Python Django backend processes orders using `payment_token` and provider secret keys over HTTPS.
- Zero raw card numbers, CVVs, or expiration dates touch application servers or MySQL databases.

## Rationale
1. **PCI-DSS Compliance**: Minimizes PCI audit scope to SAQ A level.
2. **Security**: Eliminates the liability of storing sensitive financial cardholder data locally.
3. **Multi-Currency Support**: Native handling of international and domestic payment methods.

## Consequences
- Requires valid test API keys (`STRIPE_PUBLIC_KEY`, `STRIPE_SECRET_KEY`) for local development.
- Transactions are logged with provider `transaction_id` in `PaymentTransaction` MySQL table for reconciliation.
