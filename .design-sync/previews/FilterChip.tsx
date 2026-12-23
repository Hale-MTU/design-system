import React from 'react';
import { FilterChip } from '@hale/design-system';

const wrap = { display: 'flex', flexWrap: 'wrap', gap: 8, maxWidth: 380 } as const;

export const OneOfSeveral = () => {
  const [bucket, setBucket] = React.useState('10 minutes');
  return (
    <div role="group" aria-label="Aggregate charts" style={wrap}>
      {['Off (raw data)', '5 minutes', '10 minutes', '30 minutes'].map((m) => (
        <FilterChip key={m} selected={m === bucket} onClick={() => setBucket(m)}>{m}</FilterChip>
      ))}
    </div>
  );
};

export const WithIcons = () => {
  const [sport, setSport] = React.useState('Run');
  return (
    <div role="group" aria-label="Activity" style={wrap}>
      {[['Walk', 'directions_walk'], ['Run', 'directions_run'], ['Ride', 'directions_bike'], ['Hike', 'hiking']].map(([name, icon]) => (
        <FilterChip key={name} icon={icon} selected={name === sport} onClick={() => setSport(name)}>{name}</FilterChip>
      ))}
    </div>
  );
};

export const Disabled = () => (
  <div style={wrap}>
    <FilterChip disabled>5 minutes</FilterChip>
    <FilterChip disabled selected>10 minutes</FilterChip>
  </div>
);
