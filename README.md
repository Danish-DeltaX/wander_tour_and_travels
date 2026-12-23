# Wander — Travel Technology Platform

A painterly, editorial **Tours & Travels platform** combining a bespoke claymorphic discovery experience with trip planning, booking workflows, a customer travel hub, an RBAC-protected admin console, and future-ready B2B partner portals.

> **Demo Environment Notice:** All bookings, payments, invoices, vouchers, CRM leads, and AI concierge recommendations run locally in the browser (`localStorage` + cross-tab `BroadcastChannel` sync). No real financial transactions or external APIs are connected.

## Key Ecosystems

- **Travel Discovery (`/`, `/destinations`, `/packages`)**: Sculpted hero showcase with custom SVG organic framing, 12 bespoke impasto artworks, multi-facet filtering, sorting, global `⌘K` search, destination & package detail pages, and ambient ocean sound synthesis.
- **Trip Planning & Booking (`/planner`, `/itinerary-builder`, `/book/:packageId`, `/compare`, `/ai`)**: 10-step guided trip planner feeding directly into the Admin CRM pipeline, custom multi-city itinerary builder with live costing, simulated checkout with coupons & add-ons, side-by-side package comparison, and a labelled demo AI concierge.
- **Customer Hub (`/account/*`)**: Overview, My Trips with Trip Experience Companion, My Bookings (modify/cancel requests), Travel Calendar, Saved Itineraries, Wishlist, Saved Travellers, Downloadable Demo Documents, Payments, Alerts, Support Tickets, Loyalty & Rewards, and Profile Settings.
- **Admin Console (`/admin/*`)**: Role-based access control (7 demo staff roles), live Recharts analytics + CSV export, booking operations & refunds desk, 7-stage CRM lead pipeline, package CRUD & publishing, coupons, review moderation, vendor/transport/hotel management, campaigns, content management, and audit logs.
- **Partner Portals (`/partners/agent`, `/partners/vendor`)**: Isolated B2B preview workspaces for travel agents and suppliers.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

## Tech Stack

- **React 19** + **TypeScript 5.7** + **Vite 6**
- **React Router DOM** + **Framer Motion** + **Recharts** + **Lucide Icons**
- Scoped CSS custom property design system (`Playfair Display`, `Plus Jakarta Sans`, `Caveat`)
