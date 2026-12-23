import React from 'react';
import { PermissionCallout } from '@hale/design-system';

export const Dismissible = () => (
  <PermissionCallout title="Heart rate access needed"
    body="OpenVitals reads it to estimate body energy."
    onGrant={() => {}} onDismiss={() => {}} style={{ maxWidth: 380 }} />
);

export const Required = () => (
  <PermissionCallout title="Heart rate access needed"
    body="OpenVitals reads heart rate from Health Connect to draw this chart."
    onGrant={() => {}} style={{ maxWidth: 380 }} />
);
