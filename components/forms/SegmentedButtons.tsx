import React from 'react';
import type { SegmentedButtonsProps } from './SegmentedButtons.d';

/**
 * SegmentedButtons — Material 3's SingleChoiceSegmentedButtonRow, the picker
 * of every setting with two to four short answers (theme, units, sex). The
 * chosen one fills with the secondary container and carries a check, so the
 * choice does not rest on colour.
 */
export function SegmentedButtons({ options = [], value, onChange, label, style, ...rest }: SegmentedButtonsProps) {
  return (
    <div role="radiogroup" aria-label={label} style={{ display: 'flex', width: '100%', ...style }} {...rest}>
      {options.map((opt, i) => {
        const val = typeof opt === 'string' ? opt : opt.value;
        const text = typeof opt === 'string' ? opt : opt.label;
        const selected = val === value;
        const first = i === 0;
        const last = i === options.length - 1;
        return (
          <button key={val} type="button" role="radio" aria-checked={selected} onClick={() => onChange && onChange(val)}
            style={{ flex: 1, minWidth: 0, minHeight: 'var(--ov-min-touch-target)', padding: '4px 0', marginLeft: first ? 0 : -1,
              border: 'none', background: 'transparent', cursor: 'pointer', display: 'flex' }}>
            <span style={{ flex: 1, minWidth: 0, minHeight: 40, boxSizing: 'border-box', display: 'inline-flex', alignItems: 'center',
              justifyContent: 'center', gap: 8, padding: '0 8px', border: '1px solid var(--ov-outline)',
              borderRadius: `${first ? 20 : 0}px ${last ? 20 : 0}px ${last ? 20 : 0}px ${first ? 20 : 0}px`,
              background: selected ? 'var(--ov-secondary-container)' : 'transparent',
              color: selected ? 'var(--ov-on-secondary-container)' : 'var(--ov-on-surface)',
              font: 'var(--ov-weight-medium) var(--ov-label-lg-size)/var(--ov-label-lg-line) var(--ov-font-sans)',
              transition: 'background var(--ov-motion-press) ease' }}>
              {selected ? <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 18, marginLeft: -4 }}>check</span> : null}
              {text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
