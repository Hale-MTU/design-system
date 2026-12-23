import React from 'react';
import type { StepBarProps } from './StepBar.d';
import { Button } from '../buttons/Button';

/**
 * StepBar — the bottom bar of a step-by-step flow (ui/components/StepBar.kt):
 * an outlined Back, gone on the first step, and a filled Next, disabled until
 * the step is done. Onboarding, CSV import and device sync use it.
 */
export function StepBar({ nextLabel = 'Next', onNext, backLabel = 'Back', onBack, style, ...rest }: StepBarProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px var(--ov-screen-gutter)', ...style }} {...rest}>
      {onBack ? <Button variant="outlined" onClick={onBack}>{backLabel}</Button> : null}
      <div style={{ flex: 1 }} />
      <Button variant="filled" disabled={!onNext} onClick={onNext}>{nextLabel}</Button>
    </div>
  );
}
