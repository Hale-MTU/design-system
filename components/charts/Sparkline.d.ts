import { CSSProperties } from 'react';

export interface SparklineProps {
  data: number[];
  accentColor?: string;
  width?: number;
  height?: number;
  /** Default 4. */
  strokeWidth?: number;
  /** What a screen reader says for the chart: "Steps, this week, 52,300". Always pass one. */
  label?: string;
  style?: CSSProperties;
}

/** Tiny inline trend line for embedding in cards and rows. */
export function Sparkline(props: SparklineProps): JSX.Element;
