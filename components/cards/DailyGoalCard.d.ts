import { CSSProperties } from 'react';

export interface DailyGoalCardProps {
  goal: string | number;
  unit?: string;
  /** The metric's own glyph. */
  icon: string;
  accentColor?: string;
  /** "4 of 7 tracked days met". */
  progress?: string;
  /** "2.4 km ahead", "1,200 steps behind", "On track". */
  balance?: string;
  /** The balance is behind: it takes the error colour. */
  behind?: boolean;
  /** Leave out at the smallest goal: the button is then disabled. */
  onDecrease?: () => void;
  onIncrease?: () => void;
  style?: CSSProperties;
}

/**
 * A metric's daily goal with minus and plus steppers.
 *
 * @startingPoint section="Cards" subtitle="Daily goal with steppers" viewport="360x140"
 */
export function DailyGoalCard(props: DailyGoalCardProps): JSX.Element;
