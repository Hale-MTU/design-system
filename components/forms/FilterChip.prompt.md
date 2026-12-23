**FilterChip** — one choice among several, wrapped over as many lines as they need. Use it when the labels are long or there are more than four; `SegmentedButtons` when they fit one line. Lay chips out in a wrapping row with an 8px gap.

```jsx
<div role="group" aria-label="Aggregate charts" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
  {['Off (raw data)', '5 minutes', '10 minutes', '30 minutes'].map((m) => (
    <FilterChip key={m} selected={m === mode} onClick={() => setMode(m)}>{m}</FilterChip>
  ))}
</div>
```
