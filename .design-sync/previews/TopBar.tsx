import React from 'react';
import { TopBar } from '@hale/design-system';

export const Home = () => (
  <TopBar title="OpenVitals" style={{ maxWidth: 412 }} actions={[
    { icon: 'workspace_premium', label: 'Achievements' },
    { icon: 'settings', label: 'Settings' },
  ]} />
);

export const Detail = () => <TopBar title="Body energy" onBack={() => {}} style={{ maxWidth: 412 }} />;

export const DetailWithAction = () => (
  <TopBar title="Morning walk" onBack={() => {}} style={{ maxWidth: 412 }} actions={[{ icon: 'edit', label: 'Edit activity' }]} />
);
