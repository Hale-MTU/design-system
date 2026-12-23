// Generated from components/ by scripts/bundle.mjs. Do not edit: run `npm run bundle`.
(() => {
const modules = {
"components/buttons/Button": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Button = Button;
const react_1 = __importDefault(require("react"));
/**
 * OpenVitals button — Material 3 button family (Filled / Tonal / Outlined / Text).
 * Mirrors OpenVitalsButton in ui/components/DetailCards.kt. Filled = primary
 * action, Tonal = secondary action (e.g. dashboard "Log"), Outlined/Text = low
 * emphasis. Pill-shaped, 40px min height, label + optional leading icon.
 */
function Button({ children, variant = 'filled', size = 'medium', icon, iconPosition = 'leading', disabled = false, fullWidth = false, onClick, style, ...rest }) {
    const heights = { small: 36, medium: 40, large: 48 };
    const height = heights[size] || 40;
    const palettes = {
        filled: {
            background: 'var(--ov-primary)',
            color: 'var(--ov-on-primary)',
            border: '1px solid transparent',
        },
        tonal: {
            background: 'var(--ov-secondary-container)',
            color: 'var(--ov-on-secondary-container)',
            border: '1px solid transparent',
        },
        outlined: {
            background: 'transparent',
            color: 'var(--ov-on-surface-variant)',
            border: '1px solid var(--ov-outline-variant)',
        },
        text: {
            background: 'transparent',
            color: 'var(--ov-primary)',
            border: '1px solid transparent',
        },
    };
    const palette = palettes[variant] || palettes.filled;
    const glyph = icon ? (react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 18, lineHeight: 1, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 20" }, "aria-hidden": "true" }, icon)) : null;
    return (react_1.default.createElement("button", { type: "button", onClick: disabled ? undefined : onClick, disabled: disabled, style: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            height,
            width: fullWidth ? '100%' : 'auto',
            padding: `0 ${size === 'small' ? 16 : 24}px`,
            borderRadius: 'var(--ov-radius-full)',
            fontFamily: 'var(--ov-font-sans)',
            fontSize: 'var(--ov-label-lg-size)',
            fontWeight: 'var(--ov-weight-medium)',
            letterSpacing: 'var(--ov-label-lg-tracking)',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.38 : 1,
            transition: 'filter 120ms ease, opacity 120ms ease',
            WebkitTapHighlightColor: 'transparent',
            ...palette,
            ...style,
        }, onMouseDown: (e) => { if (!disabled)
            e.currentTarget.style.filter = 'brightness(0.94)'; }, onMouseUp: (e) => { e.currentTarget.style.filter = 'none'; }, onMouseLeave: (e) => { e.currentTarget.style.filter = 'none'; }, ...rest },
        glyph && iconPosition === 'leading' && glyph,
        react_1.default.createElement("span", null, children),
        glyph && iconPosition === 'trailing' && glyph));
}
},

"components/buttons/IconButton": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IconButton = IconButton;
const react_1 = __importDefault(require("react"));
/**
 * Icon-only button. Two treatments from source:
 *  - "plain"   → bare 48px IconButton (the touch floor), for top-bar actions and steppers.
 *  - "surface" → OpenVitalsIconSurfaceButton: 52px filled circle on a
 *    surface-container tone, used for the date-nav chevrons / calendar.
 */
function IconButton({ icon, variant = 'plain', size, disabled = false, label, onClick, style, ...rest }) {
    const isSurface = variant === 'surface';
    const dim = size || (isSurface ? 52 : 48);
    const glyphSize = 24;
    return (react_1.default.createElement("button", { type: "button", "aria-label": label, title: label, onClick: disabled ? undefined : onClick, disabled: disabled, style: {
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: dim,
            height: dim,
            borderRadius: 'var(--ov-radius-full)',
            border: 'none',
            background: isSurface ? 'var(--ov-surface-container)' : 'transparent',
            color: isSurface ? 'var(--ov-on-surface)' : 'var(--ov-on-surface-variant)',
            cursor: disabled ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.38 : 1,
            transition: 'filter var(--ov-motion-press) ease, background var(--ov-motion-press) ease',
            WebkitTapHighlightColor: 'transparent',
            ...style,
        }, onMouseDown: (e) => { if (!disabled)
            e.currentTarget.style.filter = 'brightness(0.93)'; }, onMouseUp: (e) => { e.currentTarget.style.filter = 'none'; }, onMouseLeave: (e) => { e.currentTarget.style.filter = 'none'; }, ...rest },
        react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: glyphSize, lineHeight: 1, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }, "aria-hidden": "true" }, icon)));
}
},

"components/cards/Card": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Card = Card;
const react_1 = __importDefault(require("react"));
/**
 * OpenVitalsCard — the base surface for every dashboard/detail card.
 * Flat (0 elevation), 12px (medium) radius, sits on a surface-container tone.
 * Depth comes from tone steps, not shadow. Mirrors OpenVitalsCard in
 * ui/components/DetailCards.kt with its style variants. `accent` tints the card on
 * true black only (--ov-accent-tint-card); in every other theme it is `neutral`,
 * and the accent stays on the glyph.
 */
function Card({ children, variant = 'neutral', accentColor, radius = 'md', onClick, padding, style, ...rest }) {
    const radii = {
        xs: 'var(--ov-radius-xs)', sm: 'var(--ov-radius-sm)', md: 'var(--ov-radius-md)',
        lg: 'var(--ov-radius-lg)', xl: 'var(--ov-radius-xl)',
    };
    let background;
    switch (variant) {
        case 'metric':
            background = 'var(--ov-surface-container-highest)';
            break;
        case 'accent':
            background = accentColor
                ? `color-mix(in srgb, ${accentColor} var(--ov-accent-tint-card), var(--ov-surface-container))`
                : 'var(--ov-surface-container)';
            break;
        case 'error':
            background = 'var(--ov-error-container)';
            break;
        default: background = 'var(--ov-surface-container)';
    }
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: {
            background,
            borderRadius: radii[radius] || radii.md,
            padding: padding != null ? padding : undefined,
            color: variant === 'error' ? 'var(--ov-on-error-container)' : 'var(--ov-on-surface)',
            cursor: interactive ? 'pointer' : 'default',
            transition: 'filter var(--ov-motion-press) ease',
            boxSizing: 'border-box',
            ...style,
        }, onMouseEnter: interactive ? (e) => { e.currentTarget.style.filter = 'brightness(0.98)'; } : undefined, onMouseLeave: interactive ? (e) => { e.currentTarget.style.filter = 'none'; } : undefined, ...rest }, children));
}
},

"components/cards/DailyGoalCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DailyGoalCard = DailyGoalCard;
const react_1 = __importDefault(require("react"));
/**
 * DailyGoalCard — a metric's daily goal, with the steppers that change it
 * (ui/components/DailyGoalComponents.kt). The accent stays on the glyph. How far
 * ahead or behind is said in words; colour only repeats it, and only when behind.
 */
function DailyGoalCard({ goal, unit, icon, accentColor = 'var(--ov-primary)', progress, balance, behind = false, onDecrease, onIncrease, style, ...rest }) {
    const step = (glyph, label, onClick) => (react_1.default.createElement("button", { type: "button", "aria-label": label, onClick: onClick, disabled: !onClick, style: { width: 'var(--ov-min-touch-target)', height: 'var(--ov-min-touch-target)', flex: '0 0 auto', border: 'none',
            borderRadius: 'var(--ov-radius-full)', background: 'transparent', color: 'var(--ov-on-surface)',
            cursor: onClick ? 'pointer' : 'not-allowed', opacity: onClick ? 1 : 0.38,
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
        react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24 }, "aria-hidden": "true" }, glyph)));
    const small = 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)';
    return (react_1.default.createElement("div", { style: { background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
            padding: 'var(--ov-card-padding)', boxSizing: 'border-box', ...style }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center' } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 22, color: accentColor, flex: '0 0 auto' }, "aria-hidden": "true" }, icon),
            react_1.default.createElement("div", { style: { flex: 1, minWidth: 0, padding: '0 12px' } },
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface)' } }, "Daily goal"),
                progress ? react_1.default.createElement("div", { style: { font: small, color: 'var(--ov-on-surface-variant)' } }, progress) : null,
                balance ? react_1.default.createElement("div", { style: { font: small, color: behind ? 'var(--ov-error)' : 'var(--ov-on-surface-variant)' } }, balance) : null),
            step('remove', 'Decrease daily goal', onDecrease),
            step('add', 'Increase daily goal', onIncrease)),
        react_1.default.createElement("div", { style: { marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 6 } },
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-bold) var(--ov-headline-md-size)/var(--ov-headline-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)', fontFeatureSettings: "'tnum'" } }, goal),
            unit ? react_1.default.createElement("span", { style: { font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, unit) : null)));
}
},

"components/cards/InsightStatCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InsightStatCard = InsightStatCard;
const react_1 = __importDefault(require("react"));
/**
 * InsightStatCard — one tile of a detail screen's Statistics grid
 * (ui/components/InsightCards.kt): an accent glyph, the figure with its unit,
 * and the label under it, all centred. Lay them two to a row, 12px apart; tiles
 * in a row share a height.
 */
