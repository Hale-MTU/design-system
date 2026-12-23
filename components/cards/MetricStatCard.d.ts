import { CSSProperties } from 'react';

export interface MetricStatCardProps {
  title: string;
  value?: string | number;
  unit?: string;
  /** Material Symbols Outlined glyph name, e.g. "straighten", "local_fire_department". */
  icon: string;
  /** Accent color — usually a --ov-metric-* token. Tints the icon + progress. */
  accentColor?: string;
  subtitle?: string;
  /** Said instead of the value, quieter: "Not set up", "No data". Hides the subtitle. */
  message?: string;
  /** The sleep tile leaves its title out: the glyph and "7h 15m" say it. Default true. */
  showTitle?: boolean;
  /** 0..1 — shows a thin accent underline pinned to the bottom edge. */
  progress?: number;
  onClick?: () => void;
  style?: CSSProperties;
}

/**
 * Compact dashboard stat tile with accent icon chip and optional progress underline.
 *
 * @startingPoint section="Cards" subtitle="Compact metric stat tile" viewport="360x88"
 */
export function MetricStatCard(props: MetricStatCardProps): JSX.Element;
