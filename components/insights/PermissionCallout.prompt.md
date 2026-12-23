**PermissionCallout** — asks for a Health Connect permission on the screen that needs it. Never on the dashboard and never at launch.

```jsx
<PermissionCallout title="Heart rate access needed"
  body="OpenVitals reads heart rate from Health Connect to draw this chart."
  onGrant={() => {}} onDismiss={() => {}} />
```
