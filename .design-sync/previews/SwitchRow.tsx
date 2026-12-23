import React from 'react';
import { SwitchRow } from '@hale/design-system';

export const Rows = () => {
  const [screen, setScreen] = React.useState(true);
  const [watch, setWatch] = React.useState(false);
  return (
    <div style={{ display: 'grid', gap: 8, maxWidth: 380 }}>
      <SwitchRow title="Keep screen on" body="Only while recording" checked={screen} onChange={setScreen} />
      <SwitchRow title="Show on watch" body="Needs notification access" checked={watch} onChange={setWatch} />
    </div>
  );
};

export const TitleOnly = () => {
  const [on, setOn] = React.useState(true);
  return <SwitchRow title="Hydration reminders" checked={on} onChange={setOn} style={{ maxWidth: 380 }} />;
};

export const Disabled = () => (
  <SwitchRow title="Show on watch" body="No watch connected" disabled style={{ maxWidth: 380 }} />
);
