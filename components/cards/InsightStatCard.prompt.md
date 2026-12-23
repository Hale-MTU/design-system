**InsightStatCard** — one tile of the Statistics grid on every metric's detail screen. Two to a row, 12px apart; one to a row from 150% type. The unit drops under the value when the two do not fit side by side, and neither is ever cut.

```jsx
<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
  <InsightStatCard title="Daily average" value="8,314" unit="steps" icon="show_chart" accentColor="var(--ov-metric-steps)" />
  <InsightStatCard title="Longest streak" value="5" unit="days" icon="calendar_month" accentColor="var(--ov-metric-steps)" />
</div>
```
