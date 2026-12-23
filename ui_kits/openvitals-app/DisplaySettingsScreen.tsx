// DisplaySettingsScreen — Settings › Display. One card per question: a title, a line
// saying what it does, then the control. Composes TopBar, SectionHeader, Card,
// Button, SegmentedButtons, FilterChip, SwitchRow.
const { TopBar, SectionHeader, Card, Button, SegmentedButtons, FilterChip, SwitchRow } = window.OpenVitalsDesignSystem_626946;

function SettingCard({ title, body, children }: { title: string; body: string; children: React.ReactNode }) {
  return (
    <Card padding={16}>
      <div style={{ font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)' }}>{title}</div>
      <div style={{ margin: '4px 0 12px', font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
        color: 'var(--ov-on-surface-variant)' }}>{body}</div>
      {children}
    </Card>
  );
}

function DisplaySettingsScreen({ nav }: ScreenProps) {
  const [units, setUnits] = React.useState('System');
  const [theme, setTheme] = React.useState('System');
  // Off by default: the blue and teal palette, not the wallpaper's.
  const [dynamic, setDynamic] = React.useState(false);
  const [buckets, setBuckets] = React.useState('Off (raw data)');
  const [emptyLast, setEmptyLast] = React.useState(true);
  const inCard = { background: 'transparent', padding: '8px 0' };

  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Display" onBack={() => nav('settings')} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '4px 16px 0' }}>
        <SectionHeader text="Display" />
        <SettingCard title="Language" body="Choose app language or follow your system setting.">
          <Button variant="outlined" icon="keyboard_arrow_down" iconPosition="trailing">System</Button>
        </SettingCard>
        <SettingCard title="Units" body="Choose how distances, weights, hydration, and temperature are displayed.">
          <SegmentedButtons label="Units" value={units} onChange={setUnits} options={['System', 'Metric', 'Imperial']} />
        </SettingCard>
        <SettingCard title="Theme" body="Choose app appearance independently from Android dark mode.">
          <SegmentedButtons label="Theme" value={theme} onChange={setTheme} options={['System', 'Light', 'Dark', 'AMOLED']} />
          <SwitchRow title="Dynamic color (Material You)" checked={dynamic} onChange={setDynamic} style={{ ...inCard, marginTop: 12 }}
            body="Tint OpenVitals from your Android wallpaper. Off uses the OpenVitals blue and teal brand palette." />
        </SettingCard>
        <SettingCard title="Aggregate charts" body="Show an average line with a min/max band per time bucket instead of the raw data.">
          <div role="group" aria-label="Aggregate charts" style={{ display: 'flex', flexWrap: 'wrap', columnGap: 8 }}>
            {['Off (raw data)', '5 minutes', '10 minutes', '30 minutes'].map((m) => (
              <FilterChip key={m} selected={m === buckets} onClick={() => setBuckets(m)}>{m}</FilterChip>
            ))}
          </div>
        </SettingCard>
        <Card padding={16}>
          <SwitchRow title="Sort empty tiles last" checked={emptyLast} onChange={setEmptyLast} style={inCard}
            body="Outside edit mode, tiles with no recent data move behind the ones with some." />
        </Card>
      </div>
    </div>
  );
}

Object.assign(window, { DisplaySettingsScreen });
