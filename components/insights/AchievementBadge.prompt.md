**AchievementBadge** — a Fitbit-inspired achievement card. Unlocked badges tint their surface with the accent; locked ones stay neutral with a lock glyph. Category accents: steps green, distance blue, floors amber, elevation.

```jsx
<AchievementBadge icon="directions_walk" name="High Tops"
  requirement="Walk 20,000 steps in a day" current="18,400" target="20,000"
  progress={0.92} status="Locked" accentColor="var(--ov-metric-steps)" />
```