function InsightStatCard({ title, value, unit, icon, accentColor = 'var(--ov-primary)', caption, style, ...rest }) {
    return (react_1.default.createElement("div", { style: {
            background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
            padding: 'var(--ov-card-padding)', boxSizing: 'border-box', textAlign: 'center', ...style,
        }, ...rest },
        react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24, color: accentColor, display: 'block', fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }, "aria-hidden": "true" }, icon),
        react_1.default.createElement("div", { style: { marginTop: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', columnGap: 4 } },
            react_1.default.createElement("span", { style: { whiteSpace: 'nowrap', font: 'var(--ov-weight-bold) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)' } }, value),
            unit ? (react_1.default.createElement("span", { style: { whiteSpace: 'nowrap', font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, unit)) : null),
        react_1.default.createElement("div", { style: { marginTop: 8, font: 'var(--ov-weight-semibold) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, title),
        caption ? (react_1.default.createElement("div", { style: { marginTop: 4, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, caption)) : null));
}
},

"components/cards/MetricCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricCard = MetricCard;
const react_1 = __importDefault(require("react"));
/**
 * MetricCard — the larger detail metric surface (icon + title header, big value
 * with unit, optional subtitle and source chip). From ui/components/MetricCard.kt.
 * Used on detail screens and as a full-width dashboard tile.
 */
function MetricCard({ title, value, unit, icon, accentColor = 'var(--ov-primary)', subtitle, source, onClick, style, ...rest }) {
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: {
            background: 'var(--ov-surface-container)',
            borderRadius: 'var(--ov-radius-md)',
            padding: 16,
            cursor: interactive ? 'pointer' : 'default',
            boxSizing: 'border-box',
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 20, color: accentColor, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 20" }, "aria-hidden": "true" }, icon),
            react_1.default.createElement("span", { style: {
                    font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)',
                } }, title)),
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'flex-end', gap: 4, marginTop: 12 } },
            react_1.default.createElement("span", { style: {
                    /* headline-MD. 28px, as the app draws it (measured on the activity detail screen);
                       headline-sm was this file's guess and the app never drew it. */
                    font: 'var(--ov-weight-bold) var(--ov-headline-md-size)/var(--ov-headline-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)', fontFeatureSettings: "'tnum'",
                } }, value),
            unit ? (react_1.default.createElement("span", { style: {
                    font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)', paddingBottom: 3,
                } }, unit)) : null),
        subtitle ? (react_1.default.createElement("div", { style: {
                font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)', marginTop: 4,
            } }, subtitle)) : null,
        source ? (react_1.default.createElement("div", { style: { display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8,
                padding: '3px 8px', borderRadius: 'var(--ov-radius-full)',
                background: 'var(--ov-surface-container-highest)' } },
            react_1.default.createElement("span", { style: { width: 12, height: 12, borderRadius: '50%', background: 'var(--ov-outline)' } }),
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, source))) : null));
}
},

"components/cards/MetricStatCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricStatCard = MetricStatCard;
const react_1 = __importDefault(require("react"));
/**
 * MetricStatCard — the small dashboard stat tile (Distance, Calories, Sleep…).
 * Layout from features/dashboard/components/MetricStatCard.kt:
 *  - 28px icon circle (16px accent glyph) on surface-container-highest; the circle
 *    takes an accent tint in the AMOLED theme only
 *  - title (labelMedium, on-surface-variant) + value (titleMedium, semibold)
 *  - optional 3px accent progress underline pinned to the bottom edge.
 */
function MetricStatCard({ title, value, unit, icon, accentColor = 'var(--ov-primary)', subtitle, message, showTitle = true, progress, onClick, style, ...rest }) {
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: {
            position: 'relative',
            overflow: 'hidden',
            background: 'var(--ov-surface-container)',
            borderRadius: 'var(--ov-radius-md)',
            padding: '10px 12px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: interactive ? 'pointer' : 'default',
            boxSizing: 'border-box',
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: {
                flex: '0 0 auto',
                width: 28,
                height: 28,
                borderRadius: 'var(--ov-radius-full)',
                background: `color-mix(in srgb, ${accentColor} var(--ov-accent-tint-chip), var(--ov-surface-container-highest))`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 16, color: accentColor, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 20" }, "aria-hidden": "true" }, icon)),
        react_1.default.createElement("div", { style: { minWidth: 0, flex: 1 } },
            showTitle ? react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                } }, title) : null,
            react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                    color: message ? 'var(--ov-on-surface-variant)' : 'var(--ov-on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                } },
                message ?? value,
                !message && unit ? react_1.default.createElement("span", { style: { fontWeight: 'var(--ov-weight-medium)' } },
                    " ",
                    unit) : null),
            subtitle && !message ? (react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                } }, subtitle)) : null),
        progress != null ? (react_1.default.createElement("div", { style: { position: 'absolute', left: 0, bottom: 0, height: 3, borderRadius: 'var(--ov-radius-xs)',
                width: `${Math.max(0, Math.min(1, progress)) * 100}%`,
                background: `color-mix(in srgb, ${accentColor} 55%, transparent)` } })) : null));
}
},

"components/cards/SummaryRingCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SummaryRingCard = SummaryRingCard;
const react_1 = __importDefault(require("react"));
/**
 * DashboardSummaryCard — the large hero stat with an open progress ring
 * (Steps, Weekly cardio). From features/dashboard/components/DashboardSummaryCard.kt:
 * a 280°-sweep arc starting at 130° (open at the bottom), round caps; the fill
 * is the accent at ~65% alpha over an outline-variant track. Title / value /
 * subtitle are stacked in the centre.
 */
