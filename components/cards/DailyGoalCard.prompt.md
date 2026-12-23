**DailyGoalCard** — the goal card between the chart and the Statistics grid on a metric's detail screen. Say the balance in words; `behind` colours it.

```jsx
<DailyGoalCard goal="8,000" unit="steps" icon="directions_walk" accentColor="var(--ov-metric-steps)"
  progress="4 of 7 tracked days met" balance="1,200 steps behind" behind
  onDecrease={() => {}} onIncrease={() => {}} />
```
