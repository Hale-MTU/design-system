import React from 'react';
import type { ReadinessBannerProps } from './ReadinessBanner.d';

/**
 * ReadinessBanner — the daily readiness card (DailyReadinessPanel in the app,
 * on the Body energy screen): a 36px chip, title + confidence line and the score
 * in one row, then an accent headline, what to do, and why. Children render
 * below (the stress / training readiness tiles). A plain card: only the chip and
 * the headline carry the accent.
 */
export function ReadinessBanner({
  icon = 'self_improvement',
  title = 'Daily readiness',
  confidence,
  score,
  scoreLabel = 'Readiness',
  headline,
  body,
  explanation,
  accentColor = 'var(--ov-metric-heart)',
  children,
  style,
  ...rest
}: ReadinessBannerProps) {
  return (
    <div style={{
      background: `color-mix(in srgb, ${accentColor} var(--ov-accent-tint-card), var(--ov-surface-container))`,
      borderRadius: 'var(--ov-radius-md)',
      padding: 'var(--ov-card-padding)',
      display: 'flex', flexDirection: 'column', gap: 14,
      ...style,
    }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 'var(--ov-radius-full)', flex: '0 0 auto',
          background: `color-mix(in srgb, ${accentColor} 16%, transparent)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span className="material-symbols-outlined" style={{ fontSize: 21, color: accentColor }} aria-hidden="true">{icon}</span>
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface)' }}>{title}</div>
          {confidence ? (
            <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface-variant)' }}>{confidence}</div>
          ) : null}
        </div>
        {score != null ? (
          <div style={{ textAlign: 'right', flex: '0 0 auto' }}>
            {scoreLabel ? (
              <div style={{ font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
                color: 'var(--ov-on-surface-variant)' }}>{scoreLabel}</div>
            ) : null}
            <div style={{ font: 'var(--ov-weight-bold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)',
              color: accentColor, fontFeatureSettings: "'tnum'" }}>{score}</div>
          </div>
        ) : null}
      </div>
      {headline || body || explanation ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {headline ? (
            <div style={{ font: 'var(--ov-weight-semibold) var(--ov-headline-sm-size)/var(--ov-headline-sm-line) var(--ov-font-sans)',
              color: accentColor }}>{headline}</div>
          ) : null}
          {body ? (
            <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface)' }}>{body}</div>
          ) : null}
          {explanation ? (
            <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface-variant)' }}>{explanation}</div>
          ) : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}
