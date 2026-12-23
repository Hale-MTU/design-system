import React from 'react';
import { EmptyState } from '@hale/design-system';

export const WithDetail = () => (
  <EmptyState icon="monitor_weight" message="No weight yet"
    detail="Weigh-ins from your scale, or typed by hand, appear here." style={{ maxWidth: 360 }} />
);

export const Medications = () => (
  <EmptyState icon="medication" message="No medications yet"
    detail="Add one to get reminders and keep a record of each dose." style={{ maxWidth: 360 }} />
);

export const MessageOnly = () => (
  <EmptyState icon="directions_run" message="No activities this week" style={{ maxWidth: 360 }} />
);