function polar(cx, cy, r, deg) {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}
function arcPath(cx, cy, r, startDeg, sweepDeg) {
    const end = startDeg + sweepDeg;
    const s = polar(cx, cy, r, startDeg);
    const e = polar(cx, cy, r, end);
    const largeArc = sweepDeg > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${largeArc} 1 ${e.x} ${e.y}`;
}
function SummaryRingCard({ title, value, subtitle, progress = 0, accentColor = 'var(--ov-metric-steps)', size = 168, onClick, style, ...rest }) {
    const START = 130;
    const SWEEP = 280;
    const stroke = Math.max(5, Math.min(10, size * 0.09));
    const r = (size - stroke) / 2 - 2;
    const cx = size / 2;
    const cy = size / 2;
    const frac = Math.max(0, Math.min(1, progress));
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: {
            background: 'var(--ov-surface-container)',
            borderRadius: 'var(--ov-radius-md)',
            padding: 6,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: interactive ? 'pointer' : 'default',
            boxSizing: 'border-box',
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { position: 'relative', width: size, height: size } },
            react_1.default.createElement("svg", { width: size, height: size, style: { display: 'block' } },
                react_1.default.createElement("path", { d: arcPath(cx, cy, r, START, SWEEP), fill: "none", stroke: "var(--ov-outline-variant)", strokeWidth: stroke, strokeLinecap: "round" }),
                react_1.default.createElement("path", { d: arcPath(cx, cy, r, START, SWEEP * frac), fill: "none", stroke: accentColor, strokeWidth: stroke, strokeLinecap: "round", 
                    /* 0.65, matching the app. The arc is a metric accent on a tonal
                       surface; the alpha is what keeps it from competing with the
                       number inside it. */
                    style: { opacity: 0.65 } })),
            react_1.default.createElement("div", { style: {
                    position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                    alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: stroke + 6,
                } },
                react_1.default.createElement("div", { style: {
                        font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)',
                    } }, title),
                react_1.default.createElement("div", { style: {
                        font: 'var(--ov-weight-bold) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface)', fontFeatureSettings: "'tnum'",
                    } }, value),
                subtitle ? (react_1.default.createElement("div", { style: {
                        font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)',
                    } }, subtitle)) : null))));
}
},

"components/charts/MetricBarChart": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricBarChart = MetricBarChart;
const react_1 = __importDefault(require("react"));
/** The gap between bars, by how many are on show (PeriodChart.kt · periodBarGapDp). */
function barGap(slots) {
    if (slots <= 7)
        return 8;
    if (slots <= 12)
        return 6;
    return slots <= 31 ? 3 : 1;
}
/**
 * MetricBarChart — accent bars for period summaries (weekly steps, daily
 * calories), from ui/charts/PeriodChart.kt. Bars are the accent at full strength with a
 * corner of min(width / 2, 8px). The selected bar keeps its colour and its slot
 * gets a 16% wash; the others do not dim. Values can be written inside the bars.
 */
function MetricBarChart({ data = [], labels = [], valueLabels = [], accentColor = 'var(--ov-metric-steps)', height = 120, highlightIndex, max, label, style, ...rest }) {
    const vals = data.length ? data : [0];
    const hi = max != null ? max : Math.max(...vals, 1);
    const gap = barGap(vals.length);
    return (react_1.default.createElement("div", { role: label ? 'img' : undefined, "aria-label": label, style: { ...style }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'stretch', height } }, vals.map((v, i) => (react_1.default.createElement("div", { key: i, title: String(v), style: {
                flex: 1, minWidth: 0, display: 'flex', alignItems: 'flex-end', boxSizing: 'border-box',
                padding: `0 ${gap / 2}px`, borderRadius: 'var(--ov-chart-bar-radius-max)',
                background: i === highlightIndex
                    ? `color-mix(in srgb, ${accentColor} var(--ov-chart-band-alpha), transparent)` : 'transparent',
            } }, v > 0 ? (react_1.default.createElement("div", { style: {
                width: '100%', height: Math.max(4, (v / hi) * height),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                // Half of any width under 16px is a pill, which is what 8px draws.
                borderRadius: 'var(--ov-chart-bar-radius-max)', overflow: 'hidden',
                background: `color-mix(in srgb, ${accentColor} var(--ov-chart-bar-alpha), transparent)`,
            } }, valueLabels[i] && (v / hi) * height >= 20 ? (react_1.default.createElement("span", { style: { color: 'rgba(0, 0, 0, 0.78)', whiteSpace: 'nowrap',
                font: 'var(--ov-weight-semibold) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)' } }, valueLabels[i])) : null)) : null)))),
        labels.length ? (react_1.default.createElement("div", { style: { display: 'flex', marginTop: 8 } }, labels.map((l, i) => (react_1.default.createElement("div", { key: i, style: { flex: 1, minWidth: 0, textAlign: 'center',
                font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, l))))) : null));
}
},

"components/charts/MetricLineChart": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricLineChart = MetricLineChart;
const react_1 = __importDefault(require("react"));
/**
 * MetricLineChart — a smooth accent line over a gradient wash, the detail
 * screens' trend chart (ui/charts/MetricLineChart.kt). Every number comes from
 * tokens/charts.css: a 2px line, a wash from 26% to nothing, grid lines in the
 * SERIES colour at 12%, and the plot inset by the 56 + 8 y-axis gutter.
 */
function MetricLineChart({ data = [], accentColor = 'var(--ov-metric-workout)', height = 150, min, max, yTicks = [0, 50, 100], showArea = true, showDots = false, label, style, ...rest }) {
    // Drawn at its real width, so text and strokes keep their size at any width.
    const host = react_1.default.useRef(null);
    const [W, setW] = react_1.default.useState(320);
    react_1.default.useEffect(() => {
        const el = host.current;
        if (!el)
            return undefined;
        const measure = () => { if (el.clientWidth)
            setW(el.clientWidth); };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(el);
        return () => observer.disconnect();
    }, []);
    const H = height;
    const padL = yTicks.length ? 64 : 4, padR = 4, padT = 8, padB = 8;
    const vals = data.length ? data : [0];
    const lo = min != null ? min : Math.min(...vals, ...yTicks);
    const hi = max != null ? max : Math.max(...vals, ...yTicks);
    const span = hi - lo || 1;
    const gid = react_1.default.useMemo(() => 'ovlg' + Math.random().toString(36).slice(2, 8), []);
    const x = (i) => padL + (i / Math.max(1, vals.length - 1)) * (W - padL - padR);
    const y = (v) => padT + (1 - (v - lo) / span) * (H - padT - padB);
    const pts = vals.map((v, i) => [x(i), y(v)]);
    // smooth path (catmull-rom → bezier)
    let d = '';
    if (pts.length) {
        d = `M ${pts[0][0]} ${pts[0][1]}`;
        for (let i = 0; i < pts.length - 1; i++) {
            const p0 = pts[i - 1] || pts[i];
            const p1 = pts[i];
            const p2 = pts[i + 1];
            const p3 = pts[i + 2] || p2;
            const c1x = p1[0] + (p2[0] - p0[0]) / 6;
            const c1y = p1[1] + (p2[1] - p0[1]) / 6;
            const c2x = p2[0] - (p3[0] - p1[0]) / 6;
            const c2y = p2[1] - (p3[1] - p1[1]) / 6;
            d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
        }
    }
    const area = d ? `${d} L ${x(vals.length - 1)} ${H - padB} L ${x(0)} ${H - padB} Z` : '';
    return (react_1.default.createElement("div", { ref: host, style: { width: '100%', ...style }, ...rest },
        react_1.default.createElement("svg", { viewBox: `0 0 ${W} ${H}`, width: W, height: H, style: { display: 'block' }, role: label ? 'img' : undefined, "aria-label": label, "aria-hidden": label ? undefined : true },
            react_1.default.createElement("defs", null,
                react_1.default.createElement("linearGradient", { id: gid, x1: "0", y1: "0", x2: "0", y2: "1" },
                    react_1.default.createElement("stop", { offset: "0%", style: { stopColor: accentColor, stopOpacity: 'var(--ov-chart-area-fill-alpha)' } }),
                    react_1.default.createElement("stop", { offset: "100%", style: { stopColor: accentColor, stopOpacity: 0 } }))),
            yTicks.map((t, i) => (react_1.default.createElement("g", { key: i },
                react_1.default.createElement("line", { x1: padL, y1: y(t), x2: W - padR, y2: y(t), strokeWidth: "1", style: { stroke: accentColor, strokeOpacity: 'var(--ov-chart-grid-alpha)' } }),
                react_1.default.createElement("text", { x: padL - 8, y: y(t) + 4, textAnchor: "end", fontFamily: "var(--ov-font-sans)", fontSize: "11", fontWeight: "500", fill: "var(--ov-on-surface-variant)" }, t)))),
            showArea && area ? react_1.default.createElement("path", { d: area, fill: `url(#${gid})` }) : null,
            d ? react_1.default.createElement("path", { d: d, fill: "none", strokeLinecap: "round", strokeLinejoin: "round", style: { stroke: accentColor, strokeWidth: 'var(--ov-chart-trace-stroke)' } }) : null,
            showDots ? pts.map(([px, py], i) => (react_1.default.createElement("circle", { key: i, cx: px, cy: py, r: "3.5", fill: accentColor }))) : null)));
}
},

"components/charts/PeriodHeatmap": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PeriodHeatmap = PeriodHeatmap;
const react_1 = __importDefault(require("react"));
/**
 * PeriodHeatmap — the month calendar heatmap (ui/charts/PeriodHeatmap.kt ·
 * PeriodMonthHeatmap). A weekday header, a Mon-start grid of square cells
 * shaded by value (accent 40% → 100%), 4px apart, day numbers inside, a 2px
 * accent ring on a day that met the goal, and a Less→More legend. A day with no
 * reading, or a reading of zero, is the empty-track grey, never a faint accent.
 */
