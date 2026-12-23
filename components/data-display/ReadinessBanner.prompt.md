**ReadinessBanner** — the daily readiness card on the Body energy screen: a leading chip, title + confidence line, the score, an accent headline, what to do (`body`) and why (`explanation`). The card itself is plain. Pass sub-tiles as children.

```jsx
<ReadinessBanner score="65/100" confidence="Medium confidence · sleep data missing"
  headline="Train, but keep it controlled"
  body="Do moderate training today, but avoid maximal effort.">
  {/* stress / training readiness tiles */}
</ReadinessBanner>
```
