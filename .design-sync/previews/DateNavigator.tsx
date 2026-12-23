import React from 'react';
import { DateNavigator } from '@hale/design-system';

export const Today = () => (
  <DateNavigator title="Today" subtitle="4 Jul 2026" canGoForward={false}
    onPrevious={() => {}} onOpenCalendar={() => {}} style={{ maxWidth: 400 }} />
);

export const PastDay = () => (
  <DateNavigator title="Thursday" subtitle="2 Jul 2026" canGoForward
    onPrevious={() => {}} onNext={() => {}} onOpenCalendar={() => {}} style={{ maxWidth: 400 }} />
);
