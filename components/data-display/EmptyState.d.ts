import { CSSProperties } from 'react';

export interface EmptyStateProps {
  /** One line: "No medications yet". */
  message: string;
  /** Material Symbols Outlined glyph name. */
  icon?: string;
  /** How something gets here. */
  detail?: string;
  style?: CSSProperties;
}

/**
 * A screen or section with nothing to show.
 *
 * @startingPoint section="Lists" subtitle="Nothing to show yet" viewport="360x200"
 */
export function EmptyState(props: EmptyStateProps): JSX.Element;
