# Instagram

How to build everything on Hale's Instagram account, `hale.mtu`: grid posts, carousels, stories, highlights, reel covers and the profile itself. The plan — what to post, in what order, with which captions — is the *Hale MTÜ — Instagram launch kit*. This document is the kit's visual rules made exact with this system's tokens (`tokens/brand.css`, `tokens/typography.css`, `tokens/shape.css`, `tokens/spacing.css`, `tokens/motion.css`), marks (`assets/brand/`) and components. Where the kit and the app's own copy rules differ, the kit wins on Instagram, and the difference is named below — except on names, where this document wins.

**The account is Hale's**, the association, not the app's. It has one job: anyone who lands on it should understand in ten seconds that Hale is a real, active nonprofit building OpenVitals, a health app that keeps data on the phone.

**One-line message:** Your health data belongs on your device, not on someone's server.

## Canvas

Design at **360px wide and export at 3×**. A 1080px image is exactly three times the 360dp phone the app is designed for, so every token applies unchanged and a component drawn at 1× appears at its true size.

| Format | Design at | Export | Notes |
|---|---|---|---|
| Grid post, carousel slide | 360 × 450 | 1080 × 1350 (4:5) | The profile grid crops to 3:4: keep the title and the mark inside the central 336px of the width. |
| Story, highlight slide, reel | 360 × 640 | 1080 × 1920 | Keep text and marks out of the top and bottom 84px (250px exported). |

- **Margins:** `--ov-space-6` (24px, 72px exported) on every side.
- **Spacing:** the 4dp grid only; `--ov-space-6` between the blocks of a slide.

## Two templates only

Every slide is one of these two. Nothing else is designed per post.

**1. Text slide** — a brand-colour background and large type.

- Ground: one solid colour. `--hale-deep` is the default; `--hale-pale` is the alternate, for the second voice in a pair (claim and proof) and for relief inside a long carousel; `--hale-teal` only for a single-image post.
- Text pairs that pass, and no others:

| Ground | Text | Contrast |
|---|---|---|
| `--hale-deep` | white | 9.1:1 |
| `--hale-deep` | `--hale-pale` | 7.0:1 |
| `--hale-pale` | `--hale-deep` | 7.0:1 |
| `--hale-teal` | white | 5.8:1 |

- One idea, one sentence where possible. Type is left-aligned and starts at the top margin; the mark sits in a bottom corner.
- **Coral is the dot.** It appears inside the marks and nowhere else: not as text (3.1:1 at best), not as a rule, bar, button or background.
- No gradients, photographs, textures, patterns or shadows. If a slide needs a shape, use flat discs, pills and blocks cut with `--ov-radius-lg`, `--ov-radius-xl` or full circles, in the four `hale-*` colours.

**2. Screenshot slide** — a device frame on a neutral background.

- Ground: `--ov-background` or white. One real screenshot from `assets/screens/`, or interface built from the components, per slide. Real interface, never an illustration of it.
- Device frame: a plain rounded rectangle, corners `--ov-radius-xl`, `--ov-elevation-3`; no brand of phone, no reflections.
- One label per slide saying what the screen does, in six words or fewer, in `--hale-deep`.
- Interface drawn beside a screenshot uses the `warm` theme, which is the theme every screenshot was taken in; interface shown alone uses `light`. Cards inside stay flat, and metric accents stay on icons, chart strokes and progress fills.

## Type: one typeface, two sizes

Roboto only. The wordmark is an image and is never typed.

| Role | Style | At export |
|---|---|---|
| Title: the one sentence of a text slide, a cover title, a number | `.ov-headline-lg` — 32/40, 700 | 96px |
| Support: a second line, a screenshot label, "Link in bio" | `.ov-title-lg` — 22/28, 600 | 66px |

- Nothing smaller: 20px at 1× is the floor (60px on a 1080px slide), so it reads in the grid. The app's body and label styles are too small for a slide and are used only inside drawn interface.
- A title is at most four lines. A list such as "No account. No ads. No cloud." is one title, one item per line.
- Sentence case. Numbers first: when a slide carries a number, the number is the title and its unit and context are the support line.

## Marks and fixed slides

