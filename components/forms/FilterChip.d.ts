import { CSSProperties, ReactNode } from 'react';

export interface FilterChipProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  /** Material Symbols name, before the label. */
  icon?: string;
  disabled?: boolean;
  style?: CSSProperties;
}

/**
 * Material 3 filter chip: one of several choices, when the labels are too long
 * or too many for SegmentedButtons.
 *
 * @startingPoint section="Forms" subtitle="Filter chip" viewport="160x48"
 */
export function FilterChip(props: FilterChipProps): JSX.Element;
