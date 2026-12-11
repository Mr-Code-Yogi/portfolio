---
title: 'Hazri'
tagline: 'Smart attendance with layered verification'
summary: >-
  A classroom attendance product for institutions, offered as SaaS on Android and iOS. Attendance is accepted
  only when location, classroom proximity, identity and liveness checks all pass, and screen-replay attacks are
  rejected.
category: mobile-application
role: 'Android & iOS developer'
status: production
statusLabel: 'In production · SaaS'
organisation: 'Published by Ved Trust Foundation'
platforms: ['Android', 'iOS']
capabilities: ['GPS geofencing', 'Beacon proximity', 'Face recognition', 'Liveness detection', 'Anti-spoofing', 'Screen moiré detection']
icon: '/images/apps/hazri.png'
iconAlt: 'Hazri app icon'
links:
  - label: 'Google Play'
    url: 'https://play.google.com/store/apps/details?id=org.hazri.app'
featured: true
order: 1
figures:
  - title: 'Verification layers'
    kind: conceptual
    caption: 'Conceptual view of the checks a student passes before attendance is recorded. All checks must succeed.'
    layers:
      - nodes:
          - label: 'GPS location'
            detail: 'On campus'
      - nodes:
          - label: 'Beacon proximity'
            detail: 'Inside the classroom'
      - nodes:
          - label: 'Face recognition'
            detail: 'Right student'
          - label: 'Liveness detection'
            detail: 'Live person'
      - nodes:
          - label: 'Anti-spoofing'
            detail: 'Screen moiré detection rejects replayed photos or video'
      - nodes:
          - label: 'Attendance recorded'
---

## Problem

Manual roll calls in large classes are slow, and simple digital check-ins are easy to game: a student can mark
attendance for an absent friend, or hold up a photo or video of them on another phone.

## Approach

Hazri accepts attendance only when several independent checks agree:

- **GPS location** confirms the student is on campus.
- **Beacon proximity** confirms the phone is inside the classroom, not just nearby.
- **Face recognition** confirms the student's identity, and **liveness detection** confirms a live person.
- **Anti-spoofing**, including **screen moiré detection**, rejects photos or videos replayed from another
  screen.

## Product

Hazri is offered to institutions as a SaaS product on Android and iOS, with additional proprietary features
that are not described here.

## Role

Android and iOS application development.
