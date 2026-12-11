# VTCD2026 Success Banner Design

## Intent

Celebrate the successful conclusion of the 8th International Conference on Smart Vehicular Technology, Transportation, Communication and Applications (VTCD2026) on the homepage and direct visitors to its feature page.

## Goals and non-goals

- Replace the placeholder banner with a visually prominent event spotlight card.
- Include the conference title, a concise post-event success message, and a clear link to `https://www.cc.miyazaki-u.ac.jp/imagelab/`.
- Keep the change within the existing feature banner component.
- Do not add attendance figures, awards, outcomes, new assets, or a new page.

## Constraints

- Follow the existing Next.js and Tailwind CSS patterns.
- The destination is external and should open safely in a new tab.
- Use only confirmed event details; no unsupported impact claims.

## Approaches

- **Keep the blue banner:** Minimal and consistent, but provides less event-focused prominence.
- **Event spotlight card (selected):** Gives the completed conference a stronger visual presence while keeping the change scoped to the banner.

The event spotlight card is selected to emphasize the conference's success as requested, without expanding into a homepage redesign.

## Design

Replace the generic heading and sentence in `components/features/feature-banner.tsx` with an accessible event-focused card. Present a short celebratory completion statement, the full conference title, and a prominent link labeled to make it clear visitors can view the conference feature page. Use responsive spacing and the existing Tailwind styling conventions. Do not introduce localization changes, new dependencies, or unverified event metrics.

## Open decisions

None. The conference page URL and preferred spotlight-card treatment were provided by the user.
