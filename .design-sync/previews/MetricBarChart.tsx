import React from 'react';
import { MetricBarChart, Card } from '@hale/design-system';

export const Week = () => (
  <Card padding={16} style={{ maxWidth: 400 }}>
    <MetricBarChart data={[6200, 8100, 7400, 9000, 12300, 5100, 10097]}
      labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} highlightIndex={6}
      valueLabels={['6,200', '8,100', '7,400', '9,000', '12,300', '5,100', '10,097']}
      accentColor="var(--ov-metric-steps)" label="Steps, this week, 58,197" />
  </Card>
);

export const Year = () => (
  <Card padding={16} style={{ maxWidth: 400 }}>
    <MetricBarChart data={[182, 171, 205, 214, 236, 278, 190, 201, 222, 208, 176, 164]}
      labels={['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D']}
      accentColor="var(--ov-metric-distance)" label="Distance by month, this year, in kilometres" />
  </Card>
);
