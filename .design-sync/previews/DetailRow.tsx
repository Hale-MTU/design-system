import React from 'react';
import { DetailRow, Card } from '@hale/design-system';

export const ActivityDetails = () => (
  <Card padding={16} style={{ maxWidth: 360 }}>
    <DetailRow label="Duration" value="1h 05m" />
    <DetailRow label="Steps" value="7,350" />
    <DetailRow label="Average heart rate" value="98 bpm" />
    <DetailRow label="Elevation gained" value="36 m" />
  </Card>
);
