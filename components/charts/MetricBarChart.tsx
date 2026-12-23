import React from 'react';
import type { MetricBarChartProps } from './MetricBarChart.d';

/** The gap between bars, by how many are on show (PeriodChart.kt · periodBarGapDp). */
function barGap(slots: number) {
  if (slots <= 7) return 8;
  if (slots <= 12) return 6;
  return slots <= 31 ? 3 : 1;
}

/**
 * MetricBarChart — accent bars for period summaries (weekly steps, daily
 * calories), from ui/charts/PeriodChart.kt. Bars are the accent at full strength with a
 * corner of min(width / 2, 8px). The selected bar keeps its colour and its slot
 * gets a 16% wash; the others do not dim. Values can be written inside the bars.
 */
export function MetricBarChart({
  data = [],
  labels = [],
  valueLabels = [],
  accentColor = 'var(--ov-metric-steps)',
  height = 120,
  highlightIndex,
  max,
  label,
  style,
  ...rest
}: MetricBarChartProps) {
  const vals = data.length ? data : [0];
  const hi = max != null ? max : Math.max(...vals, 1);
  const gap = barGap(vals.length);

  return (
    <div role={label ? 'img' : undefined} aria-label={label} style={{ ...style }} {...rest}>
      <div style={{ display: 'flex', alignItems: 'stretch', height }}>
        {vals.map((v, i) => (
          <div key={i} title={String(v)} style={{
            flex: 1, minWidth: 0, display: 'flex', alignItems: 'flex-end', boxSizing: 'border-box',
            padding: `0 ${gap / 2}px`, borderRadius: 'var(--ov-chart-bar-radius-max)',
            background: i === highlightIndex
              ? `color-mix(in srgb, ${accentColor} var(--ov-chart-band-alpha), transparent)` : 'transparent',
          }}>
            {v > 0 ? (
              <div style={{
                width: '100%', height: Math.max(4, (v / hi) * height),
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                // Half of any width under 16px is a pill, which is what 8px draws.
                borderRadius: 'var(--ov-chart-bar-radius-max)', overflow: 'hidden',
                background: `color-mix(in srgb, ${accentColor} var(--ov-chart-bar-alpha), transparent)`,
              }}>
                {/* In the middle of the bar, and left out where the bar is too short for it. */}
                {valueLabels[i] && (v / hi) * height >= 20 ? (
                  <span style={{ color: 'rgba(0, 0, 0, 0.78)', whiteSpace: 'nowrap',
                    font: 'var(--ov-weight-semibold) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)' }}>{valueLabels[i]}</span>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {labels.length ? (
        <div style={{ display: 'flex', marginTop: 8 }}>
          {labels.map((l, i) => (
            <div key={i} style={{ flex: 1, minWidth: 0, textAlign: 'center',
              font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface-variant)' }}>{l}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
