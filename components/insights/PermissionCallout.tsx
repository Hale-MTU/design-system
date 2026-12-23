import React from 'react';
import type { PermissionCalloutProps } from './PermissionCallout.d';
import { Button } from '../buttons/Button';

/**
 * PermissionCallout — asks for a Health Connect permission where it is needed
 * (ui/components/PermissionCallout.kt): never on the home screen, never at
 * launch. The error container at 30%, a lock, what is missing, what it is for,
 * and the way to grant it.
 */
export function PermissionCallout({
  title,
  body,
  actionLabel = 'Grant permission',
  onGrant,
  onDismiss,
  style,
  ...rest
}: PermissionCalloutProps) {
  return (
    <div style={{ background: 'color-mix(in srgb, var(--ov-error-container) 30%, var(--ov-surface))',
      borderRadius: 'var(--ov-radius-md)', padding: 'var(--ov-card-padding)', boxSizing: 'border-box',
      color: 'var(--ov-on-error-container)', ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--ov-error)' }} aria-hidden="true">lock</span>
        <span style={{ font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)' }}>{title}</span>
      </div>
      <div style={{ margin: '4px 0 12px', opacity: 0.8, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)' }}>{body}</div>
      <div style={{ display: 'flex', gap: 8 }}>
        <Button variant="tonal" onClick={onGrant}>{actionLabel}</Button>
        {onDismiss ? <Button variant="text" onClick={onDismiss}>Not now</Button> : null}
      </div>
    </div>
  );
}