function PeriodHeatmap({ title, summary, values = [], // one per day of the month (index 0 = day 1); null = no reading
startWeekday = 0, // 0 = Monday … 6 = Sunday (leading empty cells)
goal, accentColor = 'var(--ov-metric-steps)', style, ...rest }) {
    const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const positives = values.filter((v) => v != null && v > 0);
    const minPos = positives.length ? Math.min(...positives) : 0;
    const maxVal = Math.max(1, ...positives);
    const cellColor = (v) => {
        if (v == null || v <= 0)
            return 'var(--ov-chart-empty-track)';
        const frac = maxVal <= minPos ? 1 : Math.max(0, Math.min(1, (v - minPos) / (maxVal - minPos)));
        return `color-mix(in srgb, ${accentColor} ${Math.round((0.4 + 0.6 * frac) * 100)}%, transparent)`;
    };
    const cells = [];
    for (let i = 0; i < startWeekday; i++)
        cells.push({ day: null, value: null });
    values.forEach((v, i) => cells.push({ day: i + 1, value: v }));
    while (cells.length % 7 !== 0)
        cells.push({ day: null, value: null });
    const rows = [];
    for (let i = 0; i < cells.length; i += 7)
        rows.push(cells.slice(i, i + 7));
    const legend = [0, 1, 2, 3, 4].map((i) => (maxVal <= minPos ? maxVal : minPos + (maxVal - minPos) * i / 4));
    return (react_1.default.createElement("div", { style: { background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)', padding: 16, ...style }, ...rest },
        title ? react_1.default.createElement("div", { style: { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface)' } }, title) : null,
        summary ? react_1.default.createElement("div", { style: { marginTop: 4, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' } }, summary) : null,
        react_1.default.createElement("div", { style: { display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginTop: 16 } },
            weekdays.map((w) => (react_1.default.createElement("div", { key: w, style: { textAlign: 'center', font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' } }, w))),
            rows.flat().map((c, i) => (react_1.default.createElement("div", { key: i, style: { aspectRatio: '1 / 1', borderRadius: 'var(--ov-radius-sm)',
                    background: c.day == null ? 'transparent' : cellColor(c.value), position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                goal != null && c.value != null && c.value >= goal ? (react_1.default.createElement("span", { style: { position: 'absolute', inset: 4, borderRadius: 'var(--ov-radius-xs)',
                        border: `2px solid ${accentColor}` } })) : null,
                c.day != null ? (react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/1 var(--ov-font-sans)', color: 'var(--ov-on-surface)' } }, c.day)) : null)))),
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 6, marginTop: 12 } },
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/1 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' } }, "Less"),
            react_1.default.createElement("div", { style: { flex: 1 } }),
            legend.map((v, i) => (react_1.default.createElement("span", { key: i, style: { width: 12, height: 12, borderRadius: 999, background: cellColor(Math.max(v, 0.0001)) } }))),
            react_1.default.createElement("div", { style: { flex: 1 } }),
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/1 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' } }, "More"))));
}
},

"components/charts/Sparkline": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Sparkline = Sparkline;
const react_1 = __importDefault(require("react"));
/**
 * Sparkline — a small accent trend line with no axes, for metric cards and rows
 * (ui/charts/MetricSparklineChart.kt): a 4px line with a 3px dot at each
 * reading, over a 2px baseline at 22%. Dots go once there are too many to tell
 * apart.
 */
function Sparkline({ data = [], accentColor = 'var(--ov-primary)', width = 96, height = 28, strokeWidth = 4, label, style, ...rest }) {
    const vals = data.length ? data : [0, 0];
    const lo = Math.min(...vals);
    const hi = Math.max(...vals);
    const span = hi - lo || 1;
    const pad = Math.max(strokeWidth / 2, 3);
    const x = (i) => pad + (i / Math.max(1, vals.length - 1)) * (width - pad * 2);
    const y = (v) => pad + (1 - (v - lo) / span) * (height - pad * 2 - 2);
    const d = vals.map((v, i) => `${i ? 'L' : 'M'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
    const showDots = width / vals.length >= 10;
    return (react_1.default.createElement("svg", { width: width, height: height, viewBox: `0 0 ${width} ${height}`, role: label ? 'img' : undefined, "aria-label": label, "aria-hidden": label ? undefined : true, style: { display: 'block', ...style }, ...rest },
        react_1.default.createElement("line", { x1: "0", x2: width, y1: height - 1, y2: height - 1, strokeWidth: "2", style: { stroke: accentColor, strokeOpacity: 'var(--ov-chart-baseline-alpha)' } }),
        react_1.default.createElement("path", { d: d, fill: "none", stroke: accentColor, strokeWidth: strokeWidth, strokeLinecap: "round", strokeLinejoin: "round" }),
        showDots ? vals.map((v, i) => (react_1.default.createElement("circle", { key: i, cx: x(i), cy: y(v), r: "3", fill: accentColor }))) : null));
}
},

"components/data-display/AccentIconChip": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AccentIconChip = AccentIconChip;
const react_1 = __importDefault(require("react"));
/**
 * AccentIconChip — a small round accent-tinted icon badge (AccentIconChip in
 * DetailCards.kt). Circular, accent at 14% alpha, colored glyph. Used as the
 * leading marker in insight rows, readiness banner, drink rows, etc.
 */
function AccentIconChip({ icon, color = 'var(--ov-primary)', size = 40, iconSize, style, ...rest }) {
    const glyph = iconSize || Math.round(size * 0.5);
    return (react_1.default.createElement("div", { style: {
            width: size,
            height: size,
            borderRadius: 'var(--ov-radius-full)',
            background: `color-mix(in srgb, ${color} 14%, transparent)`,
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            flex: '0 0 auto',
            ...style,
        }, ...rest },
        react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: glyph, color, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }, "aria-hidden": "true" }, icon)));
}
},

"components/data-display/DetailRow": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DetailRow = DetailRow;
const react_1 = __importDefault(require("react"));
/**
 * DetailRow — a label/value row (DetailRow in DetailCards.kt). Label on the
 * left in on-surface-variant, value right-aligned. The building block of the
 * activity-detail "Metrics" list.
 */
function DetailRow({ label, value, style, ...rest }) {
    return (react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
            gap: 16, padding: '2px 0', ...style }, ...rest },
        react_1.default.createElement("span", { style: {
                flex: '0 1 42%',
                font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)',
            } }, label),
        react_1.default.createElement("span", { style: {
                flex: '1 1 58%', textAlign: 'right',
                font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)',
            } }, value)));
}
},

"components/data-display/Dialog": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dialog = Dialog;
const react_1 = __importDefault(require("react"));
const Button_1 = require("components/buttons/Button");
/**
 * Dialog — Material 3's AlertDialog in the app's shapes and roles. The surface
 * alone: the scrim and the focus trap belong to whoever shows it.
 */
function Dialog({ title, children, confirmLabel, onConfirm, dismissLabel = 'Cancel', onDismiss, destructive = false, style, ...rest }) {
    return (react_1.default.createElement("div", { role: "alertdialog", "aria-modal": "true", "aria-label": title, style: { minWidth: 280, maxWidth: 560, boxSizing: 'border-box', padding: 24, borderRadius: 'var(--ov-radius-xl)',
            background: 'var(--ov-surface-container-high)', ...style }, ...rest },
        react_1.default.createElement("div", { style: { font: 'var(--ov-headline-sm-weight) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)' } }, title),
        children ? (react_1.default.createElement("div", { style: { marginTop: 16, font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, children)) : null,
        react_1.default.createElement("div", { style: { display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8, marginTop: 24 } },
            dismissLabel === null ? null : react_1.default.createElement(Button_1.Button, { variant: "text", onClick: onDismiss }, dismissLabel),
            react_1.default.createElement(Button_1.Button, { variant: "text", onClick: onConfirm, style: destructive ? { color: 'var(--ov-error)' } : undefined }, confirmLabel))));
}
},

"components/data-display/EmptyState": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmptyState = EmptyState;
const react_1 = __importDefault(require("react"));
/**
 * EmptyState — a screen or section with nothing to show (ui/components/
 * EmptyState.kt): a glyph and one or two short lines, centred. Say what would be
 * here and how it gets here; never apologise.
 */
function EmptyState({ message, icon, detail, style, ...rest }) {
    return (react_1.default.createElement("div", { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
            padding: '32px 24px', textAlign: 'center', boxSizing: 'border-box', ...style }, ...rest },
        icon ? (react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 48, color: 'var(--ov-on-surface-variant)' }, "aria-hidden": "true" }, icon)) : null,
        react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)' } }, message),
        detail ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, detail)) : null));
}
},

"components/data-display/Icon": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Icon = Icon;
const react_1 = __importDefault(require("react"));
/**
 * Icon — thin wrapper over Material Symbols Outlined (the app's icon set,
 * androidx.compose.material.icons). Use everywhere a glyph is needed.
 */
function Icon({ name, size = 24, color = 'currentColor', weight = 500, fill = 0, style, ...rest }) {
    return (react_1.default.createElement("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: {
            fontSize: size,
            lineHeight: 1,
            color,
            fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'opsz' ${Math.min(48, Math.max(20, size))}`,
            ...style,
        }, ...rest }, name));
}
},

"components/data-display/ReadinessBanner": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReadinessBanner = ReadinessBanner;
const react_1 = __importDefault(require("react"));
/**
 * ReadinessBanner — the daily readiness card (DailyReadinessPanel in the app,
 * on the Body energy screen): a 36px chip, title + confidence line and the score
 * in one row, then an accent headline, what to do, and why. Children render
 * below (the stress / training readiness tiles). A plain card: only the chip and
 * the headline carry the accent.
 */
function ReadinessBanner({ icon = 'self_improvement', title = 'Daily readiness', confidence, score, scoreLabel = 'Readiness', headline, body, explanation, accentColor = 'var(--ov-metric-heart)', children, style, ...rest }) {
    return (react_1.default.createElement("div", { style: {
            background: `color-mix(in srgb, ${accentColor} var(--ov-accent-tint-card), var(--ov-surface-container))`,
            borderRadius: 'var(--ov-radius-md)',
            padding: 'var(--ov-card-padding)',
            display: 'flex', flexDirection: 'column', gap: 14,
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12 } },
            react_1.default.createElement("div", { style: { width: 36, height: 36, borderRadius: 'var(--ov-radius-full)', flex: '0 0 auto',
                    background: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 21, color: accentColor }, "aria-hidden": "true" }, icon)),
            react_1.default.createElement("div", { style: { flex: 1, minWidth: 0 } },
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface)' } }, title),
                confidence ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)' } }, confidence)) : null),
            score != null ? (react_1.default.createElement("div", { style: { textAlign: 'right', flex: '0 0 auto' } },
                scoreLabel ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)' } }, scoreLabel)) : null,
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-bold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)',
                        color: accentColor, fontFeatureSettings: "'tnum'" } }, score))) : null),
        headline || body || explanation ? (react_1.default.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 6 } },
            headline ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
                    color: accentColor } }, headline)) : null,
            body ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)' } }, body)) : null,
            explanation ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, explanation)) : null)) : null,
        children));
}
},

"components/data-display/SettingsListItem": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettingsListItem = SettingsListItem;
const react_1 = __importDefault(require("react"));
/**
 * SettingsListItem — a tappable settings row on a card surface: leading glyph,
 * title + supporting text, trailing chevron. The Settings screen's rows
 * (SettingsCategoryCard): each row is its own card, 8px apart. OpenVitalsListRow,
 * the app's other list row (medical records), differs in two things only: a
 * medium-weight title and 4px under it instead of 2.
 */
