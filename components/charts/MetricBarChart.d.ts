import { CSSProperties } from 'react';

export interface MetricBarChartProps {
  data: number[];
  labels?: string[];
  /** Written inside the bars, one per bar. Leave out past a week: they no longer fit. */
  valueLabels?: string[];
  accentColor?: string;
  /** Default 120, the app's period-bar height. */
  height?: number;
  /** The selected bar: its slot gets a wash. The others do not dim. */
  highlightIndex?: number;
  max?: number;
  /** What a screen reader says for the chart: "Steps, this week, 52,300". Always pass one. */
  label?: string;
  style?: CSSProperties;
}

/**
 * Rounded accent bars for period summaries.
 *
 * @startingPoint section="Charts" subtitle="Period bar chart" viewport="700x220"
 */
export function MetricBarChart(props: MetricBarChartProps): JSX.Element;
