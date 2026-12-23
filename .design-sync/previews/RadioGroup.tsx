import React from 'react';
import { RadioGroup } from '@hale/design-system';

export const Period = () => {
  const [period, setPeriod] = React.useState('Last 90 days');
  return <RadioGroup value={period} onChange={setPeriod} options={['Last 30 days', 'Last 90 days', 'Everything']} />;
};

export const ValuesAndLabels = () => {
  const [start, setStart] = React.useState('mon');
  return (
    <RadioGroup value={start} onChange={setStart}
      options={[{ value: 'mon', label: 'Week starts on Monday' }, { value: 'sun', label: 'Week starts on Sunday' }]} />
  );
};

export const Disabled = () => (
  <RadioGroup value="Last 30 days" disabled options={['Last 30 days', 'Last 90 days']} />
);
