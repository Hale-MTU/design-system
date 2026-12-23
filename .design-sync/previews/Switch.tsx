import React from 'react';
import { Switch } from '@hale/design-system';

export const WithLabel = () => {
  const [reminders, setReminders] = React.useState(true);
  const [screen, setScreen] = React.useState(false);
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 340 }}>
      <Switch label="Hydration reminders" checked={reminders} onChange={setReminders} />
      <Switch label="Keep screen on" checked={screen} onChange={setScreen} />
    </div>
  );
};

export const Bare = () => {
  const [on, setOn] = React.useState(true);
  return <Switch checked={on} onChange={setOn} />;
};

export const Disabled = () => (
  <div style={{ display: 'grid', gap: 12, maxWidth: 340 }}>
    <Switch label="Hydration reminders" checked disabled />
    <Switch label="Keep screen on" disabled />
  </div>
);
