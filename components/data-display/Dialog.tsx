import React from 'react';
import type { DialogProps } from './Dialog.d';
import { Button } from '../buttons/Button';

/**
 * Dialog — Material 3's AlertDialog in the app's shapes and roles. The surface
 * alone: the scrim and the focus trap belong to whoever shows it.
 */
export function Dialog({
  title, children, confirmLabel, onConfirm, dismissLabel = 'Cancel', onDismiss, destructive = false, style, ...rest
}: DialogProps) {
  return (
    <div role="alertdialog" aria-modal="true" aria-label={title}
      style={{ minWidth: 280, maxWidth: 560, boxSizing: 'border-box', padding: 24, borderRadius: 'var(--ov-radius-xl)',
        background: 'var(--ov-surface-container-high)', ...style }} {...rest}>
      <div style={{ font: 'var(--ov-headline-sm-weight) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface)' }}>{title}</div>
      {children ? (
        <div style={{ marginTop: 16, font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface-variant)' }}>{children}</div>
      ) : null}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'flex-end', gap: 8, marginTop: 24 }}>
        {dismissLabel === null ? null : <Button variant="text" onClick={onDismiss}>{dismissLabel}</Button>}
        <Button variant="text" onClick={onConfirm} style={destructive ? { color: 'var(--ov-error)' } : undefined}>{confirmLabel}</Button>
      </div>
    </div>
  );
}
