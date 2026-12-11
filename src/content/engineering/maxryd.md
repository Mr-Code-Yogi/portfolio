---
title: 'MaxRyd'
tagline: 'EV fleet and driver platform'
summary: >-
  A live platform for electric-vehicle fleet operations: a rider app for drivers, an admin panel for operators
  and the backend services behind both. Taken over from a previous developer and owned end to end, from
  development to production.
category: full-stack-platform
role: 'Full-stack owner: re-architecture, development and production support'
status: production
statusLabel: 'In production'
platforms: ['Android', 'Web admin']
stack: ['Flutter', 'React', 'Next.js', 'Node.js', 'Razorpay', 'Upgrid']
capabilities: ['Re-architecture', 'Payment integration', 'Battery-swap integration', 'Rider management', 'Vehicle management', 'Production support']
icon: '/images/apps/maxryd.jpg'
iconAlt: 'MaxRyd app icon'
links:
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=com.maxryd.app'
featured: true
order: 2
figures:
  - title: 'Platform components'
    kind: conceptual
    caption: 'Conceptual view of the platform and its integrations, based on the stated technology stack.'
    layers:
      - label: 'Clients'
        nodes:
          - label: 'Rider app'
            detail: 'Flutter'
          - label: 'Admin panel'
            detail: 'React / Next.js'
      - label: 'Services'
        nodes:
          - label: 'Backend services'
            detail: 'Node.js'
      - label: 'Integrations'
        nodes:
          - label: 'Razorpay'
            detail: 'Subscription payments'
          - label: 'Upgrid'
            detail: 'Battery swapping and battery management'
---

## Overview

MaxRyd supports electric-vehicle fleet operations and driver management. Drivers use the Rider app to monitor
battery swaps and swap locations, renew and track weekly or monthly subscriptions, view vehicle health and
history, pay in-app and raise maintenance tickets. Operators run the fleet from an admin panel backed by
shared backend services.

## My role

I took over the live platform from a previous developer and now own it end to end, from development to
production:

- Re-architecting the application.
- Resolving issues across the rider app, the admin UI and the backend.
- Improving the Razorpay payment integration.
- Working on the Upgrid integration for battery swapping and battery management.
- Extending rider management and vehicle management.
- Maintaining the live system and handling production issues in real time.

## Technology

Flutter, React, Next.js, Node.js, Razorpay and Upgrid.
