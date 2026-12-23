import React from 'react';
import type { DailyGoalCardProps } from './DailyGoalCard.d';

/**
 * DailyGoalCard — a metric's daily goal, with the steppers that change it
 * (ui/components/DailyGoalComponents.kt). The accent stays on the glyph. How far
 * ahead or behind is said in words; colour only repeats it, and only when behind.
 */
export function DailyGoalCard({
  goal,
  unit,
  icon,
  accentColor = 'var(--ov-primary)',
  progress,
  balance,
  behind = false,
  onDecrease,
  onIncrease,
  style,
  ...rest
}: DailyGoalCardProps) {
  const step = (glyph: string, label: string, onClick?: () => void) => (
    <button type="button" aria-label={label} onClick={onClick} disabled={!onClick}
      style={{ width: 'var(--ov-min-touch-target)', height: 'var(--ov-min-touch-target)', flex: '0 0 auto', border: 'none',
        borderRadius: 'var(--ov-radius-full)', background: 'transparent', color: 'var(--ov-on-surface)',
        cursor: onClick ? 'pointer' : 'not-allowed', opacity: onClick ? 1 : 0.38,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <span className="material-symbols-outlined" style={{ fontSize: 24 }} aria-hidden="true">{glyph}</span>
    </button>
  );
  const small = 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)';

  return (
    <div style={{ background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
      padding: 'var(--ov-card-padding)', boxSizing: 'border-box', ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <span className="material-symbols-outlined" style={{ fontSize: 22, color: accentColor, flex: '0 0 auto' }} aria-hidden="true">{icon}</span>
        <div style={{ flex: 1, minWidth: 0, padding: '0 12px' }}>
          <div style={{ font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface)' }}>Daily goal</div>
          {progress ? <div style={{ font: small, color: 'var(--ov-on-surface-variant)' }}>{progress}</div> : null}
          {balance ? <div style={{ font: small, color: behind ? 'var(--ov-error)' : 'var(--ov-on-surface-variant)' }}>{balance}</div> : null}
        </div>
        {step('remove', 'Decrease daily goal', onDecrease)}
        {step('add', 'Increase daily goal', onIncrease)}
      </div>
      <div style={{ marginTop: 12, display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{ font: 'var(--ov-weight-bold) var(--ov-headline-md-size)/var(--ov-headline-md-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface)', fontFeatureSettings: "'tnum'" }}>{goal}</span>
        {unit ? <span style={{ font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface-variant)' }}>{unit}</span> : null}
      </div>
    </div>
  );
}
