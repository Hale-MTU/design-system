import React from 'react';
import { CrossMetricInsightCard } from '@hale/design-system';

export const Positive = () => (
  <CrossMetricInsightCard title="Sleep and readiness" direction="positive" correlation={62}
    message="On nights you sleep longer, next-day readiness tends to be higher."
    pairedDays={21} accentColor="var(--ov-metric-sleep)" style={{ maxWidth: 400 }} />
);

export const Negative = () => (
  <CrossMetricInsightCard title="Late workouts and sleep" direction="negative" correlation={-41}
    message="On days you train after 20:00, you tend to sleep less."
    pairedDays={18} accentColor="var(--ov-metric-workout)" style={{ maxWidth: 400 }} />
);

export const NoClearLink = () => (
  <CrossMetricInsightCard title="Hydration and resting heart rate" direction="flat" correlation={4}
    message="These two do not move together in your data so far."
    pairedDays={14} accentColor="var(--ov-metric-hydration)" style={{ maxWidth: 400 }} />
);
