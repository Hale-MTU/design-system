import React from 'react';
import type { TopBarProps } from './TopBar.d';

/**
 * TopBar — the app's Material 3 top app bar, 56px tall on every screen: an
 * optional back arrow, the title in title-lg semibold, trailing action icons.
 * The home screen's is the same bar without the arrow. Transparent over the app
 * background; no divider.
 */
export function TopBar({
  title,
  onBack,
  actions = [],
  style,
  ...rest
}: TopBarProps) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 4,
        boxSizing: 'border-box',
        minHeight: 'var(--ov-top-bar-height)',
        padding: onBack ? '4px 4px 4px 4px' : '4px 4px 4px 16px',
        background: 'transparent',
        ...style,
      }}
      {...rest}
    >
      {onBack ? (
        <button type="button" aria-label="Back" onClick={onBack}
          style={{ width: 48, height: 48, borderRadius: 'var(--ov-radius-full)', border: 'none',
            background: 'transparent', color: 'var(--ov-on-surface)', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 24 }} aria-hidden="true">arrow_back</span>
        </button>
      ) : null}
      <div style={{
        flex: 1, minWidth: 0,
        font: 'var(--ov-weight-semibold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface)',
        whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
      }}>{title}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {actions.map((a, i) => (
          <button key={i} type="button" aria-label={a.label} title={a.label} onClick={a.onClick}
            style={{ width: 48, height: 48, borderRadius: 'var(--ov-radius-full)', border: 'none',
              background: 'transparent', color: 'var(--ov-on-surface)', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
            <span className="material-symbols-outlined"
              style={{ fontSize: 24, fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }}
              aria-hidden="true">{a.icon}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
