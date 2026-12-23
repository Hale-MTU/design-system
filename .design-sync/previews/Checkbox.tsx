import React from 'react';
import { Checkbox } from '@hale/design-system';

export const States = () => {
  const [vigorous, setVigorous] = React.useState(true);
  const [manual, setManual] = React.useState(false);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <Checkbox label="Count vigorous minutes double" checked={vigorous} onChange={setVigorous} />
      <Checkbox label="Include manual entries" checked={manual} onChange={setManual} />
    </div>
  );
};

export const Disabled = () => (
  <div style={{ display: 'grid', gap: 8 }}>
    <Checkbox label="Count vigorous minutes double" checked disabled />
    <Checkbox label="Include manual entries" disabled />
  </div>
);
