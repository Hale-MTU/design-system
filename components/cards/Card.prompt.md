**Card** — the flat tonal surface behind every OpenVitals card. Depth comes from surface-container tone, not shadow. 12px radius by default.

```jsx
<Card padding={16}>…</Card>
<Card variant="accent" accentColor="var(--ov-metric-heart)" padding={16}>…</Card>
```

Variants: `neutral` (surfaceContainer), `metric` (surfaceContainerHighest), `accent` (tinted ~9% in the AMOLED theme only; the plain surface everywhere else), `error`. Set `onClick` to make it tappable.
