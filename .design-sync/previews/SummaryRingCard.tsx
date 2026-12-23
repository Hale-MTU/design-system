import React from 'react';
import { SummaryRingCard } from '@hale/design-system';

export const DashboardPair = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: 400, maxWidth: '100%' }}>
    <SummaryRingCard title="Steps" value="10,097" subtitle="steps of 8,000" progress={1}
      accentColor="var(--ov-metric-steps)" size={140} />
    <SummaryRingCard title="Weekly cardio" value="62%" subtitle="93 of 150" progress={0.62}
      accentColor="var(--ov-metric-workout)" size={140} />
  </div>
);

export const FullSize = () => (
  <SummaryRingCard title="Hydration" value="1.25 L" subtitle="of 2.00 L" progress={0.625}
    accentColor="var(--ov-metric-hydration)" style={{ maxWidth: 220 }} />
);

export const NothingYet = () => (
  <SummaryRingCard title="Steps" value="0" subtitle="steps of 8,000" progress={0}
    accentColor="var(--ov-metric-steps)" style={{ maxWidth: 220 }} />
);
