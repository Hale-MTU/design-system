// LogScreen — "Add entry", what the dashboard's Log button opens: three tiles to a
// row, one per thing that can be logged by hand.
const { TopBar } = window.OpenVitalsDesignSystem_626946;

const LOG_TILES: [icon: string, label: string, accent: string, route?: string][] = [
  ['local_drink', 'Hydration', 'hydration', 'beverage'],
  ['lunch_dining', 'Food', 'nutrition'],
  ['restaurant', 'Nutrition', 'nutrition'],
  ['directions_run', 'Activity', 'workout', 'recording'],
  ['fitness_center', 'Workout plans', 'workout'],
  ['self_improvement', 'Mindfulness', 'mindfulness'],
  ['bed', 'Sleep', 'sleep'],
  ['monitor_weight', 'Body composition', 'weight'],
  ['height', 'Height', 'weight'],
  ['favorite_border', 'Blood pressure', 'vitals'],
  ['calendar_month', 'Cycle', 'cycle'],
  ['medication', 'Medications', 'medical'],
];

function LogScreen({ nav }: ScreenProps) {
  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Add entry" onBack={() => nav('dashboard')} actions={[{ icon: 'edit', label: 'Edit tiles' }]} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, padding: '8px 12px 0' }}>
        {LOG_TILES.map(([icon, label, accent, route]) => (
          <button key={label} type="button" onClick={route ? () => nav(route) : undefined}
            style={{ aspectRatio: '1 / 1', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', textAlign: 'left',
              padding: 12, border: 'none', borderRadius: 'var(--ov-radius-md)', cursor: route ? 'pointer' : 'default',
              background: `color-mix(in srgb, var(--ov-metric-${accent}) var(--ov-accent-tint-card), var(--ov-surface-container))` }}>
            <span className="material-symbols-outlined" style={{ fontSize: 34, color: `var(--ov-metric-${accent})` }} aria-hidden="true">{icon}</span>
            <span style={{ font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)',
              color: 'var(--ov-on-surface-variant)' }}>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { LogScreen });
