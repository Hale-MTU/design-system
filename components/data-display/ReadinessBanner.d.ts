import { ReactNode, CSSProperties } from 'react';

export interface ReadinessBannerProps {
  /** Material Symbols Outlined leading glyph. Default "self_improvement". */
  icon?: string;
  /** Default "Daily readiness". */
  title?: string;
  /** Confidence / status line under the title. */
  confidence?: string;
  score?: string | number;
  /** Over the score. Default "Readiness". */
  scoreLabel?: string;
  /** Accent headline (e.g. "Train, but keep it controlled"). */
  headline?: string;
  /** What to do. */
  body?: string;
  /** Why, under the body and quieter. */
  explanation?: string;
  /** Accent color; defaults to heart-pink. */
  accentColor?: string;
  /** Sub-tiles rendered below the body (e.g. stress / training readiness). */
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * The daily readiness card of the Body energy screen.
 *
 * @startingPoint section="Cards" subtitle="Daily readiness card" viewport="700x360"
 */
export function ReadinessBanner(props: ReadinessBannerProps): JSX.Element;
