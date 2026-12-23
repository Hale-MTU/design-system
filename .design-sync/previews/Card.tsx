import React from 'react';
import { Card, DetailRow, Icon } from '@hale/design-system';

const title = { font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)' } as const;
const text = { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)', marginTop: 4 } as const;

export const WithRows = () => (
  <Card padding={16} style={{ maxWidth: 360 }}>
    <DetailRow label="Duration" value="1h 05m" />
    <DetailRow label="Steps" value="7,350" />
    <DetailRow label="Average heart rate" value="98 bpm" />
  </Card>
);

export const Variants = () => (
  <div style={{ display: 'grid', gap: 8, maxWidth: 360 }}>
    <Card variant="neutral" padding={16}>
      <div style={title}>Neutral</div>
      <div style={text}>The surface behind almost every card.</div>
    </Card>
    <Card variant="metric" padding={16}>
      <div style={title}>Metric</div>
      <div style={text}>One tone higher, for a figure that leads.</div>
    </Card>
    <Card variant="error" padding={16}>
      <div style={title}>Error</div>
      <div style={text}>Something stopped working and needs a look.</div>
    </Card>
  </div>
);

export const AccentInAmoled = () => (
  <div data-theme="amoled" style={{ background: 'var(--ov-background)', color: 'var(--ov-on-surface)', padding: 16, borderRadius: 'var(--ov-radius-md)', maxWidth: 360 }}>
    <Card variant="accent" accentColor="var(--ov-metric-heart)" padding={16}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <Icon name="favorite" size={20} color="var(--ov-metric-heart)" />
        <span style={title}>Resting heart rate</span>
      </div>
      <div style={text}>59 bpm, 3 below your usual baseline.</div>
    </Card>
  </div>
);

export const Tappable = () => (
  <Card padding={16} onClick={() => {}} style={{ maxWidth: 360 }}>
    <div style={title}>Morning walk</div>
    <div style={text}>5.2 km in 1h 05m</div>
  </Card>
);
