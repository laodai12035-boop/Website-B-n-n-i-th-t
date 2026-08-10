<!--
### Sync Impact Report
- **Version Change**: 1.0.0 → 1.1.0
- **Modified Principles**:
  - I. Code Quality & Standards: Explicitly defined Python (FastAPI/Django) backend stack with mypy/Pydantic type safety and MySQL relational database standard.
- **Added Sections**: None.
- **Removed Sections**: None.
- **Deferred Items / TODOs**: None.
-->

# Furniture E-Commerce Platform Constitution

## Core Principles

### I. Code Quality & Standards
- **Frontend Framework & Language**: All frontend components MUST be written in React with strict TypeScript. `any` types are strictly prohibited.
- **Backend Framework & Language**: All backend services and APIs MUST be written in Python (FastAPI or Django) with strict type hinting, validated via Pydantic schemas and `mypy` type checking.
- **Database & Persistence**: Data persistence MUST utilize MySQL as the primary relational database system. All database access MUST use ORM (SQLAlchemy or Django ORM) with explicit connection pooling and strict indexing strategies. `SELECT *` queries are strictly forbidden.
- **Formatting & Linting**: Code consistency MUST be automatically enforced via ESLint & Prettier for frontend, and Black, Ruff, or Flake8 for Python backend code.
- **Architecture**: A modular, clean layered architecture MUST be maintained (Controller/Handler → Service/UseCase → Repository/ORM). UI elements MUST be isolated from domain business logic.
- **Test Coverage**: Critical business logic paths (e.g., checkout calculations, cart state mutations, authentication flows, payment handlers) MUST maintain at least 80% test coverage using Pytest and Jest/Vitest.

Rationale: Defining clear technology stack boundaries (React + TypeScript for Frontend, Python + MySQL for Backend) and strict typing prevents runtime regressions, accelerates developer onboarding, and ensures long-term system maintainability.

### II. User Experience & Accessibility
- **Mobile-First Responsiveness**: All layouts MUST be designed mobile-first and tested at standardized breakpoints: 320px (Mobile S), 768px (Tablet), 1024px (Desktop), and 1440px (Wide Desktop).
- **Core Web Vitals & Loading**: Page load times MUST be under 3 seconds on standard 4G connections, with Largest Contentful Paint (LCP) < 2.5s.
- **SEO Optimization**: Product listing and product detail pages MUST use Server-Side Rendering (SSR) or Static Site Generation (SSG) to ensure search engine indexability and optimal metadata rendering.
- **Accessibility (a11y)**: The web application MUST comply with WCAG 2.1 Level AA standards, ensuring full keyboard navigation, screen reader compatibility, and ARIA attributes.
- **User Personalization**: The application MUST support dark mode toggling and customizable font sizes without layout distortion.

Rationale: High performance and accessible design directly impact customer conversion rates, SEO rankings, and user retention in e-commerce.

### III. Performance Requirements & Reliability
- **Media Optimization**: Images MUST be served in WebP/AVIF formats with dynamic responsive srcsets, explicit width/height parameters, and lazy loading for off-screen assets.
- **Bundle Optimization**: Critical initial bundle size MUST NOT exceed 200KB (gzipped) per route chunk. Code splitting and tree shaking MUST be strictly utilized.
- **Uptime SLA**: The production deployment environment MUST maintain 99.9% uptime SLA.
- **Caching Strategy**: Static assets MUST leverage long-term browser caching (Cache-Control with immutable hashes), and Python API responses MUST implement appropriate HTTP headers and Redis edge caching.

Rationale: Slow asset loading increases cart abandonment. Strict performance budgets guarantee smooth shopping experiences even on high-latency mobile networks.

### IV. Security & Data Protection
- **Protocol Enforcement**: All HTTP traffic MUST be automatically redirected to HTTPS with HSTS enabled.
- **Input Validation**: Strict schema-based input validation and sanitization MUST be enforced at both boundary layers (client DTOs and Pydantic/Django DTOs) to prevent XSS, SQL Injection, and data corruption.
- **CSRF & Rate Limiting**: All state-modifying requests MUST include anti-CSRF protections. Public Python API endpoints MUST implement IP-based and user-based rate limiting (e.g., slowapi / Redis rate limiter).
- **Payment Gateway Security**: Payment handling MUST be completely outsourced to PCI-DSS compliant providers (Stripe / PayPal) using secure tokens. No sensitive cardholder data shall touch application servers or MySQL databases.

