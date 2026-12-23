---
name: openvitals-design
description: Use this skill to generate well-branded interfaces and assets for Hale and its apps (OpenVitals, a privacy-first Health Connect dashboard, activity tracker, and manual-entry app for Android; OpenWatch; OpenBridge), either for production or throwaway prototypes/mocks/etc. Contains the Hale brand marks and palette, and the OpenVitals design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files. The binding standards live in `docs/` — audit-3 (current findings and backlog, for the three apps; audit-1 and audit-2 are the record of the earlier ones), screen-rhythm (layout), iconography (outlined-only, glyph registry), accessibility (floors: 3:1/4.5:1 contrast, 48dp targets, 200% type), components-map (which components exist in which app).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key things to know about the Hale brand (read "The Hale family" in the README):
- Hale is the non-profit association that publishes OpenVitals, OpenWatch and OpenBridge. Its mark is a bare lowercase h with a coral dot; its wordmark is "hale." in Bricolage Grotesque with a coral full stop. The two are used in different places, never as one badge.
- Every app mark is built on the OpenVitals disc (primary teal, pale heartbeat, coral dot): OpenWatch puts it in a watch bezel, OpenBridge under an arch. The marks are supplied in `assets/brand/`; never redraw or recolour them.
- Four brand colours in `tokens/brand.css`: deep teal #1F4E5F, primary teal #006E8F, pale #CFE6EC, coral #E0735A. They paint marks, sites and store graphics, not app UI. Coral is one dot per mark and never text.

Key things to know about OpenVitals:
- Material 3, restrained health-dashboard style: neutral surfaces, one accent per metric, flat cards (depth by surface tone, not shadow), 12px card corners.
- Roboto type (Material default); Material Symbols Outlined icons; no emoji.
- The product is the blue/teal static scheme: light (`:root`), `[data-theme="dark"]` and `[data-theme="amoled"]`. Dynamic colour is off by default; `[data-theme="warm"]` is one sample of it. `"outdoor"` is the workout recorder, `"wear"` is OpenWatch on a watch. Metric accents are fixed.
- There is no bottom navigation bar and no Daily readiness screen: everything opens from the dashboard, and readiness is a card on Body energy.
- Metric accents are contrast-audited. Never brighten one to make it "pop" — that is the exact regression this palette was built to fix. They are for icons and strokes; text under 24px is `on-surface` or `on-surface-variant`. Draw them at full strength where the shape carries the value.
- Copy is calm and factual, sentence case, addresses "you", numbers-first, honest about data confidence.
- Link `styles.css` for tokens. Components live under `components/` (namespace `OpenVitalsDesignSystem_626946`); full screens under `ui_kits/openvitals-app/`.
- **The app is Kotlin/Jetpack Compose**, in the sibling `OpenVitals` repository (https://github.com/Hale-MTU/OpenVitals). When working on production code the real theme is that repo's `app/src/main/kotlin/tech/mmarca/openvitals/ui/theme/` — `Color.kt`, `Type.kt`, `Theme.kt`, `DesignTokens.kt`, `ReducedMotion.kt` — plus `ui/charts/ChartTokens.kt`. Values there win over values here; scales and component contracts here win over bare numbers there.
  - The app was Flutter/Dart between 2026-07-09 and 2026-08-02. Where a note in `docs/` still names a Dart file, it is history, not a reference.
- **OpenWatch** (https://github.com/Hale-MTU/OpenWatch) copies this theme in `core/ui`; its watch app is Compose for Wear OS with default type and shapes. **OpenBridge** (https://github.com/Hale-MTU/OpenBridge) has no theme yet.
