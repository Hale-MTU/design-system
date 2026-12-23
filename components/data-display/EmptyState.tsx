import React from 'react';
import type { EmptyStateProps } from './EmptyState.d';

/**
 * EmptyState — a screen or section with nothing to show (ui/components/
 * EmptyState.kt): a glyph and one or two short lines, centred. Say what would be
 * here and how it gets here; never apologise.
 */
export function EmptyState({ message, icon, detail, style, ...rest }: EmptyStateProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
      padding: '32px 24px', textAlign: 'center', boxSizing: 'border-box', ...style }} {...rest}>
      {icon ? (
        <span className="material-symbols-outlined" style={{ fontSize: 48, color: 'var(--ov-on-surface-variant)' }} aria-hidden="true">{icon}</span>
      ) : null}
      <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface)' }}>{message}</div>
      {detail ? (
        <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface-variant)' }}>{detail}</div>
      ) : null}
    </div>
  );
}
