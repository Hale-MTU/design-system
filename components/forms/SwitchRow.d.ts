import { CSSProperties } from 'react';

export interface SwitchRowProps {
  title: string;
  /** What holds now ("Needs notification access"), not what the setting does. */
  body?: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  style?: CSSProperties;
}

/**
 * A setting that is a switch: the whole row is the control.
 *
 * @startingPoint section="Forms" subtitle="Switch setting row" viewport="360x72"
 */
export function SwitchRow(props: SwitchRowProps): JSX.Element;
