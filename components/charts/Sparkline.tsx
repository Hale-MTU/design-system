import React from 'react';
import type { SparklineProps } from './Sparkline.d';

/**
 * Sparkline — a small accent trend line with no axes, for metric cards and rows
 * (ui/charts/MetricSparklineChart.kt): a 4px line with a 3px dot at each
 * reading, over a 2px baseline at 22%. Dots go once there are too many to tell
 * apart.
 */
export function Sparkline({
  data = [],
  accentColor = 'var(--ov-primary)',
  width = 96,
  height = 28,
  strokeWidth = 4,
  label,
  style,
  ...rest
}: SparklineProps) {
  const vals = data.length ? data : [0, 0];
  const lo = Math.min(...vals);
  const hi = Math.max(...vals);
  const span = hi - lo || 1;
  const pad = Math.max(strokeWidth / 2, 3);
  const x = (i: number) => pad + (i / Math.max(1, vals.length - 1)) * (width - pad * 2);
  const y = (v: number) => pad + (1 - (v - lo) / span) * (height - pad * 2 - 2);
  const d = vals.map((v, i) => `${i ? 'L' : 'M'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
  const showDots = width / vals.length >= 10;

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      style={{ display: 'block', ...style }} {...rest}>
      <line x1="0" x2={width} y1={height - 1} y2={height - 1} strokeWidth="2"
        style={{ stroke: accentColor, strokeOpacity: 'var(--ov-chart-baseline-alpha)' }} />
      <path d={d} fill="none" stroke={accentColor} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeLinejoin="round" />
      {showDots ? vals.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="3" fill={accentColor} />
      )) : null}
    </svg>
  );
}
