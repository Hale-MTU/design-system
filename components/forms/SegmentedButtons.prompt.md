**SegmentedButtons** — one choice among two to four short labels that fit one line. Longer or more: `FilterChip`. For the period of a metric screen use `TimeRangeSelector`, not this.

```jsx
<SegmentedButtons label="Theme" value={theme} onChange={setTheme}
  options={['System', 'Light', 'Dark', 'AMOLED']} />
```

When a label no longer fits its segment (large type, a long translation), switch to a column of radio rows. Never break a word or shorten a label to keep the row.
