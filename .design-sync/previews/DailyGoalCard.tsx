import React from 'react';
import { DailyGoalCard } from '@hale/design-system';

export const Ahead = () => (
  <DailyGoalCard goal="8,000" unit="steps" icon="directions_walk" accentColor="var(--ov-metric-steps)"
    progress="4 of 7 tracked days met" balance="2,197 steps ahead"
    onDecrease={() => {}} onIncrease={() => {}} style={{ maxWidth: 380 }} />
);

export const Behind = () => (
  <DailyGoalCard goal="8.0" unit="km" icon="straighten" accentColor="var(--ov-metric-distance)"
    progress="2 of 7 tracked days met" balance="2.4 km behind" behind
    onDecrease={() => {}} onIncrease={() => {}} style={{ maxWidth: 380 }} />
);

export const SmallestGoal = () => (
  <DailyGoalCard goal="500" unit="steps" icon="directions_walk" accentColor="var(--ov-metric-steps)"
    progress="7 of 7 tracked days met" balance="On track"
    onIncrease={() => {}} style={{ maxWidth: 380 }} />
);
