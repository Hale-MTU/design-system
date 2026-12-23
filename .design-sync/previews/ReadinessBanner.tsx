import React from 'react';
import { ReadinessBanner, MetricStatCard } from '@hale/design-system';

export const Moderate = () => (
  <ReadinessBanner score="72/100" confidence="Medium confidence · sleep data missing"
    headline="Train, but keep it controlled"
    body="Do moderate training today, but avoid maximal effort."
    explanation="Your signals suggest this mainly because resting heart rate is 3 bpm below your usual baseline."
    style={{ maxWidth: 400 }} />
);

export const WithTiles = () => (
  <ReadinessBanner score="72/100" confidence="Medium confidence · sleep data missing"
    headline="Train, but keep it controlled"
    body="Do moderate training today, but avoid maximal effort." style={{ maxWidth: 400 }}>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
      <MetricStatCard title="Stress" value="Low" icon="self_improvement" accentColor="var(--ov-metric-vitals)"
        style={{ background: 'var(--ov-surface-container-high)' }} />
      <MetricStatCard title="Training" value="Moderate" icon="directions_run" accentColor="var(--ov-metric-workout)"
        style={{ background: 'var(--ov-surface-container-high)' }} />
    </div>
  </ReadinessBanner>
);
