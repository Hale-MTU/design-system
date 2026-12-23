import React from 'react';
import { IconButton } from '@hale/design-system';

const row = { display: 'flex', alignItems: 'center', gap: 8 } as const;

export const Plain = () => (
  <div style={row}>
    <IconButton icon="workspace_premium" variant="plain" label="Achievements" />
    <IconButton icon="settings" variant="plain" label="Settings" />
  </div>
);

export const Surface = () => (
  <div style={row}>
    <IconButton icon="chevron_left" variant="surface" label="Previous day" />
    <IconButton icon="chevron_right" variant="surface" label="Next day" />
    <IconButton icon="calendar_month" variant="surface" label="Open calendar" />
  </div>
);

export const Disabled = () => (
  <div style={row}>
    <IconButton icon="settings" variant="plain" label="Settings" disabled />
    <IconButton icon="chevron_right" variant="surface" label="Next day" disabled />
  </div>
);
