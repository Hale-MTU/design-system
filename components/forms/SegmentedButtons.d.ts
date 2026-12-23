import { CSSProperties } from 'react';

export type SegmentedOption = string | { value: string; label: string };

export interface SegmentedButtonsProps {
  options: SegmentedOption[];
  value?: string;
  onChange?: (value: string) => void;
  /** What is being chosen, for a screen reader. */
  label?: string;
  style?: CSSProperties;
}

/**
 * Material 3 segmented buttons: one choice among two to four short labels.
 *
 * @startingPoint section="Forms" subtitle="Segmented buttons" viewport="360x48"
 */
export function SegmentedButtons(props: SegmentedButtonsProps): JSX.Element;