Rationale: E-commerce platforms are prime targets for malicious attacks. Defense-in-depth protects customer trust, financial integrity, and business reputation.

### V. Testing Strategy & Quality Assurance
- **Unit Testing**: Python business logic, utility functions, state reducers, and custom hooks MUST be thoroughly unit-tested (Pytest / Jest).
- **Integration Testing**: Python API endpoints, MySQL database queries, and external service connectors MUST be validated via integration tests.
- **End-to-End (E2E) Testing**: Critical user journeys (Product Search → Add to Cart → Checkout → Payment Confirmation) MUST be automated with E2E tests before production release.
- **Visual Regression Testing**: Reusable UI component libraries MUST undergo visual regression testing to prevent unexpected layout breakage across releases.

Rationale: Comprehensive, layered testing builds confidence for rapid deployment while protecting critical revenue-generating user paths from regressions.

### VI. Development Workflow & Release Management
- **Branching Model**: Development MUST follow Git Flow using feature branches (`feature/`, `bugfix/`, `hotfix/`). Direct commits to `main` or `develop` are prohibited.
- **Commit Messages**: Commits MUST strictly adhere to the Conventional Commits specification (e.g., `feat:`, `fix:`, `docs:`, `refactor:`).
- **Automation & CI/CD**: All Pull Requests MUST automatically run linters, type checks (`mypy` / TypeScript), unit/integration tests, and build checks via CI pipeline.
- **Code Review**: A minimum of one approved code review from a senior peer is mandatory before merging any PR.
- **Staging Deployment**: Every release candidate MUST be validated in a production-identical staging environment prior to production deployment.

Rationale: Structured workflows minimize integration friction, promote code ownership, and ensure seamless delivery cycles.

### VII. Data, Analytics & Observability
- **Privacy & GDPR Compliance**: User data collection MUST comply with GDPR and privacy regulations (explicit cookie consent, data anonymization, right to erasure).
- **Analytics Tracking**: Event telemetry MUST be integrated (Google Analytics / Plausible) to track conversion funnels and user engagement without collecting personally identifiable information (PII).
- **Error Monitoring**: Real-time error monitoring (Sentry / LogRocket) MUST capture unhandled exceptions with sanitized stack traces and context identifiers.
- **Synthetic Monitoring**: Automated Lighthouse CI audits MUST evaluate every PR for performance, SEO, and accessibility regression.

Rationale: Observability and analytics provide actionable business insights while proactive error monitoring prevents extended downtime.

### VIII. Documentation & Knowledge Management
- **API Contracts**: All Python APIs MUST be documented using OpenAPI / Swagger specs (auto-generated via FastAPI / Swagger UI) and kept in sync with code releases.
- **Component Documentation**: Interactive component stories MUST be maintained in Storybook for all UI design system components.
- **Repository Setup**: A comprehensive `README.md` MUST provide zero-to-hero local development setup (Python venv/Poetry, MySQL docker setup, env variables), and build instructions.
- **Architectural Decisions**: Significant structural changes MUST be recorded as Architecture Decision Records (ADRs) under `docs/adr/`.

Rationale: Clear, up-to-date documentation reduces friction across developer teams and ensures long-term system maintainability.

## Governance

### Amendment Procedure
1. Any team member may propose an amendment to this constitution by submitting a Pull Request amending `.specify/memory/constitution.md`.
2. Proposed amendments MUST include a rationale, impact analysis on existing systems, and a migration plan if applicable.
3. Adoption requires approval from engineering leads and unanimous consensus among active core maintainers.

### Versioning Policy
This constitution strictly follows Semantic Versioning (`MAJOR.MINOR.PATCH`):
- **MAJOR**: Removal or fundamental redefinition of non-negotiable principles.
- **MINOR**: Addition of new principles or significant expansion of governance rules.
- **PATCH**: Clarifications, formatting improvements, and minor non-semantic adjustments.

### Compliance Review Expectations
- All Pull Requests MUST be evaluated against the principles set forth in this document.
- Automated CI quality gates enforce linting, test coverage, build performance, and security scanning.
- Periodic constitutional reviews SHALL take place quarterly to adapt principles to technological or business evolutions.

---

**Version**: 1.1.0 | **Ratified**: 2026-08-10 | **Last Amended**: 2026-08-10
