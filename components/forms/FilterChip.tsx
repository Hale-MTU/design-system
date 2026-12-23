import React from 'react';
import type { FilterChipProps } from './FilterChip.d';

/**
 * FilterChip — Material 3 filter chip, 32px high inside a 48px target.
 * Unselected is an outline; selected fills with the secondary container. The
 * corner is the app's small shape (12px), which Material 3's chips pick up.
 */
export function FilterChip({ children, selected = false, onClick, icon, disabled = false, style, ...rest }: FilterChipProps) {
  const ink = selected ? 'var(--ov-on-secondary-container)' : 'var(--ov-on-surface-variant)';
  return (
    <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick}
      style={{ display: 'inline-flex', alignItems: 'center', minHeight: 'var(--ov-min-touch-target)', padding: 0, border: 'none',
        background: 'transparent', cursor: disabled ? 'not-allowed' : 'pointer', opacity: disabled ? 0.38 : 1, ...style }} {...rest}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, minHeight: 32, boxSizing: 'border-box',
        padding: icon ? '5px 16px 5px 8px' : '5px 16px', borderRadius: 'var(--ov-radius-sm)',
        border: `1px solid ${selected ? 'transparent' : 'var(--ov-outline-variant)'}`,
        background: selected ? 'var(--ov-secondary-container)' : 'transparent', color: ink,
        font: 'var(--ov-weight-medium) var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)',
        transition: 'background var(--ov-motion-press) ease' }}>
        {icon ? <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 18 }}>{icon}</span> : null}
        {children}
      </span>
    </button>
  );
}
