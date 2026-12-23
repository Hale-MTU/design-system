import React from 'react';
import { Button } from '@hale/design-system';

const row = { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 } as const;

export const Variants = () => (
  <div style={row}>
    <Button variant="filled" icon="directions_run">Start</Button>
    <Button variant="tonal" icon="add">Log</Button>
    <Button variant="outlined">Choose another method</Button>
    <Button variant="text" icon="info">Manage data sources</Button>
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Button size="small">Small</Button>
    <Button size="medium">Medium</Button>
    <Button size="large">Large</Button>
  </div>
);

export const Disabled = () => (
  <div style={row}>
    <Button variant="filled" disabled>Start</Button>
    <Button variant="tonal" disabled>Log</Button>
    <Button variant="outlined" disabled>Manage sources</Button>
    <Button variant="text" disabled>Cancel</Button>
  </div>
);

export const FullWidth = () => (
  <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
    <Button size="large" icon="directions_run" fullWidth>Start workout</Button>
    <Button size="large" variant="tonal" icon="arrow_forward" iconPosition="trailing" fullWidth>Add an entry</Button>
  </div>
);
