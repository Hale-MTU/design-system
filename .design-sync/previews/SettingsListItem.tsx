import React from 'react';
import { SettingsListItem } from '@hale/design-system';

export const SettingsScreen = () => (
  <div style={{ display: 'grid', gap: 8, maxWidth: 380 }}>
    <SettingsListItem icon="settings" title="Display" supportingText="Language, units, theme, and charts" onClick={() => {}} />
    <SettingsListItem icon="directions_run" title="Activities" supportingText="Favorite activity, recording, and offline maps" onClick={() => {}} />
    <SettingsListItem icon="bluetooth" title="Sensors & devices" supportingText="Heart rate straps, scales, and watches" onClick={() => {}} />
  </div>
);

export const OpensOutside = () => (
  <SettingsListItem icon="code" title="Source code" supportingText="Opens GitHub" trailing="open_in_new" onClick={() => {}} style={{ maxWidth: 380 }} />
);
