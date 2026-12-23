import React from 'react';
import { MetricCard } from '@hale/design-system';

export const BodyEnergy = () => (
  <MetricCard title="Body energy" value="88" icon="battery_charging_full"
    accentColor="var(--ov-metric-vitals)" subtitle="Estimated by OpenVitals" style={{ maxWidth: 380 }} />
);

export const WithSource = () => (
  <MetricCard title="Resting heart rate" value="59" unit="bpm" icon="favorite"
    accentColor="var(--ov-metric-heart)" subtitle="3 below your usual baseline" source="Fitbit" style={{ maxWidth: 380 }} />
);
