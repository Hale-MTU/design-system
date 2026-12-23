**MetricLineChart** — the detail-screen trend chart (Body Energy timeline, heart-rate over time). Smooth 2px accent line over a wash that fades to nothing, with accent-tinted gridlines. Always pass `label`, the one line a screen reader says for it.

```jsx
<MetricLineChart data={[64,77,90,95,88]} yTicks={[0,50,100]}
  accentColor="var(--ov-metric-workout)" label="Body energy today, 64 to 88" />
```