function SettingsListItem({ icon, title, supportingText, onClick, trailing = 'chevron_right', style, ...rest }) {
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: {
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            background: 'var(--ov-surface-container)',
            borderRadius: 'var(--ov-radius-md)',
            padding: '16px 16px',
            cursor: onClick ? 'pointer' : 'default',
            boxSizing: 'border-box',
            transition: 'filter var(--ov-motion-press) ease',
            ...style,
        }, onMouseEnter: (e) => { if (onClick)
            e.currentTarget.style.filter = 'brightness(0.98)'; }, onMouseLeave: (e) => { e.currentTarget.style.filter = 'none'; }, ...rest },
        icon ? (react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24, color: 'var(--ov-on-surface)', flex: '0 0 auto',
                fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }, "aria-hidden": "true" }, icon)) : null,
        react_1.default.createElement("div", { style: { flex: 1, minWidth: 0 } },
            react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)',
                } }, title),
            supportingText ? (react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)', marginTop: 2,
                } }, supportingText)) : null),
        trailing ? (react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 22, color: 'var(--ov-on-surface-variant)', flex: '0 0 auto' }, "aria-hidden": "true" }, trailing)) : null));
}
},

"components/forms/Checkbox": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Checkbox = Checkbox;
const react_1 = __importDefault(require("react"));
/**
 * Checkbox — Material 3 checkbox. Unchecked: 2px outline square. Checked:
 * primary fill with an on-primary check glyph. Optional trailing label.
 */
function Checkbox({ checked = false, onChange, disabled = false, label, style, ...rest }) {
    const toggle = () => { if (!disabled && onChange)
        onChange(!checked); };
    const box = (react_1.default.createElement("span", { "aria-hidden": "true", style: {
            width: 20, height: 20, flex: '0 0 auto', borderRadius: 4, boxSizing: 'border-box',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            border: checked ? '2px solid var(--ov-primary)' : '2px solid var(--ov-outline)',
            background: checked ? 'var(--ov-primary)' : 'transparent',
            transition: 'background 120ms ease, border-color 120ms ease',
        } }, checked ? react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 16, color: 'var(--ov-on-primary)' } }, "check") : null));
    return (react_1.default.createElement("label", { role: "checkbox", "aria-checked": checked, onClick: toggle, style: { display: 'inline-flex', alignItems: 'center', gap: 12,
            cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.38 : 1, ...style }, ...rest },
        box,
        label ? react_1.default.createElement("span", { style: { font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)' } }, label) : null));
}
},

"components/forms/FilterChip": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FilterChip = FilterChip;
const react_1 = __importDefault(require("react"));
/**
 * FilterChip — Material 3 filter chip, 32px high inside a 48px target.
 * Unselected is an outline; selected fills with the secondary container. The
 * corner is the app's small shape (12px), which Material 3's chips pick up.
 */
function FilterChip({ children, selected = false, onClick, icon, disabled = false, style, ...rest }) {
    const ink = selected ? 'var(--ov-on-secondary-container)' : 'var(--ov-on-surface-variant)';
    return (react_1.default.createElement("button", { type: "button", "aria-pressed": selected, disabled: disabled, onClick: onClick, style: { display: 'inline-flex', alignItems: 'center', minHeight: 'var(--ov-min-touch-target)', padding: 0, border: 'none',
            background: 'transparent', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.38 : 1, ...style }, ...rest },
        react_1.default.createElement("span", { style: { display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 32, boxSizing: 'border-box',
                padding: icon ? '5px 16px 5px 8px' : '5px 16px', borderRadius: 'var(--ov-radius-sm)',
                border: `1px solid ${selected ? 'transparent' : 'var(--ov-outline-variant)'}`,
                background: selected ? 'var(--ov-secondary-container)' : 'transparent', color: ink,
                font: 'var(--ov-weight-medium) var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)',
                transition: 'background var(--ov-motion-press) ease' } },
            icon ? react_1.default.createElement("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18 } }, icon) : null,
            children)));
}
},

"components/forms/RadioGroup": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioGroup = RadioGroup;
const react_1 = __importDefault(require("react"));
/**
 * RadioGroup — Material 3 radio list. Each option is a circle (outline ring
 * when unselected, primary ring + filled dot when selected) with a label.
 * Controlled via value/onChange over an options array.
 */
function RadioGroup({ options = [], value, onChange, disabled = false, style, ...rest }) {
    return (react_1.default.createElement("div", { role: "radiogroup", style: { display: 'flex', flexDirection: 'column', gap: 4, ...style }, ...rest }, options.map((opt) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const label = typeof opt === 'string' ? opt : opt.label;
        const selected = val === value;
        return (react_1.default.createElement("label", { key: val, role: "radio", "aria-checked": selected, onClick: () => { if (!disabled && onChange)
                onChange(val); }, style: { display: 'flex', alignItems: 'center', gap: 12, padding: '8px 0', minHeight: 'var(--ov-min-touch-target)', boxSizing: 'border-box',
                cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.38 : 1 } },
            react_1.default.createElement("span", { "aria-hidden": "true", style: {
                    width: 20, height: 20, flex: '0 0 auto', borderRadius: 999, boxSizing: 'border-box',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    border: `2px solid ${selected ? 'var(--ov-primary)' : 'var(--ov-outline)'}`,
                    transition: 'border-color 120ms ease',
                } }, selected ? react_1.default.createElement("span", { style: { width: 10, height: 10, borderRadius: 999, background: 'var(--ov-primary)' } }) : null),
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)' } }, label)));
    })));
}
},

"components/forms/SegmentedButtons": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SegmentedButtons = SegmentedButtons;
const react_1 = __importDefault(require("react"));
/**
 * SegmentedButtons — Material 3's SingleChoiceSegmentedButtonRow, the picker
 * of every setting with two to four short answers (theme, units, sex). The
 * chosen one fills with the secondary container and carries a check, so the
 * choice does not rest on colour.
 */
function SegmentedButtons({ options = [], value, onChange, label, style, ...rest }) {
    return (react_1.default.createElement("div", { role: "radiogroup", "aria-label": label, style: { display: 'flex', width: '100%', ...style }, ...rest }, options.map((opt, i) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        const selected = val === value;
        const first = i === 0;
        const last = i === options.length - 1;
        return (react_1.default.createElement("button", { key: val, type: "button", role: "radio", "aria-checked": selected, onClick: () => onChange && onChange(val), style: { flex: 1, minWidth: 0, minHeight: 'var(--ov-min-touch-target)', padding: '4px 0', marginLeft: first ? 0 : -1,
                border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex' } },
            react_1.default.createElement("span", { style: { flex: 1, minWidth: 0, minHeight: 40, boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center',
                    justifyContent: 'center', gap: 8, padding: '0 8px', border: '1px solid var(--ov-outline)',
                    borderRadius: `${first ? 20 : 0}px ${last ? 20 : 0}px ${last ? 20 : 0}px ${first ? 20 : 0}px`,
                    background: selected ? 'var(--ov-secondary-container)' : 'transparent',
                    color: selected ? 'var(--ov-on-secondary-container)' : 'var(--ov-on-surface)',
                    font: 'var(--ov-weight-medium) var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)',
                    transition: 'background var(--ov-motion-press) ease' } },
                selected ? react_1.default.createElement("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { fontSize: 18, marginLeft: -4 } }, "check") : null,
                text)));
    })));
}
},

"components/forms/Select": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Select = Select;
const react_1 = __importDefault(require("react"));
/**
 * Select — Material 3 outlined dropdown. A styled native <select> with a
 * trailing chevron. Used for units, language, theme mode, favorite activity.
 */
function Select({ value, onChange, options = [], label, disabled = false, style, ...rest }) {
    return (react_1.default.createElement("label", { style: { display: 'block', ...style } },
        label ? (react_1.default.createElement("span", { style: { display: 'block', marginBottom: 6,
                font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, label)) : null,
        react_1.default.createElement("div", { style: { position: 'relative', opacity: disabled ? 0.5 : 1 } },
            react_1.default.createElement("select", { value: value, disabled: disabled, onChange: (e) => onChange && onChange(e.target.value), style: {
                    width: '100%', height: 52, appearance: 'none', WebkitAppearance: 'none',
                    border: '1px solid var(--ov-outline-variant)', borderRadius: 'var(--ov-radius-sm)',
                    padding: '0 44px 0 14px', background: 'transparent',
                    font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/1 var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)', cursor: disabled ? 'not-allowed' : 'pointer',
                }, ...rest }, options.map((opt) => {
                const val = typeof opt === 'string' ? opt : opt.value;
                const lbl = typeof opt === 'string' ? opt : opt.label;
                return react_1.default.createElement("option", { key: val, value: val }, lbl);
            })),
            react_1.default.createElement("span", { className: "material-symbols-outlined", "aria-hidden": "true", style: { position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)',
                    fontSize: 24, color: 'var(--ov-on-surface-variant)', pointerEvents: 'none' } }, "expand_more"))));
}
},

"components/forms/Slider": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Slider = Slider;
const react_1 = __importDefault(require("react"));
/**
 * Slider — Material 3 continuous slider (accent filled track + thumb). Used for
 * calibration/goal inputs (hydration goal, sleep range, caffeine amount).
 * Controlled via value/onChange; renders the current value if valueLabel given.
 */
function Slider({ value = 0, min = 0, max = 100, step = 1, onChange, disabled = false, accentColor = 'var(--ov-primary)', valueLabel, style, ...rest }) {
    const frac = Math.max(0, Math.min(1, (value - min) / (max - min || 1)));
    return (react_1.default.createElement("div", { style: { opacity: disabled ? 0.38 : 1, ...style }, ...rest },
        valueLabel != null ? (react_1.default.createElement("div", { style: { textAlign: 'right', marginBottom: 6,
                font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/1 var(--ov-font-sans)',
                color: 'var(--ov-on-surface)' } }, valueLabel)) : null,
        react_1.default.createElement("div", { style: { position: 'relative', height: 20, display: 'flex', alignItems: 'center' } },
            react_1.default.createElement("div", { style: { position: 'absolute', left: 0, right: 0, height: 4, borderRadius: 999,
                    background: 'var(--ov-surface-container-highest)' } }),
            react_1.default.createElement("div", { style: { position: 'absolute', left: 0, width: `${frac * 100}%`, height: 4,
                    borderRadius: 999, background: accentColor } }),
            react_1.default.createElement("div", { style: { position: 'absolute', left: `calc(${frac * 100}% - 9px)`,
                    width: 18, height: 18, borderRadius: 999, background: accentColor,
                    boxShadow: '0 1px 3px rgba(0,0,0,.25)' } }),
            react_1.default.createElement("input", { type: "range", value: value, min: min, max: max, step: step, disabled: disabled, onChange: (e) => onChange && onChange(Number(e.target.value)), style: { position: 'absolute', left: 0, right: 0, width: '100%', margin: 0, height: 20,
                    opacity: 0, cursor: disabled ? 'not-allowed' : 'pointer' } }))));
}
},

