# ADR 001: Selection of Django 5 + MySQL 8.0 + React TypeScript Architecture

**Status**: Accepted  
**Date**: 2026-08-10  
**Context**: Development of a high-performance, secure Furniture E-Commerce Platform.  

## Decision
Adopt a decoupled architecture consisting of:
- **Backend**: Django 5.x with Django REST Framework (DRF) & Python 3.11+.
- **Database**: MySQL 8.0+ (InnoDB Engine) with B-Tree indexes and ORM connection pooling.
- **Frontend**: React 18+ with TypeScript, Vite/Next.js (SSR/SSG), and atomic UI components.
- **Caching**: Redis 7.0 for edge response caching & session state.

## Rationale
1. **Built-in Security**: Django provides native protection against SQL Injection, CSRF, XSS, and Clickjacking.
2. **ACID Transaction Integrity**: MySQL 8.0 supports row-level locks (`SELECT FOR UPDATE`) within `transaction.atomic()` blocks, eliminating inventory race conditions during peak sales.
3. **SEO & Core Web Vitals**: React SSR/SSG ensures optimal product indexability and LCP < 2.5s.

## Consequences
- Team maintains clear separation of concerns between Frontend (UI/UX) and Backend (Domain & Data).
- Standardized REST API contracts documented via Swagger / OpenAPI specs.
