import React from 'react';
import { Dialog } from '@hale/design-system';

export const Destructive = () => (
  <Dialog title="Delete this entry?" confirmLabel="Delete" destructive style={{ maxWidth: 320 }}>
    It is removed from Health Connect too.
  </Dialog>
);

export const UnsavedChanges = () => (
  <Dialog title="Leave without saving?" confirmLabel="Leave" dismissLabel="Keep editing" style={{ maxWidth: 320 }}>
    The changes to this entry are lost.
  </Dialog>
);

export const OneWayOut = () => (
  <Dialog title="Recording paused" confirmLabel="Resume" dismissLabel={null} style={{ maxWidth: 320 }}>
    Location was switched off. Turn it on to go on recording the route.
  </Dialog>
);
