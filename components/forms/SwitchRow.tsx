import React from 'react';
import type { SwitchRowProps } from './SwitchRow.d';

/**
 * SwitchRow — a setting that is a switch, as ONE control (OpenWatch's
 * SwitchRow, core/ui SettingRows.kt). The whole row toggles and a screen reader
 * hears the title with the state; a bare switch beside a text is announced as
 * "switch, off" with no name.
 */
export function SwitchRow({ title, body, checked = false, onChange, disabled = false, style, ...rest }: SwitchRowProps) {
  return (
    <button type="button" role="switch" aria-checked={checked} disabled={disabled}
      onClick={() => onChange && onChange(!checked)}
      style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', border: 'none',
        minHeight: 'var(--ov-min-touch-target)', padding: '8px 16px', boxSizing: 'border-box',
        background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
        cursor: disabled ? 'not-allowed' : 'pointer', ...style }} {...rest}>
      <span style={{ flex: 1, minWidth: 0 }}>
        <span style={{ display: 'block', font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
          color: disabled ? 'var(--ov-on-surface-variant)' : 'var(--ov-on-surface)' }}>{title}</span>
        {body ? (
          <span style={{ display: 'block', font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface-variant)' }}>{body}</span>
        ) : null}
      </span>
      {/* The row toggles; this only shows the state. */}
      <span aria-hidden="true" style={{
        width: 52, height: 32, borderRadius: 'var(--ov-radius-full)', flex: '0 0 auto', position: 'relative', boxSizing: 'border-box',
        border: checked ? '2px solid transparent' : '2px solid var(--ov-outline)', opacity: disabled ? 0.38 : 1,
        background: checked ? 'var(--ov-primary)' : 'var(--ov-surface-container-highest)',
        transition: 'background var(--ov-motion-press) ease',
      }}>
        <span style={{
          position: 'absolute', top: '50%', left: checked ? 22 : 6, transform: 'translateY(-50%)',
          width: checked ? 24 : 16, height: checked ? 24 : 16, borderRadius: 'var(--ov-radius-full)',
          background: checked ? 'var(--ov-on-primary)' : 'var(--ov-outline)',
          transition: 'left var(--ov-motion-press) ease, width var(--ov-motion-press) ease, height var(--ov-motion-press) ease',
        }} />
      </span>
    </button>
  );
}