"components/forms/Switch": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Switch = Switch;
const react_1 = __importDefault(require("react"));
/**
 * Switch — Material 3 toggle. Off: outline track + outline thumb. On: primary
 * track + on-primary thumb that grows and slides right. Used for settings
 * toggles (reminders, keep-screen-on, high-contrast mode…).
 */
function Switch({ checked = false, onChange, disabled = false, label, style, ...rest }) {
    const toggle = () => { if (!disabled && onChange)
        onChange(!checked); };
    const control = (react_1.default.createElement("button", { type: "button", role: "switch", "aria-checked": checked, "aria-label": label, onClick: toggle, disabled: disabled, style: {
            width: 52, height: 32, borderRadius: 999, flex: '0 0 auto', position: 'relative',
            border: checked ? '2px solid transparent' : '2px solid var(--ov-outline)',
            background: checked ? 'var(--ov-primary)' : 'var(--ov-surface-container-highest)',
            cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.38 : 1,
            transition: 'background var(--ov-motion-press) ease', boxSizing: 'border-box', padding: 0,
        }, ...rest },
        react_1.default.createElement("span", { style: {
                position: 'absolute', top: '50%', left: checked ? 26 : 6, transform: 'translate(-0%, -50%)',
                width: checked ? 22 : 14, height: checked ? 22 : 14, borderRadius: 999,
                background: checked ? 'var(--ov-on-primary)' : 'var(--ov-outline)',
                transition: 'left var(--ov-motion-press) ease, width var(--ov-motion-press) ease, height var(--ov-motion-press) ease',
            } })));
    if (!label)
        return control;
    return (react_1.default.createElement("label", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16,
            cursor: disabled ? 'not-allowed' : 'pointer', ...style } },
        react_1.default.createElement("span", { style: { font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)' } }, label),
        control));
}
},

"components/forms/SwitchRow": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SwitchRow = SwitchRow;
const react_1 = __importDefault(require("react"));
/**
 * SwitchRow — a setting that is a switch, as ONE control (SwitchRow in
 * OpenVitals and in OpenWatch). The whole row toggles and a screen reader
 * hears the title with the state; a bare switch beside a text is announced as
 * "switch, off" with no name.
 */
function SwitchRow({ title, body, checked = false, onChange, disabled = false, style, ...rest }) {
    return (react_1.default.createElement("button", { type: "button", role: "switch", "aria-checked": checked, disabled: disabled, onClick: () => onChange && onChange(!checked), style: { display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', border: 'none',
            minHeight: 'var(--ov-min-touch-target)', padding: '8px 16px', boxSizing: 'border-box',
            background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
            cursor: disabled ? 'not-allowed' : 'pointer', ...style }, ...rest },
        react_1.default.createElement("span", { style: { flex: 1, minWidth: 0 } },
            react_1.default.createElement("span", { style: { display: 'block', font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
                    color: disabled ? 'var(--ov-on-surface-variant)' : 'var(--ov-on-surface)' } }, title),
            body ? (react_1.default.createElement("span", { style: { display: 'block', font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, body)) : null),
        react_1.default.createElement("span", { "aria-hidden": "true", style: {
                width: 52, height: 32, borderRadius: 'var(--ov-radius-full)', flex: '0 0 auto', position: 'relative', boxSizing: 'border-box',
                border: checked ? '2px solid transparent' : '2px solid var(--ov-outline)', opacity: disabled ? 0.38 : 1,
                background: checked ? 'var(--ov-primary)' : 'var(--ov-surface-container-highest)',
                transition: 'background var(--ov-motion-press) ease',
            } },
            react_1.default.createElement("span", { style: {
                    position: 'absolute', top: '50%', left: checked ? 22 : 6, transform: 'translateY(-50%)',
                    width: checked ? 24 : 16, height: checked ? 24 : 16, borderRadius: 'var(--ov-radius-full)',
                    background: checked ? 'var(--ov-on-primary)' : 'var(--ov-outline)',
                    transition: 'left var(--ov-motion-press) ease, width var(--ov-motion-press) ease, height var(--ov-motion-press) ease',
                } }))));
}
},

"components/forms/TextField": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextField = TextField;
const react_1 = __importDefault(require("react"));
/**
 * TextField — Material 3 outlined text field. Floating-ish label above a
 * rounded outlined input. Used for search ("Search drinks"), custom amounts,
 * and manual-entry values. Controlled via value/onChange.
 */
function TextField({ value = '', onChange, label, placeholder, type = 'text', disabled = false, leadingIcon, suffix, style, ...rest }) {
    return (react_1.default.createElement("label", { style: { display: 'block', ...style } },
        label ? (react_1.default.createElement("span", { style: { display: 'block', marginBottom: 6,
                font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, label)) : null,
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 10,
                border: '1px solid var(--ov-outline-variant)', borderRadius: 'var(--ov-radius-sm)',
                padding: '0 14px', height: 52, background: 'transparent',
                opacity: disabled ? 0.5 : 1 } },
            leadingIcon ? react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 20, color: 'var(--ov-on-surface-variant)' } }, leadingIcon) : null,
            react_1.default.createElement("input", { type: type, value: value, placeholder: placeholder, disabled: disabled, onChange: (e) => onChange && onChange(e.target.value), style: { flex: 1, minWidth: 0, border: 'none', outline: 'none', background: 'transparent',
                    font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/1.4 var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)' }, ...rest }),
            suffix ? react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-body-md-size)/1 var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, suffix) : null)));
}
},

"components/insights/AchievementBadge": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AchievementBadge = AchievementBadge;
const react_1 = __importDefault(require("react"));
/**
 * AchievementBadge — a Fitbit-inspired achievement card (features/achievements/
 * AchievementsContent.kt · AchievementBadgeCard). A 48px accent icon badge
 * (accent at 20% when unlocked, 10% when locked), name + lock/check glyph,
 * requirement text, an 8px progress bar, and a current/target + status row.
 * Unlocked cards tint their whole surface with the accent at 12%, in every theme:
 * the one card that does.
 */
