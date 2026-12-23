import React from 'react';
import type { MetricLineChartProps } from './MetricLineChart.d';

/**
 * MetricLineChart — a smooth accent line over a gradient wash, the detail
 * screens' trend chart (ui/charts/MetricLineChart.kt). Every number comes from
 * tokens/charts.css: a 2px line, a wash from 26% to nothing, grid lines in the
 * SERIES colour at 12%, and the plot inset by the 56 + 8 y-axis gutter.
 */
export function MetricLineChart({
  data = [],
  accentColor = 'var(--ov-metric-workout)',
  height = 150,
  min,
  max,
  yTicks = [0, 50, 100],
  showArea = true,
  showDots = false,
  label,
  style,
  ...rest
}: MetricLineChartProps) {
  // Drawn at its real width, so text and strokes keep their size at any width.
  const host = React.useRef<HTMLDivElement>(null);
  const [W, setW] = React.useState(320);
  React.useEffect(() => {
    const el = host.current;
    if (!el) return undefined;
    const measure = () => { if (el.clientWidth) setW(el.clientWidth); };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const H = height;
  const padL = yTicks.length ? 64 : 4, padR = 4, padT = 8, padB = 8;
  const vals = data.length ? data : [0];
  const lo = min != null ? min : Math.min(...vals, ...yTicks);
  const hi = max != null ? max : Math.max(...vals, ...yTicks);
  const span = hi - lo || 1;
  const gid = React.useMemo(() => 'ovlg' + Math.random().toString(36).slice(2, 8), []);

  const x = (i: number) => padL + (i / Math.max(1, vals.length - 1)) * (W - padL - padR);
  const y = (v: number) => padT + (1 - (v - lo) / span) * (H - padT - padB);

  const pts = vals.map((v, i) => [x(i), y(v)]);
  // smooth path (catmull-rom → bezier)
  let d = '';
  if (pts.length) {
    d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;
      const c1x = p1[0] + (p2[0] - p0[0]) / 6;
      const c1y = p1[1] + (p2[1] - p0[1]) / 6;
      const c2x = p2[0] - (p3[0] - p1[0]) / 6;
      const c2y = p2[1] - (p3[1] - p1[1]) / 6;
      d += ` C ${c1x} ${c1y}, ${c2x} ${c2y}, ${p2[0]} ${p2[1]}`;
    }
  }
  const area = d ? `${d} L ${x(vals.length - 1)} ${H - padB} L ${x(0)} ${H - padB} Z` : '';

  return (
    <div ref={host} style={{ width: '100%', ...style }} {...rest}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{ display: 'block' }}
        role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: accentColor, stopOpacity: 'var(--ov-chart-area-fill-alpha)' }} />
            <stop offset="100%" style={{ stopColor: accentColor, stopOpacity: 0 }} />
          </linearGradient>
        </defs>
        {yTicks.map((t, i) => (
          <g key={i}>
            <line x1={padL} y1={y(t)} x2={W - padR} y2={y(t)} strokeWidth="1"
              style={{ stroke: accentColor, strokeOpacity: 'var(--ov-chart-grid-alpha)' }} />
            <text x={padL - 8} y={y(t) + 4} textAnchor="end"
              fontFamily="var(--ov-font-sans)" fontSize="11" fontWeight="500"
              fill="var(--ov-on-surface-variant)">{t}</text>
          </g>
        ))}
        {showArea && area ? <path d={area} fill={`url(#${gid})`} /> : null}
        {d ? <path d={d} fill="none" strokeLinecap="round" strokeLinejoin="round"
          style={{ stroke: accentColor, strokeWidth: 'var(--ov-chart-trace-stroke)' }} /> : null}
        {showDots ? pts.map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="3.5" fill={accentColor} />
        )) : null}
      </svg>
    </div>
  );
}
