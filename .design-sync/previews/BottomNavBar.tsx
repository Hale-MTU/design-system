import React from 'react';
import { BottomNavBar } from '@hale/design-system';

export const FourItems = () => {
  const [tab, setTab] = React.useState('summary');
  return (
    <BottomNavBar value={tab} onChange={setTab} style={{ maxWidth: 412 }} items={[
      { value: 'summary', label: 'Summary', icon: 'dashboard' },
      { value: 'activity', label: 'Activity', icon: 'directions_run' },
      { value: 'sleep', label: 'Sleep', icon: 'bedtime' },
      { value: 'body', label: 'Body', icon: 'monitor_weight' },
    ]} />
  );
};
