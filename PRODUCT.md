# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Indian pre-retirees aged roughly 50–60: salaried professionals who are one to ten years from retirement. They want to know how ready they are for life after work beyond money: purpose, health, relationships and daily routine. Couples planning together are served by CORI (Partner A pays and invites Partner B with a code).

Secondary audience: Silver Spring admins who manage assessment types, questions, interpretation bands, coupons, reminders and analytics.

## Product Purpose

Silver Spring runs psychometric retirement-readiness assessments. A user registers, answers reflective questions on a sliding scale, and gets a scored result across five dimensions (always in this order: Lifestyle, Mental, Physical, Psychological, Social) with interpretation bands, recommended actions, peer comparison and a downloadable PDF report.

Success means a user finishes the assessment, sees enough of their result to trust it, and pays for the full report.

## Positioning

Silver Spring is India's first dedicated retirement transition coaching practice. It looks at the non-financial side of retirement, which financial planners do not cover.

## Operating Context

- Assessments: SSRI (Silver Spring Readiness Index), PRAI, and CORI (Couples Retirement Index, a dyadic flow).
- Payments run through Razorpay in rupees. Coupons exist.
- Separate paid product: the "Designing Your Next Phase" retirement workbook (PDF) by Rajat Mathur.
- Reminder emails go out to users who stalled (signed up but idle, bought the workbook without taking the test, took the assessment without buying the workbook).
- Analytics run in PostHog.

## Capabilities and Constraints

- **Monetization (revamp in progress, decided):** the assessment is free for everyone. The full report is a one-time payment. It covers what each dimension score means, peer comparison charts (by age, gender and all users), the radar profile, all recommended actions, and the PDF. The workbook stays a separate paid product.
- The old flow (pay before taking the assessment) is being replaced because users would not pay before they had seen any result.
- Paid content must be withheld by the backend for unpaid results, not only blurred in the UI.
- Stack: Next.js App Router, Apollo GraphQL with codegen, Zustand, shadcn/ui, Tailwind CSS 4.
- Undecided: report price, whether a report + workbook bundle comes later, and the split between mobile and desktop traffic.

## Brand Commitments

- Name: Silver Spring. Logo at `public/silverspring_logo.png`.
- Voice: speaks to the user as "you", warmly and plainly. Reassures about effort and cost up front ("One assessment. Lifetime access. No subscriptions or hidden fees."). Honest about limits (cohort comparisons are for context only). No emoji in UI copy. Prices in rupees.
- Founder Rajat Mathur is the main trust signal.

## Evidence on Hand

- Founder credibility: Rajat Mathur, founder of India's first retirement transition coaching practice.
- Photography of people and couples in `public/images` (hero, dimensions, process steps) and assessment preview screenshots.
- No confirmed testimonials, user counts, outcome statistics or press. Do not invent them.

## Product Principles

1. Show value before asking for money: users see their real score before any paywall.
2. Be honest about what is locked and what it costs, with no dark patterns or fake urgency.
3. Retirement is more than finances: every surface should reflect the five-dimension view.
4. Calm and personal over salesy. This is a life decision, not an impulse purchase.

## Accessibility & Inclusion

Users are mostly 50+. Larger readable text, high contrast and plain language are firm requirements. Touch targets must be at least 44px.
