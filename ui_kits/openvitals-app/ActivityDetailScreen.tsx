// ActivityDetailScreen — a recorded walk. Composes TopBar, Card, DetailRow, AccentIconChip.
const { TopBar, Card, DetailRow, AccentIconChip } = window.OpenVitalsDesignSystem_626946;

function ActivityDetailScreen({ nav }: ScreenProps) {
  const metrics = [
    ['Duration', '1h 05m'], ['Steps', '7,350'], ['Distance', '3.4 mi'],
    ['Average pace', '19:07 min/mi'], ['Average speed', '3.1 mph'], ['Recorded speed', '3.4 mph'],
    ['Average heart rate', '98 bpm'], ['Average power', 'Not available'], ['Step cadence', '56.5 rpm'],
    ['Total calories burned', '318 kcal'], ['Active calories', '240 kcal'], ['Floors climbed', '0'],
    ['Elevation gained', '118 ft'],
  ];
  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Activity detail" onBack={() => nav('dashboard')} />

      <div style={{ padding: '4px 16px 0' }}>
        <Card padding={16}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <AccentIconChip icon="directions_walk" color="var(--ov-metric-workout)" size={40} />
              <div>
                <div style={{ font: 'var(--ov-weight-bold) var(--ov-headline-sm-size)/1.1 var(--ov-font-sans)', color: 'var(--ov-on-surface)' }}>Walk</div>
                <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.3 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>Walking</div>
              </div>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 12px',
              borderRadius: 999, border: '1px solid var(--ov-outline-variant)' }}>
              <span style={{ width: 14, height: 14, borderRadius: '50%', background: 'var(--ov-outline)' }} />
              <span style={{ font: 'var(--ov-weight-medium) var(--ov-label-md-size)/1 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>Gadgetbridge</span>
            </div>
          </div>
          <div style={{ marginTop: 14, font: 'var(--ov-weight-bold) var(--ov-headline-lg-size)/1 var(--ov-font-sans)',
            color: 'var(--ov-metric-workout)', fontFeatureSettings: "'tnum'" }}>1h 05m</div>
          <div style={{ marginTop: 6, font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.4 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>
            Jun 28, 2026, 8:40 AM – 9:45 AM</div>
        </Card>

        <div style={{ marginTop: 12 }}>
          <Card padding={16}>
            <div style={{ font: 'var(--ov-weight-bold) var(--ov-title-md-size)/1.3 var(--ov-font-sans)', color: 'var(--ov-on-surface)', marginBottom: 8 }}>Metrics</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {metrics.map(([l, v]) => <DetailRow key={l} label={l} value={v} />)}
            </div>
          </Card>
        </div>

        <div style={{ marginTop: 12 }}>
          <Card variant="accent" accentColor="var(--ov-metric-heart)" padding={16}>
            <div style={{ font: 'var(--ov-weight-bold) var(--ov-title-md-size)/1.3 var(--ov-font-sans)', color: 'var(--ov-on-surface)', marginBottom: 12 }}>Heart rate</div>
            <div style={{ display: 'flex', gap: 12 }}>
              {[['98 bpm', 'Avg'], ['74–121 bpm', 'Range'], ['780', 'Samples']].map(([v, l]) => (
                <div key={l} style={{ flex: 1 }}>
                  <div style={{ font: 'var(--ov-weight-bold) var(--ov-title-lg-size)/1.1 var(--ov-font-sans)', color: 'var(--ov-metric-heart)' }}>{v}</div>
                  <div style={{ font: 'var(--ov-weight-medium) var(--ov-label-md-size)/1.3 var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>{l}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ActivityDetailScreen });
