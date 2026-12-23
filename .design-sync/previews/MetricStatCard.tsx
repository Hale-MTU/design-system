import React from 'react';
import { MetricStatCard } from '@hale/design-system';

const pair = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: 360, maxWidth: '100%' } as const;

export const DashboardGrid = () => (
  <div style={pair}>
    <MetricStatCard title="Distance" value="8.2" unit="km" icon="straighten"
      accentColor="var(--ov-metric-distance)" progress={0.9} />
    <MetricStatCard title="Total calories" value="2,140" unit="kcal" icon="local_fire_department"
      accentColor="var(--ov-metric-calories)" progress={0.8} />
    <MetricStatCard title="Active calories" value="352" unit="kcal" icon="local_fire_department"
      accentColor="var(--ov-metric-active-calories)" progress={0.7} />
    <MetricStatCard title="Body energy" value="88" icon="battery_charging_full"
      accentColor="var(--ov-metric-vitals)" />
  </div>
);

export const WithoutTitle = () => (
  <div style={pair}>
    <MetricStatCard title="Sleep" showTitle={false} value="6h 56m" subtitle="84 • Good" icon="bed"
      accentColor="var(--ov-metric-sleep)" progress={0.5} />
  </div>
);

export const NoData = () => (
  <div style={pair}>
    <MetricStatCard title="Weight" message="No data" icon="monitor_weight"
      accentColor="var(--ov-metric-weight)" />
    <MetricStatCard title="Body energy" message="Not set up" icon="battery_charging_full"
      accentColor="var(--ov-metric-vitals)" />
  </div>
);
