---
name: neto-design
description: Use this skill to generate well-branded interfaces and assets for Neto, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping. Neto is an Android accessibility overlay that shows gig drivers (Uber/Cabify/DiDi) their net earnings before they accept a ride.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files — in particular `colors_and_type.css` for the token system and `ui_kits/neto_android/` for the component recreations of the primary product.

If creating visual artifacts (slides, mocks, throwaway prototypes, landing pages, social cards, etc.), copy assets out of `assets/` and `ui_kits/` and create static HTML files for the user to view. Always use the tokens from `colors_and_type.css` rather than inventing new colors.

If working on production code, you can copy assets, read the rules in `README.md`, and use the component recreations in `ui_kits/neto_android/` as reference for building the real thing.

Key reminders for Neto specifically:

- **Spanish-first.** Default copy language is neutral LatAm Spanish with "vos" for rioplatense contexts.
- **Two colors.** Navy `#3B495C` and green `#0AAE4D` do almost all the work. Green = profit; never spend it on decoration.
- **Numbers are the product.** Always use the monospace / tabular-nums font for monetary figures. Always show the sign on deltas (`+$620` / `−$80`).
- **No emoji.** No gamified copy. Calm, numerate, pro-driver.
- **The signature surface is the overlay card** — a translucent navy card that floats on top of Uber/Cabify/DiDi. See `ui_kits/neto_android/` for the canonical implementation.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask clarifying questions (surface, locale, audience — driver vs. investor vs. support team), and act as an expert designer who outputs HTML artifacts or production code, depending on the need.