- **Profile photo:** the mark only, on a solid brand colour: `assets/brand/hale-mark-launcher.png` (the h on the pale square). The wordmark is unreadable at 110px and is never the avatar.
- **Corner mark:** `assets/brand/hale-mark-pale.png` on `--hale-deep` and `--hale-teal`, `assets/brand/hale-mark.png` on `--hale-pale` and white; 40px across, in the bottom-left corner inside the margin. One mark per slide.
- **Closing slide**, the same on every carousel: a text slide on `--hale-deep` with the lockup `assets/brand/hale-lockup-stacked-pale.png` centred, one line in `.ov-title-lg` beneath it, and "Link in bio".
- **Pinned covers** (Meet Hale · Where does your health data go? · Who is behind Hale) share one layout so the top row of the grid reads as a header: a text slide on `--hale-deep`, the title in `.ov-headline-lg` at the top-left, the corner mark at the bottom-left.
- **Highlight covers:** a single Material Symbols Outlined glyph, weight 500, unfilled, in `--hale-pale`, centred on solid `--hale-deep`. About: the Hale mark (`assets/brand/hale-mark-pale.png`) instead of a glyph · Privacy: `lock` · The app: `smartphone` · Open: `code` · Support: `favorite`.
- **App marks:** when a slide is about one app, its mark (`assets/brand/openvitals-logo.png`, `assets/brand/openwatch-mark.png`, `assets/brand/openbridge-mark.png`) may replace the corner mark. The OpenVitals heartbeat is `--hale-pale` and runs past the disc, so place it on `--hale-deep` or white, not on `--hale-pale`.
- Never build a badge from the mark and the wordmark; where both are needed, use the lockups as supplied. Never redraw, recolour, crop, outline or put a shadow under a mark.

## Formats from the launch kit

| Kit item | Template | Notes |
|---|---|---|
| Carousel (the default format) | Text slides, screenshot slides, then the closing slide | One ground across the text slides of a carousel; one idea per slide. |
| Single image ("No account. No ads. No cloud.") | Text slide | Three lines of title on `--hale-deep`. |
| Reel (30 seconds inside OpenVitals) | Screen recording in the device frame on `--ov-background`; cover is a pinned-cover layout | Captions burned in, in `.ov-title-lg`, `--hale-deep`, outside the safe areas. |
| Highlight slide | Text slide, or one sentence over a screenshot slide | One sentence per slide; each highlight stays under ten slides. |
| Story formats (build log, release day, privacy myth, ask us, receipts, thank you) | Screenshot slide for anything shown, text slide for anything said | Leave the lower-middle of the canvas free where a sticker will sit. |

## Words

- **Voice:** calm and factual. Short sentences. No hype words, no fear-mongering about competitors, no wellness or medical claims. Show receipts instead of adjectives: a screenshot, a link to the code, a number.
- **Person:** first person plural on Instagram — "We cannot see your data." — speaking to **you**. This is the kit's rule for the account; inside the app, copy never uses the first person.
- **Lead with what does not happen:** "No account. No ads. No cloud. No tracking."
- **Be literal:** every claim on a slide or in the bio must be true of the current release.
- **Honesty about data:** when a number is an estimate, keep the hedge ("Estimated", "low confidence").
- **No emoji**, in the image or the caption. Arrows and the middle dot are type, and are fine ("Get it on Android ↓", "Open source · No account").
- **Name:** the account is **Hale**, the association; the app is **OpenVitals**. Hale builds OpenVitals: never "Hale OpenVitals", never "Hale (formerly OpenVitals)", and never Hale as the name of the app. Write Hale MTÜ where the legal name is needed. Where the launch kit calls the app Hale or describes a rename, this rule replaces it.
- **Hashtags:** three to five, at the end of the caption. Every post: `#privacy #opensource #healthdata`. Product: `#android #healthtracking #fdroid #healthconnect`. Mission: `#digitalrights #dataprivacy #foss #nonprofit`.
- **Alt text** on every image, stating what the slide says, numbers included.

## Motion

Reels and animated stories use the system's four durations: 120ms for a press, 300ms for one element changing, 550ms for a chart drawing in, 1200ms for a single progress sweep. Ease with `--ov-easing-standard`, or `--ov-easing-decelerate` for entrances. No bounce, no scale-pop, no loops, no decorative movement.

## Before posting

- The slide is one of the two templates, in one typeface and two sizes, nothing under 60px at export.
- Every text pair is in the table above. Coral appears only inside a mark.
- No gradient, photograph background, texture, shadowed card or emoji.
- A carousel ends on the closing slide. A story keeps its top and bottom 250px clear.
- Alt text is written, and every claim is true of the current release.
