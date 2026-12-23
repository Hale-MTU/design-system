import { CSSProperties } from 'react';

export interface PermissionCalloutProps {
  /** What is missing: "Heart rate access needed". */
  title: string;
  /** What it is for, in one sentence. */
  body: string;
  /** Default "Grant permission". */
  actionLabel?: string;
  onGrant?: () => void;
  /** Shows "Not now" when given. */
  onDismiss?: () => void;
  style?: CSSProperties;
}

/**
 * Asks for a permission at the point of use.
 *
 * @startingPoint section="Insights" subtitle="Point-of-use permission ask" viewport="360x150"
 */
export function PermissionCallout(props: PermissionCalloutProps): JSX.Element;
