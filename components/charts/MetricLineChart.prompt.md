**MetricLineChart** — the detail-screen trend chart (Body Energy timeline, heart-rate over time). Smooth 2px accent line over a wash that fades to nothing, with accent-tinted gridlines. Always pass `label`, the one line a screen reader says for it.

```jsx
<MetricLineChart data={[81,82,83,83,84]} yTicks={[0,50,100]}
  accentColor="var(--ov-metric-workout)" label="Body energy today, 81 to 84" />
```
