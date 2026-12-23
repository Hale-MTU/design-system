import { CSSProperties, ReactNode } from 'react';

export interface DialogProps {
  title: string;
  children?: ReactNode;
  /** The action, as a verb: "Delete", "Save". Never "OK" when it does something. */
  confirmLabel: string;
  onConfirm?: () => void;
  /** Default "Cancel"; null for a dialog with one way out. */
  dismissLabel?: string | null;
  onDismiss?: () => void;
  /** Colours the action with the error role: for what cannot be undone. */
  destructive?: boolean;
  style?: CSSProperties;
}

/**
 * Material 3 alert dialog: a question the person has to answer before going on.
 *
 * @startingPoint section="Data display" subtitle="Alert dialog" viewport="360x220"
 */
export function Dialog(props: DialogProps): JSX.Element;
