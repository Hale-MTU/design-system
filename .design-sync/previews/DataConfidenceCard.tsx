import React from 'react';
import { DataConfidenceCard } from '@hale/design-system';

export const High = () => (
  <DataConfidenceCard level="high" coverage="7 of 7 days tracked (100%)" samples="14 records" source="Source: Fitbit"
    valueKind="Measured Health Connect records" accentColor="var(--ov-metric-heart)" style={{ maxWidth: 380 }} />
);

export const Medium = () => (
  <DataConfidenceCard level="medium" coverage="5 of 7 days tracked (71%)" samples="9 records" source="Source: Fitbit"
    valueKind="Estimated values" warnings={['Some buckets have sparse Health Connect data']}
    accentColor="var(--ov-metric-workout)" style={{ maxWidth: 380 }} />
);

export const Low = () => (
  <DataConfidenceCard level="low" coverage="2 of 7 days tracked (29%)" samples="3 records" source="Source: manual entries"
    valueKind="Estimated values" warnings={['Fewer than three days have data', 'Sleep data is missing']}
    accentColor="var(--ov-metric-sleep)" style={{ maxWidth: 380 }} />
);
