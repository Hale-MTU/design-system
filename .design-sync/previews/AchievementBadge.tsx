import React from 'react';
import { AchievementBadge } from '@hale/design-system';

export const Locked = () => (
  <AchievementBadge icon="directions_walk" name="High Tops" requirement="Walk 20,000 steps in a day"
    current="18,400" target="20,000" progress={0.92} status="Locked"
    accentColor="var(--ov-metric-steps)" style={{ maxWidth: 380 }} />
);

export const Unlocked = () => (
  <AchievementBadge icon="straighten" name="Marathon" unlocked requirement="Walk 42 km in total"
    current="55.5 km" target="42 km" progress={1} status="Unlocked 8 Jun"
    accentColor="var(--ov-metric-distance)" style={{ maxWidth: 380 }} />
);

export const JustStarted = () => (
  <AchievementBadge icon="stairs" name="Skyscraper" requirement="Climb 100 floors in a day"
    current="8" target="100" progress={0.08} status="Locked"
    accentColor="var(--ov-metric-floors)" style={{ maxWidth: 380 }} />
);
