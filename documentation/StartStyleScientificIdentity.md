# NV Quantum Virtual Lab — LCR Start Style Fast Fix

**Date:** 2026-12-18. **Responsible:** Builder Work. **Status:** PR validation / independent visual review required. This is a visual/product presentation fast fix, not the structural `LCR_START` protocol.

## Verified references
- LCR Framework: `AGENTS.md`, guardrails, workflow, naming, and ADR-0016/0017 in this repository.
- LCR_ASSET_ORGANIZATION_STANDARD **v1.4** from the LCR Framework folder on Google Drive (updated 2026-12-05). The local repository copy remains v1.2 and is not silently overwritten.
- NDM Lab: `code/src/pages/home/HomePage.tsx` and `code/src/styles/Global.css`, two-column editorial scientific home and neutral typography.
- LCR ResearchHub: `code/src/App.tsx`, three main CTA buttons, home research context and clear navigation.
- Unifesp-ITA Operational Excellence: `code/src/pages/home/HomePage.tsx`, `components/ui/LcrIcon.tsx` and `styles/Global.css`, scientific image, hero, and local stroke SVG controls.

## Implementation
- Bare root without hash now opens `inicio`; all previous `#explorar`, `#inventario`, `#fluxo`, etc., remain routed by the unchanged hash strategy.
- Start hero: title/subtitle, exact PT/EN descriptions, three primary actions, real hardware photo with attribution and new scientific SVG conceptual schematic.
- Research navigation: four cards. Modeling/simulation is marked planned, linking to the existing overview rather than a nonexistent simulator.
- About the Author is a dedicated independent-academic author route, linking to the original public portfolio and GitHub profile.
- Sidebar icons standardized using `NavIcon.tsx` SVG paths with one 24px viewBox and 1.7 stroke; no icon dependency, removed emoji/miscellaneous symbols from section/navigation icons.
- Home art source: `code/source/home/ScientificHeroSource.svg`; optimized static SVG: `code/public/assets/home/hero/ScientificHero.svg`; provenance: `AssetInventory.json`. Existing official photo is reused in place, not copied or renamed.
- Distinguish illustration from measurement: lattice schematic, ODMR resonance dips, laser and fluorescence, magnetic field are **conceptual**, not sensor output or experimental verification.
- No changes to simulation logic, rendering subsystem, legacy routes, canonical inventory, scientific diagrams, photogrammetry, or UI viewer functionality.
- The existing shared image viewer is used for enlarging both illustration and official hardware photo.
- Product Structure Mapping in `ProductStructure.ts` derives route/menu records from the existing `StudyPages.tsx` canonical page identities to avoid duplicating route dictionaries.

## Acceptance and evidence
- FF-01–FF-12: `code/scripts/BrowserStartStyleSmoke.mjs` (desktop/mobile screenshots, locale switch, 3 CTAs, old deep links, image viewer, planned labels, errors).
- Regression: existing `BrowserSmoke.mjs` and six other smoke scripts now explicitly visit legacy `#explorar`.
- Unit / provenance: `ProductStructure.test.ts`, `test_home_assets.py`, plus existing Vitest, Python, type-check, Pages build, SEO, naming, audit.
- Screenshots published as GitHub Actions artifact `StartStyleVisualEvidence` for the final audited SHA. Baseline available in earlier `V01VisualEvidence` artifact; these are browser-emulated, **not physical device** tests.
- Reevaluate source consistency and performance before independently approving; old assets retained. No individual Google Drive upload; backup via existing daily policy.

**ADR evaluation:** not required; presentation and navigation behavior are incremental within the existing React/Vite stack, without a new architectural commitment. Source `AGENTS.md` and LCR quality gate policies still apply.
