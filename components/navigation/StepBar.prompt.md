**StepBar** — Back and Next at the bottom of a step-by-step flow (onboarding, imports, device sync). Leave `onBack` out on the first step and `onNext` out until the step is done.

```jsx
<StepBar nextLabel="Import" onNext={() => {}} onBack={() => {}} />
```
