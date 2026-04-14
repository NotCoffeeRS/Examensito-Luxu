# Specification: Home Discover Screen

## Context
The Home Discover Screen is the primary landing page for LuxeEstate. It serves as the entry point for users to search for properties, browse categories, and view featured collections.

## User Stories
- **Search:** As a user, I want to search for properties by location or keywords so I can find relevant homes.
- **Browse Categories:** As a user, I want to filter properties by type (House, Apartment, Villa, etc.) to narrow down my options.
- **View Featured:** As a user, I want to see curated "Featured Collections" to discover premium properties.
- **View New:** As a user, I want to see "New in Market" listings to stay updated.
- **Navigation:** As a user, I want a responsive navigation bar to access other parts of the app.

## Design Requirements
- **Source:** `prd/resources/home_discover_screen/` (HTML & Screen).
- **Style:** "Nordic" minimalist aesthetic. High contrast, clean lines.
- **Responsive:** Mobile-first design.
- **Components:**
  - **Navbar:** Sticky, with logo, links (Buy, Rent, Sell), and user actions (Search, Notifications, Profile).
  - **Hero:** Large search bar, "Find your sanctuary" headline.
  - **Filters:** Horizontal scrollable pills for categories.
  - **Featured Collections:** Large cards with background images and overlay text.
  - **New in Market:** Grid of standard property cards.

## Technical Requirements
- **Framework:** Next.js 16 (App Router).
- **Styling:** Tailwind CSS 4.
- **UI Components:** [shadcn/ui](https://ui.shadcn.com/)
    - `Button`, `Input`, `Card`, `Badge`, `Avatar`, `Separator`, `NavigationMenu`, `Tabs` (or `ToggleGroup`).
- **Icons:** Material Icons (as per mockups) or Lucide React (if preferred for Next.js). *Decision: Use Lucide React for modern React integration, unless strict visual match requires Material.*
- **Fonts:** Geist Sans (Body), Geist Mono (Data).
- **Data:** Use mock data initially for listings.

## Acceptance Criteria
- [ ] Page matches high-fidelity design in `prd/resources/`.
- [ ] Search input is functional (visual only for now).
- [ ] Category filters are interactive (visual toggle).
- [ ] Responsive behavior works on Mobile (375px) and Desktop (1440px).
- [ ] Accessibility pass (semantic HTML, aria-labels).
