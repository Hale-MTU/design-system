import React from 'react';
import type { SettingsListItemProps } from './SettingsListItem.d';

/**
 * SettingsListItem — a tappable settings row on a card surface: leading glyph,
 * title + supporting text, trailing chevron. The Settings screen's rows
 * (SettingsCategoryCard): each row is its own card, 8px apart. OpenVitalsListRow,
 * the app's other list row (medical records), differs in two things only: a
 * medium-weight title and 4px under it instead of 2.
 */
export function SettingsListItem({ icon, title, supportingText, onClick, trailing = 'chevron_right', style, ...rest }: SettingsListItemProps) {
  const interactive = typeof onClick === 'function';
  return (
    <div
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onClick={onClick}
      onKeyDown={interactive ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.currentTarget.click(); } } : undefined}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        background: 'var(--ov-surface-container)',
        borderRadius: 'var(--ov-radius-md)',
        padding: '16px 16px',
        cursor: onClick ? 'pointer' : 'default',
        boxSizing: 'border-box',
        transition: 'filter var(--ov-motion-press) ease',
        ...style,
      }}
      onMouseEnter={(e) => { if (onClick) e.currentTarget.style.filter = 'brightness(0.98)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.filter = 'none'; }}
      {...rest}
    >
      {icon ? (
        <span className="material-symbols-outlined"
          style={{ fontSize: 24, color: 'var(--ov-on-surface)', flex: '0 0 auto',
            fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }}
          aria-hidden="true">{icon}</span>
      ) : null}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{
          font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface)',
        }}>{title}</div>
        {supportingText ? (
          <div style={{
            font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface-variant)', marginTop: 2,
          }}>{supportingText}</div>
        ) : null}
      </div>
      {trailing ? (
        <span className="material-symbols-outlined"
          style={{ fontSize: 22, color: 'var(--ov-on-surface-variant)', flex: '0 0 auto' }}
          aria-hidden="true">{trailing}</span>
      ) : null}
    </div>
  );
}
