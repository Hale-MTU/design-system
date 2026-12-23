import React from 'react';
import { SectionHeader } from '@hale/design-system';

export const Plain = () => <SectionHeader text="Support" style={{ maxWidth: 380 }} />;

export const WithSeeAll = () => (
  <SectionHeader text="Activities" trailing="chevron_right" onTrailingClick={() => {}} style={{ maxWidth: 380 }} />
);
