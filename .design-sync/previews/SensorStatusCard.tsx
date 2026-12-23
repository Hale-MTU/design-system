import React from 'react';
import { SensorStatusCard } from '@hale/design-system';

export const Charged = () => (
  <SensorStatusCard batteryPercent={64} activeCount={2} connectedCount={1} onClick={() => {}} style={{ maxWidth: 380 }} />
);

export const LowBattery = () => (
  <SensorStatusCard batteryPercent={14} activeCount={2} connectedCount={2} onClick={() => {}} style={{ maxWidth: 380 }} />
);
