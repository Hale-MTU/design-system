// SettingsScreen — settings list. Composes TopBar, SettingsListItem, SectionHeader, Card, Button.
// Sections, order, wording and glyphs are the app's (features/settings/SettingsSection.kt).
const { TopBar, SettingsListItem, SectionHeader, Card, Button } = window.OpenVitalsDesignSystem_626946;

const SETTINGS: [icon: string, title: string, summary: string, route?: string][] = [
  ['settings', 'Display', 'Language, units, theme, and charts', 'display'],
  ['notifications', 'Reminders', 'Medications, drinks, mindfulness, cycle and visits'],
  ['directions_run', 'Activities', 'Favorite activity, recording, and offline maps'],
  ['restaurant', 'Nutrition', 'Calories data and caffeine personalization'],
  ['person', 'Body profile', 'Age, body size, and metabolism'],
  ['monitor_heart', 'Vitals', 'Blood pressure categories'],
  ['favorite_border', 'Recovery', 'Sleep night window and Body energy calibration'],
  ['calendar_month', 'Cycle', 'Tracking focus, age range and reminders'],
  ['folder_open', 'Import & export', 'Import Apple Health exports, route, FIT, and CSV files, or export a PDF health report'],
  ['watch', 'OpenWatch', 'Your watches and scale, through the OpenWatch app'],
  ['devices', 'Sync with another phone', 'Copy Health Connect records to a nearby phone over Bluetooth', 'devicesync'],
  ['lock', 'Backup', 'Save everything to one password-protected file, or restore from one'],
  ['share', 'Share with other apps', 'Let apps you choose read your data'],
  ['health_and_safety', 'Health Connect', 'Sync, permissions, access, and app lock'],
];

const PRIVACY = ['No account required', 'No cloud sync of health data', 'No analytics SDK',
  'No ads or third-party tracking', 'Data stays on your device', 'Read-only except entries you explicitly log'];

function SettingsScreen({ nav }: ScreenProps) {
  const title = { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)' };
  const small = { font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
    color: 'var(--ov-on-surface-variant)' };
  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Settings" onBack={() => nav('dashboard')} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '4px 16px 0' }}>
        {SETTINGS.map(([icon, name, summary, route]) => (
          <SettingsListItem key={name} icon={icon} title={name} supportingText={summary}
            onClick={() => { if (route) nav(route); }} />
        ))}

        <SectionHeader text="Support" />
        <Card padding={16}>
          <div style={title}>Support OpenVitals</div>
          <div style={{ ...small, margin: '4px 0 12px' }}>Report bugs, join community support discussions, or help fund ongoing development.</div>
          <Button variant="tonal" icon="open_in_new" fullWidth>Report an issue</Button>
        </Card>

        <SectionHeader text="Privacy" />
        <Card padding={16}>
          <ul style={{ ...small, margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {PRIVACY.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </Card>
      </div>
    </div>
  );
}

Object.assign(window, { SettingsScreen });