function AchievementBadge({ icon = 'directions_walk', name, requirement, current, target, progress = 0, unlocked = false, status, // e.g. "Unlocked 8 Jun" / "Locked"
accentColor = 'var(--ov-metric-steps)', style, ...rest }) {
    const frac = Math.max(0, Math.min(1, progress));
    return (react_1.default.createElement("div", { style: {
            background: unlocked ? `color-mix(in srgb, ${accentColor} 12%, var(--ov-surface))` : 'var(--ov-surface-container)',
            borderRadius: 'var(--ov-radius-md)',
            padding: 16,
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12 } },
            react_1.default.createElement("div", { style: { width: 48, height: 48, flex: '0 0 auto', borderRadius: 'var(--ov-radius-full)',
                    background: `color-mix(in srgb, ${accentColor} ${unlocked ? 20 : 10}%, transparent)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 26, color: accentColor }, "aria-hidden": "true" }, icon)),
            react_1.default.createElement("div", { style: { flex: 1, minWidth: 0 } },
                react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
                    react_1.default.createElement("span", { style: { flex: 1, font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                            color: 'var(--ov-on-surface)' } }, name),
                    react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 20, color: unlocked ? accentColor : 'var(--ov-on-surface-variant)' }, "aria-hidden": "true" }, unlocked ? 'check_circle' : 'lock')),
                requirement ? (react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)' } }, requirement)) : null)),
        react_1.default.createElement("div", { style: { marginTop: 12, height: 8, borderRadius: 999, background: 'var(--ov-surface-container-highest)', overflow: 'hidden' } },
            react_1.default.createElement("div", { style: { height: '100%', width: `${frac * 100}%`, background: accentColor } })),
        react_1.default.createElement("div", { style: { marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 } },
            current != null && target != null ? (react_1.default.createElement("span", { style: { font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } },
                current,
                " of ",
                target)) : react_1.default.createElement("span", null),
            status ? (react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                    color: unlocked ? 'var(--ov-on-surface)' : 'var(--ov-on-surface-variant)' } }, status)) : null)));
}
},

"components/insights/CrossMetricInsightCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrossMetricInsightCard = CrossMetricInsightCard;
const react_1 = __importDefault(require("react"));
/**
 * CrossMetricInsightCard — the correlation insight card (ui/components/
 * CrossMetricInsightCard.kt). A 1px outline-variant bordered card: a trend
 * glyph (up / down / flat) in the accent, a title + relationship line, a bold
 * signed correlation % on the right, then a message and paired-days note.
 */
function CrossMetricInsightCard({ title, direction = 'flat', // 'positive' | 'negative' | 'flat'
correlation = 0, // percent, e.g. 62 or -41
relationship, // e.g. "Positive link"
message, pairedDays, accentColor = 'var(--ov-primary)', style, ...rest }) {
    const icon = direction === 'positive' ? 'trending_up' : direction === 'negative' ? 'trending_down' : 'trending_flat';
    const rel = relationship || (direction === 'positive' ? 'Positive link' : direction === 'negative' ? 'Negative link' : 'Weak link');
    const pct = Math.round(correlation);
    const signed = pct > 0 ? `+${pct}%` : pct < 0 ? `${pct}%` : '0%';
    return (react_1.default.createElement("div", { style: {
            background: 'var(--ov-surface-container)',
            border: '1px solid color-mix(in srgb, var(--ov-outline-variant) 70%, transparent)',
            borderRadius: 'var(--ov-radius-md)',
            padding: 16,
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 } },
            react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 } },
                react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24, color: accentColor, flex: '0 0 auto' }, "aria-hidden": "true" }, icon),
                react_1.default.createElement("div", { style: { minWidth: 0 } },
                    react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
                            color: 'var(--ov-on-surface)' } }, title),
                    react_1.default.createElement("div", { style: { font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                            color: 'var(--ov-on-surface-variant)' } }, rel))),
            react_1.default.createElement("div", { style: { font: 'var(--ov-weight-bold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)', fontFeatureSettings: "'tnum'", flex: '0 0 auto' } }, signed)),
        message ? (react_1.default.createElement("div", { style: { marginTop: 12, font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } }, message)) : null,
        pairedDays != null ? (react_1.default.createElement("div", { style: { marginTop: 8, font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' } },
            "Based on ",
            pairedDays,
            " paired days")) : null));
}
},

"components/insights/DataConfidenceCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DataConfidenceCard = DataConfidenceCard;
const react_1 = __importDefault(require("react"));
/**
 * DataConfidenceCard — the bordered "Data confidence" card (ui/components/
 * DataConfidenceCard.kt). A 1px border tinted by confidence level (high =
 * accent, medium = tertiary/green, low = error), a Verified icon + title +
 * bold level word, then coverage / samples / source / value-kind lines and
 * up to three "- warning" notes.
 */
function DataConfidenceCard({ level = 'high', // 'high' | 'medium' | 'low'
coverage, // e.g. "7 of 7 days tracked (100%)"
samples, // e.g. "14 records"
source, // e.g. "Source: Fitbit"
valueKind, // e.g. "Measured Health Connect records"
warnings = [], accentColor = 'var(--ov-primary)', style, ...rest }) {
    const levelColor = level === 'high' ? accentColor
        : level === 'medium' ? 'var(--ov-tertiary)' : 'var(--ov-error)';
    const levelText = level.charAt(0).toUpperCase() + level.slice(1) + ' confidence';
    const lines = [coverage, samples, source, valueKind].filter(Boolean);
    return (react_1.default.createElement("div", { style: {
            background: 'var(--ov-surface-container)',
            border: `1px solid color-mix(in srgb, ${levelColor} 25%, transparent)`,
            borderRadius: 'var(--ov-radius-md)',
            padding: 16,
            ...style,
        }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12 } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 22, color: levelColor }, "aria-hidden": "true" }, "verified"),
            react_1.default.createElement("div", null,
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface)' } }, "Data confidence"),
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-bold) var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)',
                        letterSpacing: 'var(--ov-label-lg-tracking)', color: levelColor } }, levelText))),
        react_1.default.createElement("div", { style: { marginTop: 12, display: 'flex', flexDirection: 'column', gap: 0 } },
            lines.map((l, i) => (react_1.default.createElement("div", { key: i, style: { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } }, l))),
            warnings.slice(0, 3).map((w, i) => (react_1.default.createElement("div", { key: i, style: { marginTop: 6, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)' } },
                "- ",
                w))))));
}
},

"components/insights/PermissionCallout": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PermissionCallout = PermissionCallout;
const react_1 = __importDefault(require("react"));
const Button_1 = require("components/buttons/Button");
/**
 * PermissionCallout — asks for a Health Connect permission where it is needed
 * (ui/components/PermissionCallout.kt): never on the home screen, never at
 * launch. The error container at 30%, a lock, what is missing, what it is for,
 * and the way to grant it.
 */
function PermissionCallout({ title, body, actionLabel = 'Grant permission', onGrant, onDismiss, style, ...rest }) {
    return (react_1.default.createElement("div", { style: { background: 'color-mix(in srgb, var(--ov-error-container) 30%, var(--ov-surface))',
            borderRadius: 'var(--ov-radius-md)', padding: 'var(--ov-card-padding)', boxSizing: 'border-box',
            color: 'var(--ov-on-error-container)', ...style }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 18, color: 'var(--ov-error)' }, "aria-hidden": "true" }, "lock"),
            react_1.default.createElement("span", { style: { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)' } }, title)),
        react_1.default.createElement("div", { style: { margin: '4px 0 12px', opacity: 0.8, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)' } }, body),
        react_1.default.createElement("div", { style: { display: 'flex', gap: 8 } },
            react_1.default.createElement(Button_1.Button, { variant: "tonal", onClick: onGrant }, actionLabel),
            onDismiss ? react_1.default.createElement(Button_1.Button, { variant: "text", onClick: onDismiss }, "Not now") : null)));
}
},

"components/insights/SensorStatusCard": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SensorStatusCard = SensorStatusCard;
const react_1 = __importDefault(require("react"));
/**
 * @deprecated The app's dashboard has no sensor card any more: sensors moved to
 * OpenWatch, and only the recording screen still shows theirs. Kept for mocks that
 * already use it; do not add it to a new one.
 *
 * SensorStatusCard — the dashboard sensor/battery status row. A tappable card with a 40px
 * battery-tinted icon circle, a "Sensors" label + lowest-battery headline, and
 * an "active · connected" supporting line. Accent follows battery: >40 primary,
 * <=40 tertiary, <=20 error, unknown primary.
 */
function SensorStatusCard({ batteryPercent, // number | null
activeCount = 0, connectedCount = 0, onClick, style, ...rest }) {
    const accent = batteryPercent == null ? 'var(--ov-primary)'
        : batteryPercent <= 20 ? 'var(--ov-error)'
            : batteryPercent <= 40 ? 'var(--ov-tertiary)' : 'var(--ov-primary)';
    const headline = batteryPercent == null ? 'Battery level unavailable' : `Lowest battery ${batteryPercent}%`;
    const supporting = activeCount === 0 ? 'All sensors disabled' : `${activeCount} active · ${connectedCount} connected`;
    const interactive = typeof onClick === 'function';
    return (react_1.default.createElement("div", { role: interactive ? 'button' : undefined, tabIndex: interactive ? 0 : undefined, onClick: onClick, onKeyDown: interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            e.currentTarget.click();
        } } : undefined, style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8,
            background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
            padding: '12px 14px', cursor: interactive ? 'pointer' : 'default', boxSizing: 'border-box', ...style }, ...rest },
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: 1 } },
            react_1.default.createElement("div", { style: { width: 40, height: 40, flex: '0 0 auto', borderRadius: 'var(--ov-radius-full)',
                    background: `color-mix(in srgb, ${accent} 14%, transparent)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center' } },
                react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 21, color: accent }, "aria-hidden": "true" }, "battery_charging_full")),
            react_1.default.createElement("div", { style: { minWidth: 0 } },
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface-variant)' } }, "Sensors"),
                react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
                        color: 'var(--ov-on-surface)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' } }, headline))),
        react_1.default.createElement("div", { style: { font: 'var(--ov-weight-semibold) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)', flex: '0 0 auto', paddingLeft: 8 } }, supporting)));
}
},

"components/navigation/BottomNavBar": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BottomNavBar = BottomNavBar;
const react_1 = __importDefault(require("react"));
/**
 * BottomNavBar — Material 3 navigation bar (OpenVitalsAdaptiveScaffold). Each
 * item is an icon over a label; the selected item gets a secondary-container
 * pill behind its icon and on-secondary-container tint. Controlled via
 * value/onChange over an items array.
 *
 * No app shows one today: OpenVitals has a single top-level destination, so its
 * scaffold leaves the bar out. Do not draw it in a mock of the current product.
 */
