# Specification

## Summary
**Goal:** Merge the two existing She Bloomz draft landing pages into one cohesive, more polished single-page experience while keeping the current sections and brand messaging intact.

**Planned changes:**
- Review both provided draft sites and consolidate their best layout and styling ideas into one consistent landing-page design within `frontend/src/components/landing/*`.
- Unify the design system across all sections (typography hierarchy, spacing, buttons, cards, shadows, and section backgrounds/transitions) so no section feels visually “from a different draft.”
- Refine page flow and editorial rhythm (Hero → Messaging/Story → Collections preview → Contact → Footer) with consistent max-widths, padding, and smooth transitions.
- Standardize interactions and micro-animations (hover/focus states, scroll-to-section behavior, mobile menu open/close) for a consistent, performant feel.
- Accessibility/cleanup pass: ensure readable contrast (including over hero/pattern backgrounds), keyboard navigation with visible focus, anchor-link navigation that doesn’t hide content under the sticky header, and remove any draft/preview artifacts (including any admin token exposure).

**User-visible outcome:** Visitors see a single, cohesive She Bloomz landing page with the same sections (Home, Our Story, Collections, Connect) presented in a more premium, consistent design with polished interactions and accessible navigation on mobile and desktop.
