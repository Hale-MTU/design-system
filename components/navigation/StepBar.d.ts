import { CSSProperties } from 'react';

export interface StepBarProps {
  /** Default "Next". Name the action on the last step: "Import", "Done". */
  nextLabel?: string;
  /** Leave out while the step is not done: Next is then disabled. */
  onNext?: () => void;
  backLabel?: string;
  /** Leave out on the first step: there is then no Back. */
  onBack?: () => void;
  style?: CSSProperties;
}

/**
 * Back and Next, at the bottom of a step-by-step flow.
 *
 * @startingPoint section="Navigation" subtitle="Wizard back / next bar" viewport="360x64"
 */
export function StepBar(props: StepBarProps): JSX.Element;
