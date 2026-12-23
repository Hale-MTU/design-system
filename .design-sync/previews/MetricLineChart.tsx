import React from 'react';
import { MetricLineChart, Card } from '@hale/design-system';

export const HeartRate = () => (
  <Card padding={16} style={{ maxWidth: 400 }}>
    <MetricLineChart data={[58, 56, 61, 84, 72, 69, 96, 74, 66]} yTicks={[40, 80, 120]}
      accentColor="var(--ov-metric-heart)" label="Heart rate today, 56 to 96 bpm" />
  </Card>
);

export const BodyEnergyWithDots = () => (
  <Card padding={16} style={{ maxWidth: 400 }}>
    <MetricLineChart data={[64, 77, 90, 95, 88]} yTicks={[0, 50, 100]} showDots
      accentColor="var(--ov-metric-workout)" label="Body energy today, 64 to 88" />
  </Card>
);

export const LineOnly = () => (
  <Card padding={16} style={{ maxWidth: 400 }}>
    <MetricLineChart data={[72.4, 72.1, 72.3, 71.8, 71.6, 71.7, 71.2]} min={70} max={74} yTicks={[70, 72, 74]} showArea={false}
      accentColor="var(--ov-metric-weight)" label="Weight, last seven weeks, 72.4 to 71.2 kg" />
  </Card>
);
