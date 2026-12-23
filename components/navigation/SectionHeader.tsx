import React from 'react';
import type { SectionHeaderProps } from './SectionHeader.d';

/**
 * SectionHeader — a lightweight list/section label (titleSmall,
 * on-surface-variant) as in ui/components/SectionHeader.kt, and a heading for
 * screen readers. It starts where the cards below it start: the app's adds the
 * 16px gutter itself, this one takes the gutter of its container. Optional
 * trailing affordance (e.g. a chevron "see all" link).
 */
export function SectionHeader({ text, trailing, onTrailingClick, style, ...rest }: SectionHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '8px 0', ...style }} {...rest}>
      <span role="heading" aria-level={2} style={{
        font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface-variant)',
      }}>{text}</span>
      {trailing ? (
        <button type="button" onClick={onTrailingClick} aria-label={typeof trailing === 'string' ? trailing : 'More'}
          style={{ border: 'none', background: 'transparent', cursor: 'pointer', color: 'var(--ov-on-surface-variant)',
            minWidth: 'var(--ov-min-touch-target)', minHeight: 'var(--ov-min-touch-target)', margin: '-10px 0',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          {typeof trailing === 'string'
            ? <span className="material-symbols-outlined" style={{ fontSize: 22 }} aria-hidden="true">{trailing}</span>
            : trailing}
        </button>
      ) : null}
    </div>
  );
}
