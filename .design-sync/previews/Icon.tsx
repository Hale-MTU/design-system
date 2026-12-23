import React from 'react';
import { Icon } from '@hale/design-system';

const row = { display: 'flex', alignItems: 'center', gap: 16 } as const;

export const MetricGlyphs = () => (
  <div style={row}>
    <Icon name="directions_walk" color="var(--ov-metric-steps)" />
    <Icon name="straighten" color="var(--ov-metric-distance)" />
    <Icon name="favorite" color="var(--ov-metric-heart)" />
    <Icon name="bed" color="var(--ov-metric-sleep)" />
    <Icon name="local_drink" color="var(--ov-metric-hydration)" />
    <Icon name="local_fire_department" color="var(--ov-metric-calories)" />
  </div>
);

export const Sizes = () => (
  <div style={row}>
    <Icon name="settings" size={16} />
    <Icon name="settings" size={20} />
    <Icon name="settings" size={24} />
    <Icon name="settings" size={40} />
  </div>
);

export const FilledMeansSelected = () => (
  <div style={row}>
    <Icon name="bookmark" size={28} color="var(--ov-on-surface-variant)" />
    <Icon name="bookmark" size={28} color="var(--ov-primary)" fill={1} />
  </div>
);
