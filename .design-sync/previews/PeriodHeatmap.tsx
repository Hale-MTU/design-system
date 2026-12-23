import React from 'react';
import { PeriodHeatmap } from '@hale/design-system';

export const StepsWithGoal = () => (
  <PeriodHeatmap title="Steps" summary="June · 278,097 total" startWeekday={6} goal={8000}
    style={{ maxWidth: 380 }} accentColor="var(--ov-metric-steps)"
    values={[6200, 8100, null, 9000, 12300, 5100, 10097, 9800, 7200, 6400, 11200, 13400, 8800, 7600, 9100, 10200, 6900, 8300, 12800, 15600, 7100, 6200, 9400, 11800, 13200, 8100, 7700, 9900, 10400, 16200]} />
);

export const SleepWithGaps = () => (
  <PeriodHeatmap title="Sleep" summary="September · 7h 02m average" startWeekday={1}
    style={{ maxWidth: 380 }} accentColor="var(--ov-metric-sleep)"
    values={[6.9, 7.2, 6.4, 7.8, 8.1, 7.0, null, null, 6.6, 7.1, 7.4, 8.3, 7.9, 6.2, 6.8, 7.0, 7.3, null, 7.7, 8.0, 6.5, 6.9, 7.2, 7.1, 6.0, 7.6, 8.2, 7.4, 6.7, 7.0]} />
);
