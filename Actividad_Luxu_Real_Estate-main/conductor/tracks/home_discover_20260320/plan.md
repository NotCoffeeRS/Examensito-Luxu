# Implementation Plan - Implement Home Discover Screen

## Phase 1: Setup & Assets [checkpoint: bac8df1]
- [x] Task: Install dependencies [e4c5ed5]
    - [ ] Install `lucide-react` for icons.
    - [ ] Initialize shadcn/ui: `npx shadcn@latest init --defaults`.
    - [ ] Install shadcn/ui components: `npx shadcn@latest add button input card badge avatar separator navigation-menu tabs toggle-group`.
- [x] Task: Configure basic layout components [e4c5ed5]
    - [ ] Create `components/ui` folder (handled by shadcn).
    - [ ] Ensure `lib/utils.ts` for class merging exists (handled by shadcn).
- [x] Task: Conductor - User Manual Verification 'Setup & Assets' (Protocol in workflow.md) [bac8df1]

## Phase 2: Core Components [checkpoint: cecc7b9]
- [x] Task: Implement Navigation Bar [95d04e1]
    - [ ] Write Tests: Create `__tests__/Navbar.test.tsx` checking for logo and links.
    - [ ] Implement Component: `components/layout/Navbar.tsx` (Responsive, using shadcn `NavigationMenu` and `Avatar`).
- [x] Task: Implement Hero Section [c30973c]
    - [ ] Write Tests: Create `__tests__/Hero.test.tsx` checking for headline and search input.
    - [ ] Implement Component: `components/home/Hero.tsx` (using shadcn `Input` and `Button`).
- [x] Task: Implement Category Filter [d86a02b]
    - [ ] Write Tests: Create `__tests__/CategoryFilter.test.tsx`.
    - [ ] Implement Component: `components/home/CategoryFilter.tsx` (Scrollable, using shadcn `Tabs` or `ToggleGroup`).
- [x] Task: Conductor - User Manual Verification 'Core Components' (Protocol in workflow.md) [cecc7b9]

## Phase 3: Listings & Assembly [checkpoint: 81d7833]
- [x] Task: Implement Property Card (Standard) [0a5aed8]
    - [x] Write Tests: Create `__tests__/PropertyCard.test.tsx` (Props: price, address, beds, baths).
    - [x] Implement Component: `components/home/PropertyCard.tsx` (using shadcn `Card` and `Badge`).
- [x] Task: Implement Featured Collection Card [84e03a3]
    - [x] Write Tests: Create `__tests__/FeaturedCard.test.tsx`.
    - [x] Implement Component: `components/home/FeaturedCard.tsx` (using shadcn `Card` and `Badge`).
- [x] Task: Assemble Home Page [805c074]
    - [x] Update `app/page.tsx` to compose all components.
    - [x] Integrate mock data for sections.
- [x] Task: Conductor - User Manual Verification 'Listings & Assembly' (Protocol in workflow.md) [81d7833]

## Phase 4: Polish & Responsive Check
- [x] Task: Mobile Responsiveness [5579d59]
    - [ ] Verify hamburger menu on mobile.
    - [ ] Verify stacking of grid items.
- [x] Task: Dark Mode Support [6f0775f]
    - [ ] Ensure Tailwind dark mode classes are applied correctly (as per globals.css).
- [ ] Task: Conductor - User Manual Verification 'Polish & Responsive Check' (Protocol in workflow.md)
