import React from 'react';
import { TimeRangeSelector } from '@hale/design-system';

export const DayWeekMonthYear = () => {
  const [range, setRange] = React.useState('Week');
  return <TimeRangeSelector value={range} onChange={setRange} style={{ maxWidth: 400 }} />;
};

export const TwoPeriods = () => {
  const [range, setRange] = React.useState('Night');
  return <TimeRangeSelector options={['Night', 'Week']} value={range} onChange={setRange} style={{ maxWidth: 400 }} />;
};
