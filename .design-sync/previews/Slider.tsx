import React from 'react';
import { Slider } from '@hale/design-system';

export const HydrationGoal = () => {
  const [goal, setGoal] = React.useState(2);
  return (
    <Slider value={goal} min={0.5} max={4} step={0.25} onChange={setGoal}
      valueLabel={`${goal.toFixed(2)} L`} accentColor="var(--ov-metric-hydration)" style={{ maxWidth: 340 }} />
  );
};

export const WithoutReadout = () => {
  const [volume, setVolume] = React.useState(60);
  return <Slider value={volume} min={0} max={100} onChange={setVolume} style={{ maxWidth: 340 }} />;
};

export const Disabled = () => (
  <Slider value={2} min={0.5} max={4} step={0.25} disabled valueLabel="2.00 L"
    accentColor="var(--ov-metric-hydration)" style={{ maxWidth: 340 }} />
);