function BottomNavBar({ items = [], value, onChange, style, ...rest }) {
    return (react_1.default.createElement("div", { style: {
            display: 'flex', alignItems: 'stretch',
            height: 'var(--ov-nav-bar-height)',
            background: 'var(--ov-surface-container)',
            ...style,
        }, ...rest }, items.map((it) => {
        const selected = it.value === value;
        return (react_1.default.createElement("button", { key: it.value, type: "button", onClick: () => onChange && onChange(it.value), "aria-label": it.label, "aria-current": selected ? 'page' : undefined, style: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 4, border: 'none', background: 'transparent',
                cursor: 'pointer', paddingTop: 12 } },
            react_1.default.createElement("span", { style: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    width: 64, height: 32, borderRadius: 999,
                    background: selected ? 'var(--ov-secondary-container)' : 'transparent',
                    transition: 'background var(--ov-motion-press) ease' } },
                react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24, color: selected ? 'var(--ov-on-secondary-container)' : 'var(--ov-on-surface-variant)',
                        fontVariationSettings: `'FILL' ${selected ? 1 : 0}, 'wght' 500, 'opsz' 24` }, "aria-hidden": "true" }, it.icon)),
            react_1.default.createElement("span", { style: { font: `${selected ? 'var(--ov-weight-semibold)' : 'var(--ov-weight-medium)'} var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)`,
                    color: selected ? 'var(--ov-on-surface)' : 'var(--ov-on-surface-variant)' } }, it.label)));
    })));
}
},

"components/navigation/DateNavigator": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DateNavigator = DateNavigator;
const react_1 = __importDefault(require("react"));
/**
 * DateNavigator — the detail-screen date header (DayNavigator in source):
 * a big day title + subtitle on the left, three circular surface buttons on
 * the right (previous / next / calendar). Next is disabled when canGoForward
 * is false. Matches the header on Dashboard / Daily Readiness / Body Energy.
 */
function DateNavigator({ title = 'Today', subtitle, canGoForward = false, onPrevious, onNext, onOpenCalendar, style, ...rest }) {
    const CircleBtn = ({ icon, label, onClick, disabled }) => (react_1.default.createElement("button", { type: "button", "aria-label": label, onClick: disabled ? undefined : onClick, disabled: disabled, style: { width: 52, height: 52, borderRadius: 'var(--ov-radius-full)', border: 'none',
            background: 'var(--ov-surface-container)',
            color: disabled ? 'color-mix(in srgb, var(--ov-on-surface) 38%, transparent)' : 'var(--ov-on-surface)',
            opacity: disabled ? 0.55 : 1, cursor: disabled ? 'not-allowed' : 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
        react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24 }, "aria-hidden": "true" }, icon)));
    return (react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12, ...style }, ...rest },
        react_1.default.createElement("div", { style: { flex: 1, minWidth: 0, cursor: onOpenCalendar ? 'pointer' : 'default' }, onClick: onOpenCalendar },
            react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-semibold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface)',
                } }, title),
            subtitle ? (react_1.default.createElement("div", { style: {
                    font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
                    color: 'var(--ov-on-surface-variant)',
                } }, subtitle)) : null),
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 8 } },
            react_1.default.createElement(CircleBtn, { icon: "chevron_left", label: "Previous", onClick: onPrevious }),
            react_1.default.createElement(CircleBtn, { icon: "chevron_right", label: "Next", onClick: onNext, disabled: !canGoForward }),
            react_1.default.createElement(CircleBtn, { icon: "calendar_month", label: "Open calendar", onClick: onOpenCalendar }))));
}
},

"components/navigation/SectionHeader": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SectionHeader = SectionHeader;
const react_1 = __importDefault(require("react"));
/**
 * SectionHeader — a lightweight list/section label (titleSmall,
 * on-surface-variant) as in ui/components/SectionHeader.kt, and a heading for
 * screen readers. It starts where the cards below it start: the app's adds the
 * 16px gutter itself, this one takes the gutter of its container. Optional
 * trailing affordance (e.g. a chevron "see all" link).
 */
function SectionHeader({ text, trailing, onTrailingClick, style, ...rest }) {
    return (react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '8px 0', ...style }, ...rest },
        react_1.default.createElement("span", { role: "heading", "aria-level": 2, style: {
                font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)',
            } }, text),
        trailing ? (react_1.default.createElement("button", { type: "button", onClick: onTrailingClick, "aria-label": typeof trailing === 'string' ? trailing : 'More', style: { border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--ov-on-surface-variant)',
                minWidth: 'var(--ov-min-touch-target)', minHeight: 'var(--ov-min-touch-target)', margin: '-10px 0',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end' } }, typeof trailing === 'string'
            ? react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 22 }, "aria-hidden": "true" }, trailing)
            : trailing)) : null));
}
},

"components/navigation/StepBar": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StepBar = StepBar;
const react_1 = __importDefault(require("react"));
const Button_1 = require("components/buttons/Button");
/**
 * StepBar — the bottom bar of a step-by-step flow (ui/components/StepBar.kt):
 * an outlined Back, gone on the first step, and a filled Next, disabled until
 * the step is done. Onboarding, CSV import and device sync use it.
 */
function StepBar({ nextLabel = 'Next', onNext, backLabel = 'Back', onBack, style, ...rest }) {
    return (react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12, padding: '12px var(--ov-screen-gutter)', ...style }, ...rest },
        onBack ? react_1.default.createElement(Button_1.Button, { variant: "outlined", onClick: onBack }, backLabel) : null,
        react_1.default.createElement("div", { style: { flex: 1 } }),
        react_1.default.createElement(Button_1.Button, { variant: "filled", disabled: !onNext, onClick: onNext }, nextLabel)));
}
},

"components/navigation/TimeRangeSelector": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimeRangeSelector = TimeRangeSelector;
const react_1 = __importDefault(require("react"));
/**
 * TimeRangeSelector — the Day / Week / Month / Year segmented control from
 * ui/components/TimeRangeSelector.kt. Each segment is a large-radius (24px)
 * pill; the selected one uses primaryContainer, the rest surfaceContainer.
 */
function TimeRangeSelector({ options = ['Day', 'Week', 'Month', 'Year'], value, onChange, style, ...rest }) {
    const selected = value ?? options[0];
    return (react_1.default.createElement("div", { role: "tablist", style: { display: 'flex', gap: 4, ...style }, ...rest }, options.map((opt) => {
        const isSel = opt === selected;
        return (react_1.default.createElement("button", { key: opt, type: "button", role: "tab", "aria-selected": isSel, onClick: () => onChange && onChange(opt), style: {
                flex: 1,
                padding: '12px 8px',
                minHeight: 'var(--ov-min-touch-target)',
                borderRadius: 'var(--ov-radius-lg)',
                border: 'none',
                cursor: 'pointer',
                background: isSel ? 'var(--ov-primary-container)' : 'var(--ov-surface-container)',
                color: isSel ? 'var(--ov-on-primary-container)' : 'var(--ov-on-surface-variant)',
                font: `${isSel ? 'var(--ov-weight-semibold)' : 'var(--ov-weight-medium)'} var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)`,
                letterSpacing: 'var(--ov-label-lg-tracking)',
                transition: 'background var(--ov-motion-press) ease',
            } }, opt));
    })));
}
},

"components/navigation/TopBar": function (exports, require) {
"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TopBar = TopBar;
const react_1 = __importDefault(require("react"));
/**
 * TopBar — the app's Material 3 top app bar, 56px tall on every screen: an
 * optional back arrow, the title in title-lg semibold, trailing action icons.
 * The home screen's is the same bar without the arrow. Transparent over the app
 * background; no divider.
 */
function TopBar({ title, onBack, actions = [], style, ...rest }) {
    return (react_1.default.createElement("div", { style: {
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            boxSizing: 'border-box',
            minHeight: 'var(--ov-top-bar-height)',
            padding: onBack ? '4px 4px 4px 4px' : '4px 4px 4px 16px',
            background: 'transparent',
            ...style,
        }, ...rest },
        onBack ? (react_1.default.createElement("button", { type: "button", "aria-label": "Back", onClick: onBack, style: { width: 48, height: 48, borderRadius: 'var(--ov-radius-full)', border: 'none',
                background: 'transparent', color: 'var(--ov-on-surface)', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24 }, "aria-hidden": "true" }, "arrow_back"))) : null,
        react_1.default.createElement("div", { style: {
                flex: 1, minWidth: 0,
                font: 'var(--ov-weight-semibold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface)',
                whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            } }, title),
        react_1.default.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 0 } }, actions.map((a, i) => (react_1.default.createElement("button", { key: i, type: "button", "aria-label": a.label, title: a.label, onClick: a.onClick, style: { width: 48, height: 48, borderRadius: 'var(--ov-radius-full)', border: 'none',
                background: 'transparent', color: 'var(--ov-on-surface)', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center' } },
            react_1.default.createElement("span", { className: "material-symbols-outlined", style: { fontSize: 24, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }, "aria-hidden": "true" }, a.icon)))))));
}
},
};

const loaded = { react: window.React };
const require = (id) => {
  if (!loaded[id]) modules[id]((loaded[id] = {}), require);
  return loaded[id];
};

const ns = (window.OpenVitalsDesignSystem_626946 = window.OpenVitalsDesignSystem_626946 || {});
for (const id of Object.keys(modules)) Object.assign(ns, require(id));
})();
