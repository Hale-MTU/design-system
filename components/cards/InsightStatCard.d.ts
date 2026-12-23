import { CSSProperties } from 'react';

export interface InsightStatCardProps {
  /** Under the figure: "Daily average". */
  title: string;
  value: string | number;
  unit?: string;
  /** Material Symbols Outlined glyph name. */
  icon: string;
  accentColor?: string;
  /** A quieter second line under the title. */
  caption?: string;
  style?: CSSProperties;
}

/**
 * Statistics tile of a metric's detail screen: glyph, figure, label, centred.
 *
 * @startingPoint section="Cards" subtitle="Detail-screen statistic" viewport="180x150"
 */
export function InsightStatCard(props: InsightStatCardProps): JSX.Element;
