import React from 'react';
import { InsightStatCard } from '@hale/design-system';

export const StatisticsGrid = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 380 }}>
    <InsightStatCard title="Daily average" value="8,314" unit="steps" icon="show_chart" accentColor="var(--ov-metric-steps)" />
    <InsightStatCard title="Goals met" value="4" unit="days" icon="check_circle" accentColor="var(--ov-metric-steps)" />
    <InsightStatCard title="Best day" value="12,300" unit="steps" icon="trophy" accentColor="var(--ov-metric-steps)" />
    <InsightStatCard title="Longest streak" value="5" unit="days" icon="calendar_month" accentColor="var(--ov-metric-steps)" />
  </div>
);

export const WithCaption = () => (
  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, maxWidth: 380 }}>
    <InsightStatCard title="Lowest" value="56" unit="bpm" caption="4 Jul, 05:40" icon="favorite" accentColor="var(--ov-metric-heart)" />
    <InsightStatCard title="Highest" value="96" unit="bpm" caption="4 Jul, 18:10" icon="favorite" accentColor="var(--ov-metric-heart)" />
  </div>
);
