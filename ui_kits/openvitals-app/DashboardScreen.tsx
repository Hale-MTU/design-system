// DashboardScreen — OpenVitals home. Composes TopBar, DateNavigator, SummaryRingCard,
// Button, IconButton, MetricStatCard, SectionHeader from the design system bundle.
const { TopBar, DateNavigator, SummaryRingCard, MetricStatCard, Button, IconButton, SectionHeader, AccentIconChip } =
  window.OpenVitalsDesignSystem_626946;

function DashboardScreen({ nav }: ScreenProps) {
  const dots = [0, 1, 2, 3, 4, 5];
  const tile = { height: 82 };
  return (
    <div style={{ paddingBottom: 24 }}>
      <TopBar title="OpenVitals" actions={[
        { icon: 'workspace_premium', label: 'Achievements', onClick: () => nav('achievements') },
        { icon: 'settings', label: 'Settings', onClick: () => nav('settings') },
      ]} />

      <div style={{ padding: '4px 16px' }}>
        <DateNavigator title="Today" subtitle="28 Jun 2026" canGoForward={false}
          onPrevious={() => {}} onNext={() => {}} onOpenCalendar={() => {}} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '16px 16px 0' }}>
        <SummaryRingCard title="Steps" value="10,097" subtitle="steps of 8,000"
          progress={1} accentColor="var(--ov-metric-steps)" size={166} style={{ aspectRatio: '1 / 1' }}
          onClick={() => nav('steps')} />
        <SummaryRingCard title="Weekly cardio" value="62%" subtitle="93 of 150"
          progress={0.62} accentColor="var(--ov-metric-workout)" size={166} style={{ aspectRatio: '1 / 1' }} />
      </div>

      <div style={{ display: 'flex', gap: 12, padding: '14px 16px 0', alignItems: 'center' }}>
        <Button variant="tonal" icon="add" fullWidth size="large" onClick={() => nav('log')}>Log</Button>
        <Button variant="filled" icon="directions_run" fullWidth size="large" onClick={() => nav('recording')}
          style={{ whiteSpace: 'nowrap' }}>Start workout</Button>
        <IconButton icon="edit" label="Edit dashboard" style={{ flex: '0 0 auto' }} />
      </div>

      <div style={{ height: 1, background: 'var(--ov-outline-variant)', margin: '16px 16px 8px' }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, padding: '8px 16px 0' }}>
        <MetricStatCard title="Distance" value="8.2" unit="km" icon="straighten" style={tile}
          accentColor="var(--ov-metric-distance)" progress={1} />
        <MetricStatCard title="Active calories" value="352" unit="kcal" icon="local_fire_department" style={tile}
          accentColor="var(--ov-metric-active-calories)" progress={0.88} />
        <MetricStatCard title="Sleep" showTitle={false} value="6h 56m" subtitle="84 • Good" icon="bed" style={tile}
          accentColor="var(--ov-metric-sleep)" progress={0.87} />
        <MetricStatCard title="Body energy" value="83" icon="battery_charging_full" style={tile}
          accentColor="var(--ov-metric-vitals)" onClick={() => nav('bodyenergy')} />
        <MetricStatCard title="Weight" message="No data" icon="monitor_weight" style={tile}
          accentColor="var(--ov-metric-weight)" />
        <MetricStatCard title="Beverages" value="0.70" unit="L" icon="local_drink" style={tile}
          accentColor="var(--ov-metric-hydration)" progress={0.35} onClick={() => nav('beverage')} />
      </div>

      <div aria-hidden="true" style={{ display: 'flex', justifyContent: 'center', gap: 8, padding: '12px 0 4px' }}>
        {dots.map((d) => (
          <span key={d} style={{ width: 8, height: 8, borderRadius: 999,
            background: d === 0 ? 'var(--ov-primary)' : 'var(--ov-outline-variant)' }} />
        ))}
      </div>

      <div style={{ padding: '0 16px' }}>
        <SectionHeader text="Activities" trailing="chevron_right" onTrailingClick={() => nav('activity')} />
        <button type="button" onClick={() => nav('activity')} style={{ display: 'block', width: '100%', textAlign: 'left', border: 'none',
          background: 'var(--ov-surface-container)', borderRadius: 'var(--ov-radius-md)', padding: 16, cursor: 'pointer' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AccentIconChip icon="directions_walk" color="var(--ov-metric-workout)" size={40} />
            <span style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface)' }}>Walking</span>
          </div>
          <div style={{ marginTop: 12, font: 'var(--ov-weight-bold) var(--ov-headline-lg-size)/var(--ov-headline-lg-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface)' }}>1h 05m</div>
          <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface-variant)' }}>10:33</div>
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen });
