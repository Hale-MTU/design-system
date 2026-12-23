import React from 'react';
import type { InsightStatCardProps } from './InsightStatCard.d';

/**
 * InsightStatCard — one tile of a detail screen's Statistics grid
 * (ui/components/InsightCards.kt): an accent glyph, the figure with its unit,
 * and the label under it, all centred. Lay them two to a row, 12px apart; tiles
 * in a row share a height.
 */
export function InsightStatCard({
  title,
  value,
  unit,
  icon,
  accentColor = 'var(--ov-primary)',
  caption,
  style,
  ...rest
}: InsightStatCardProps) {
  return (
    <div style={{
      background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)',
      padding: 'var(--ov-card-padding)', boxSizing: 'border-box', textAlign: 'center', ...style,
    }} {...rest}>
      <span className="material-symbols-outlined"
        style={{ fontSize: 24, color: accentColor, display: 'block', fontVariationSettings: "'FILL' 0, 'wght' 500, 'opsz' 24" }}
        aria-hidden="true">{icon}</span>
      {/* A pair that wraps as a pair: the unit goes under the value, never letter by letter. */}
      <div style={{ marginTop: 16, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'baseline', columnGap: 4 }}>
        <span style={{ whiteSpace: 'nowrap', font: 'var(--ov-weight-bold) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface)' }}>{value}</span>
        {unit ? (
          <span style={{ whiteSpace: 'nowrap', font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface-variant)' }}>{unit}</span>
        ) : null}
      </div>
      <div style={{ marginTop: 8, font: 'var(--ov-weight-semibold) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface-variant)' }}>{title}</div>
      {caption ? (
        <div style={{ marginTop: 4, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
          color: 'var(--ov-on-surface-variant)' }}>{caption}</div>
      ) : null}
    </div>
  );
}
