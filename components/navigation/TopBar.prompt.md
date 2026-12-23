**TopBar** — the Material 3 top app bar. 56px tall with the same title style on every screen. Leave `onBack` out on the home screen ("OpenVitals" + trailing action icons); pass it on every other.

```jsx
<TopBar title="OpenVitals" actions={[
  { icon: 'workspace_premium', label: 'Achievements' },
  { icon: 'settings', label: 'Settings' },
]} />
<TopBar title="Body energy" onBack={() => {}} />
```
