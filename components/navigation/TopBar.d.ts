import { CSSProperties } from 'react';

export interface TopBarAction {
  /** Material Symbols Outlined glyph name. */
  icon: string;
  label: string;
  onClick?: () => void;
}

export interface TopBarProps {
  title: string;
  /** Show a back chevron; called on tap. Omit for the home bar. */
  onBack?: () => void;
  /** Trailing action icons. */
  actions?: TopBarAction[];
  style?: CSSProperties;
}

/** Material 3 top app bar — home (title) or detail (back + title). */
export function TopBar(props: TopBarProps): JSX.Element;
