import React from 'react';
import { SegmentedButtons } from '@hale/design-system';

export const Theme = () => {
  const [theme, setTheme] = React.useState('Dark');
  return (
    <SegmentedButtons label="Theme" value={theme} onChange={setTheme}
      options={['System', 'Light', 'Dark', 'AMOLED']} style={{ maxWidth: 400 }} />
  );
};

export const TwoOptions = () => {
  const [units, setUnits] = React.useState('metric');
  return (
    <SegmentedButtons label="Units" value={units} onChange={setUnits} style={{ maxWidth: 280 }}
      options={[{ value: 'metric', label: 'Metric' }, { value: 'imperial', label: 'Imperial' }]} />
  );
};
