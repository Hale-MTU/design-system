import React from 'react';
import { Sparkline, Card } from '@hale/design-system';

const line = { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 } as const;
const label = { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)' } as const;

export const InACard = () => (
  <Card padding={16} style={{ maxWidth: 340 }}>
    <div style={line}>
      <span style={label}>Resting heart rate</span>
      <Sparkline data={[58, 60, 59, 57, 61, 58, 56, 59]} accentColor="var(--ov-metric-heart)" width={96} height={48}
        label="Resting heart rate, last eight days, 56 to 61 bpm" />
    </div>
  </Card>
);

export const ByMetric = () => (
  <Card padding={16} style={{ maxWidth: 340 }}>
    <div style={line}>
      <span style={label}>Steps</span>
      <Sparkline data={[6200, 8100, 7400, 9000, 12300, 5100, 10097]} accentColor="var(--ov-metric-steps)" width={120} height={32}
        label="Steps, last seven days" />
    </div>
    <div style={{ ...line, marginTop: 16 }}>
      <span style={label}>Sleep</span>
      <Sparkline data={[6.9, 7.2, 6.4, 7.8, 8.1, 7.0, 6.9]} accentColor="var(--ov-metric-sleep)" width={120} height={32} strokeWidth={2}
        label="Sleep, last seven nights" />
    </div>
  </Card>
);
