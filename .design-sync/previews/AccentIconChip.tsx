import React from 'react';
import { AccentIconChip } from '@hale/design-system';

const row = { display: 'flex', alignItems: 'center', gap: 12 } as const;

export const ByMetric = () => (
  <div style={row}>
    <AccentIconChip icon="directions_walk" color="var(--ov-metric-steps)" />
    <AccentIconChip icon="favorite" color="var(--ov-metric-heart)" />
    <AccentIconChip icon="local_drink" color="var(--ov-metric-hydration)" />
    <AccentIconChip icon="bed" color="var(--ov-metric-sleep)" />
    <AccentIconChip icon="restaurant" color="var(--ov-metric-nutrition)" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <AccentIconChip icon="directions_run" color="var(--ov-metric-workout)" size={28} iconSize={16} />
    <AccentIconChip icon="directions_run" color="var(--ov-metric-workout)" size={40} />
    <AccentIconChip icon="directions_run" color="var(--ov-metric-workout)" size={56} iconSize={28} />
  </div>
);
