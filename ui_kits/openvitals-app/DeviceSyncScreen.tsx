// DeviceSyncScreen — "Sync with another phone" over Bluetooth. A single
// state-driven wizard (one route, phased state — matching the app's BLE-pair /
// onboarding pattern, not a multi-route flow). Steps: role choice → discoverable
// (host) or scan (guest) → compare codes (both) → time range → data types → transfer → report.
// Composes TopBar, Button, Card, SectionHeader, Checkbox, TimeRangeSelector,
// AccentIconChip, DetailRow, Icon from the design system.
const {
  TopBar, Button, Card, SectionHeader, Checkbox,
  TimeRangeSelector, AccentIconChip, DetailRow, Icon,
} = window.OpenVitalsDesignSystem_626946;

const OV = 'var(--ov-on-surface)';
const OVV = 'var(--ov-on-surface-variant)';
const SANS = 'var(--ov-font-sans)';
const ACCENT = 'var(--ov-primary)';

// The negotiated intersection of both devices' supported types, grouped by the
// importer's category taxonomy (AppleHealthImportCategories.kt).
type Step = 'role' | 'host' | 'guest' | 'compare' | 'range' | 'types' | 'progress' | 'report';

const CATEGORIES: [key: string, name: string, icon: string, color: string, description: string][] = [
  ['activity', 'Activity', 'directions_run', 'var(--ov-metric-steps)', 'Steps, distance, calories, floors'],
  ['workouts', 'Workouts', 'fitness_center', 'var(--ov-metric-workout)', 'Exercise sessions, routes, laps'],
  ['heart', 'Heart', 'favorite', 'var(--ov-metric-heart)', 'Heart rate, resting HR, HRV'],
  ['sleep', 'Sleep', 'bed', 'var(--ov-metric-sleep)', 'Sleep sessions and stages'],
  ['body', 'Body', 'monitor_weight', 'var(--ov-metric-weight)', 'Weight, height, body fat, lean mass'],
  ['vitals', 'Vitals', 'device_thermostat', 'var(--ov-metric-vitals)', 'Blood pressure, SpO2, temperature'],
  ['nutrition', 'Nutrition', 'restaurant', 'var(--ov-metric-nutrition)', 'Meals and nutrients'],
  ['hydration', 'Hydration', 'local_drink', 'var(--ov-metric-hydration)', 'Water and drink intake'],
  ['mindfulness', 'Mindfulness', 'self_improvement', 'var(--ov-metric-mindfulness)', 'Mindfulness sessions'],
  ['cycle', 'Cycle', 'cycle', 'var(--ov-metric-cycle)', 'Menstruation and cycle tracking'],
];

const RANGE_LABELS = ['30 days', '6 months', '1 year', 'All'];

// ── Small shared pieces ──────────────────────────────────────────────────────

function Hero({ icon, title, subtitle }: { icon: string; title: string; subtitle: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '4px 0 14px' }}>
      <Icon name={icon} size={40} color={ACCENT} />
      <div>
        <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-lg-size)/1.15 ' + SANS, color: OV }}>{title}</div>
        <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.35 ' + SANS, color: OVV, marginTop: 2 }}>{subtitle}</div>
      </div>
    </div>
  );
}

function Footer({ children }: { children: React.ReactNode }) {
  return <div style={{ padding: '10px 16px 8px', display: 'flex', flexDirection: 'column', gap: 10 }}>{children}</div>;
}

// ── Step 1: role choice ──────────────────────────────────────────────────────

function RoleStep({ onHost, onGuest, onBack }: { onHost: () => void; onGuest: () => void; onBack: () => void }) {
  return (
    <div>
      <TopBar title="Sync with another phone" onBack={onBack} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="devices" title="Move your data, no cloud"
          subtitle="Copy Health Connect records straight to another phone over Bluetooth. Nothing leaves your devices." />

        <Card variant="neutral" padding={16} onClick={onHost} style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 4 }}>
          <Icon name="wifi_tethering" size={24} color={OV} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/1.25 ' + SANS, color: OV }}>Make this phone discoverable</div>
            <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.35 ' + SANS, color: OVV, marginTop: 2 }}>Let the other phone find this one.</div>
          </div>
          <Icon name="chevron_right" size={24} color={OVV} />
        </Card>

        <Card variant="neutral" padding={16} onClick={onGuest} style={{ display: 'flex', gap: 14, alignItems: 'center', marginTop: 10 }}>
          <Icon name="smartphone" size={24} color={OV} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/1.25 ' + SANS, color: OV }}>Find a phone to sync with</div>
            <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.35 ' + SANS, color: OVV, marginTop: 2 }}>Scan nearby and pick it.</div>
          </div>
          <Icon name="chevron_right" size={24} color={OVV} />
        </Card>

        <div style={{ display: 'flex', gap: 10, marginTop: 16, padding: '0 4px' }}>
          <Icon name="lock" size={20} color={OVV} />
          <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/1.4 ' + SANS, color: OVV }}>
            Transfer runs on a paired, encrypted Bluetooth link. OpenVitals has no internet permission, so this never touches a network.
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Step 2 (host): discoverable ──────────────────────────────────────────────

function HostStep({ onCancel, onSimulateConnect }: { onCancel: () => void; onSimulateConnect: () => void }) {
  return (
    <div>
      <TopBar title="Sync with another phone" onBack={onCancel} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="wifi_tethering" title="Waiting for the other phone"
          subtitle="On the other phone, choose Find a phone and tap this device." />
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', justifyContent: 'center', color: OVV,
          font: 'var(--ov-weight-medium) var(--ov-body-md-size)/var(--ov-body-md-line) ' + SANS }}>
          <Icon name="schedule" size={18} color={OVV} /> Visible to nearby phones
        </div>
      </div>
      <Footer>
        {/* Prototype-only affordance to advance the click-through. */}
        <Button variant="tonal" fullWidth size="large" icon="smartphone" onClick={onSimulateConnect}>Simulate incoming connection</Button>
        <Button variant="text" fullWidth onClick={onCancel}>Cancel</Button>
      </Footer>
    </div>
  );
}

// ── Step 2 (guest): scan ─────────────────────────────────────────────────────

const NEARBY: [name: string, icon: string, runsOpenVitals: boolean][] = [
  ['Pixel 8', 'smartphone', true],
  ['Galaxy S23', 'smartphone', false],
  ['Tab S9', 'tablet', false],
];

function GuestStep({ onPick, onBack }: { onPick: () => void; onBack: () => void }) {
  return (
    <div>
      <TopBar title="Sync with another phone" onBack={onBack} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="bluetooth_searching" title="Find a phone"
          subtitle="Pick the other phone. It has to be discoverable." />
        <SectionHeader text="Nearby devices" trailing="refresh" />
        {NEARBY.map(([name, icon, isOv]) => (
          <Card key={name} variant="neutral" padding={16} onClick={onPick}
            style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 8 }}>
            <AccentIconChip icon={icon} color={isOv ? ACCENT : OVV} size={40} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) ' + SANS, color: OV }}>{name}</div>
              <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) ' + SANS, color: OVV }}>
                {isOv ? 'Running OpenVitals' : 'Bluetooth device'}
              </div>
            </div>
            <Icon name="chevron_right" size={24} color={OVV} />
          </Card>
        ))}
      </div>
    </div>
  );
}

// ── Step 3 (both): the same code on both phones ──────────────────────────────

function CompareStep({ code, onMatch, onDiffer }: { code: string; onMatch: () => void; onDiffer: () => void }) {
  return (
    <div>
      <TopBar title="Sync with another phone" onBack={onDiffer} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="phonelink_lock" title="Compare the codes"
          subtitle="Both phones now show a code. Check that they are the same. If they differ, someone else may be on the connection." />
        <Card padding={24} style={{ textAlign: 'center' }}>
          <div style={{ font: 'var(--ov-weight-medium) var(--ov-label-lg-size)/var(--ov-label-lg-line) ' + SANS, color: OVV }}>Pairing code</div>
          <div aria-label={code.split('').join(' ')} style={{ marginTop: 8, letterSpacing: '.18em',
            font: 'var(--ov-weight-bold) var(--ov-headline-lg-size)/var(--ov-headline-lg-line) ' + SANS, color: OV, fontFeatureSettings: "'tnum'" }}>{code.slice(0, 3)} {code.slice(3)}</div>
        </Card>
      </div>
      <Footer>
        <Button variant="filled" fullWidth size="large" onClick={onMatch}>They match</Button>
        <Button variant="outlined" fullWidth size="large" onClick={onDiffer}>They do not match</Button>
      </Footer>
    </div>
  );
}

// ── Step 3: time range ───────────────────────────────────────────────────────

function RangeStep({ range, onRange, onBack, onNext }: {
  range: string;
  onRange: (range: string) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  return (
    <div>
      <TopBar title="How far back" onBack={onBack} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="history" title="How far back to sync"
          subtitle="Older data takes longer to read and send. You can always run it again for more." />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 4 }}>
          {RANGE_LABELS.map((label) => {
            const sel = label === range;
            return (
              <button key={label} type="button" onClick={() => onRange(label)}
                style={{ padding: '18px 14px', borderRadius: 'var(--ov-radius-md)', cursor: 'pointer', textAlign: 'left',
                  border: sel ? '2px solid ' + ACCENT : '1px solid var(--ov-outline-variant)',
                  background: sel ? 'color-mix(in srgb, ' + ACCENT + ' 9%, var(--ov-surface-container))' : 'transparent',
                  color: OV, font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/1 ' + SANS }}>
                {label === 'All' ? 'Everything' : 'Last ' + label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: 12, display: 'flex', gap: 10, alignItems: 'center', padding: '12px 14px',
          borderRadius: 'var(--ov-radius-sm)', background: 'var(--ov-surface-container)' }}>
          <Icon name="event" size={20} color={OVV} />
          <span style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.35 ' + SANS, color: OVV }}>
            {range === 'All' ? 'From your earliest record onward.' : 'From ' + rangeStart(range) + ' to today.'}
          </span>
        </div>
      </div>
      <Footer>
        <Button variant="filled" fullWidth size="large" icon="arrow_forward" iconPosition="trailing" onClick={onNext}>Choose data types</Button>
      </Footer>
    </div>
  );
}

function rangeStart(range: string): string {
  if (range === '30 days') return 'Jun 20, 2026';
  if (range === '6 months') return 'Jan 20, 2026';
  return 'Jul 20, 2025';
}

// ── Step 4: data types ───────────────────────────────────────────────────────

function TypesStep({ selected, onToggle, onAll, onBack, onSync }: {
  selected: Set<string>;
  onToggle: (key: string) => void;
  onAll: () => void;
  onBack: () => void;
  onSync: () => void;
}) {
  const count = selected.size;
  return (
    <div>
      <TopBar title="Data types" onBack={onBack}
        actions={[{
          icon: count === CATEGORIES.length ? 'deselect' : 'select_all',
          label: count === CATEGORIES.length ? 'Clear all' : 'Select all',
          onClick: onAll,
        }]} />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="checklist" title="What to accept"
          subtitle="Both phones agreed on the types below. Uncheck anything you'd rather not sync." />
        {CATEGORIES.map(([key, name, icon, color, desc]) => {
          const on = selected.has(key);
          return (
            <Card key={key} variant="neutral" padding={14} onClick={() => onToggle(key)}
              style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 10 }}>
              <AccentIconChip icon={icon} color={color} size={40} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/1.2 ' + SANS, color: OV }}>{name}</div>
                <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/1.3 ' + SANS, color: OVV, marginTop: 1 }}>{desc}</div>
              </div>
              <Checkbox checked={on} onChange={() => onToggle(key)} />
            </Card>
          );
        })}
      </div>
      <Footer>
        <Button variant="filled" fullWidth size="large" icon="sync" disabled={count === 0} onClick={onSync}>
          {count === 0 ? 'Pick at least one type' : 'Start sync · ' + count + ' selected'}
        </Button>
      </Footer>
    </div>
  );
}

// ── Step 5: transfer progress ────────────────────────────────────────────────

function ProgressStep({ pct, sent, received, written, phaseLabel, onCancel }: {
  pct: number;
  sent: number;
  received: number;
  written: number;
  phaseLabel: string;
  onCancel: () => void;
}) {
  return (
    <div>
      <TopBar title="Syncing" />
      <div style={{ padding: '0 16px' }}>
        <Hero icon="sync" title="Syncing with Galaxy S23"
          subtitle="Keep both phones nearby and awake. This screen can go to the background." />

        <Card variant="metric" padding={20} style={{ textAlign: 'center' }}>
          <div style={{ font: 'var(--ov-weight-bold) var(--ov-display-sm-size)/var(--ov-display-sm-line) ' + SANS, color: OV, fontFeatureSettings: "'tnum'" }}>{pct}%</div>
          <div style={{ marginTop: 6, font: 'var(--ov-weight-medium) var(--ov-body-md-size)/1 ' + SANS, color: OVV }}>{phaseLabel}</div>
          <div style={{ marginTop: 16, height: 8, borderRadius: 999, background: 'var(--ov-outline-variant)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, right: 'auto', width: pct + '%', borderRadius: 999, background: ACCENT, transition: 'width 300ms ease' }} />
          </div>
        </Card>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 12 }}>
          {([['Sent', sent, 'upload'], ['Received', received, 'download'], ['Written', written, 'check_circle']] as const).map(([label, n, icon]) => (
            <Card key={label} variant="neutral" padding={14} style={{ textAlign: 'center' }}>
              <Icon name={icon} size={20} color={OVV} />
              <div style={{ marginTop: 6, font: 'var(--ov-weight-semibold) var(--ov-title-lg-size)/1 ' + SANS, color: OV, fontFeatureSettings: "'tnum'" }}>{n.toLocaleString()}</div>
              <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/1 ' + SANS, color: OVV, marginTop: 2 }}>{label}</div>
            </Card>
          ))}
        </div>
      </div>
      <Footer>
        <Button variant="outlined" fullWidth onClick={onCancel}>Cancel sync</Button>
      </Footer>
    </div>
  );
}

// ── Step 6: report ───────────────────────────────────────────────────────────

const REPORT_ROWS: [name: string, imported: number, duplicates: number][] = [
  ['Activity', 4210, 180],
  ['Heart', 8640, 512],
  ['Sleep', 96, 12],
  ['Body', 143, 20],
  ['Vitals', 271, 8],
  ['Nutrition', 512, 44],
];

function ReportStep({ onDone }: { onDone: () => void }) {
  const imported = REPORT_ROWS.reduce((s, r) => s + r[1], 0);
  const duplicates = REPORT_ROWS.reduce((s, r) => s + r[2], 0);
  return (
    <div>
      <TopBar title="Sync complete" />
      <div style={{ padding: '0 16px' }}>
        <div style={{ textAlign: 'center', padding: '8px 0 14px' }}>
          <AccentIconChip icon="task_alt" color="var(--ov-tertiary)" size={56} iconSize={30} />
          <div style={{ marginTop: 10, font: 'var(--ov-weight-semibold) var(--ov-headline-sm-size)/1.15 ' + SANS, color: OV }}>Merged {imported.toLocaleString()} records</div>
          <div style={{ marginTop: 4, font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1.35 ' + SANS, color: OVV }}>
            from Galaxy S23 into Health Connect
          </div>
        </div>

        <Card variant="neutral" padding={16}>
          <DetailRow label="Imported" value={imported.toLocaleString()} />
          <DetailRow label="Already had (skipped)" value={duplicates.toLocaleString()} />
          <DetailRow label="Not selected" value="0" />
          <DetailRow label="Unsupported" value="3" />
          <DetailRow label="Failed" value="0" />
        </Card>

        <SectionHeader text="BY DATA TYPE" style={{ marginTop: 8 }} />
        <Card variant="neutral" padding={16}>
          {REPORT_ROWS.map(([name, imp, dup], i) => (
            <div key={name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '10px 0', borderTop: i === 0 ? 'none' : '1px solid var(--ov-outline-variant)' }}>
              <span style={{ font: 'var(--ov-weight-medium) var(--ov-body-lg-size)/1 ' + SANS, color: OV }}>{name}</span>
              <span style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/1 ' + SANS, color: OVV, fontFeatureSettings: "'tnum'" }}>
                +{imp.toLocaleString()} · {dup} dup
              </span>
            </div>
          ))}
        </Card>

        <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
          <Button variant="outlined" fullWidth icon="content_copy">Copy report</Button>
          <Button variant="outlined" fullWidth icon="download">Save report</Button>
        </div>
      </div>
      <Footer>
        <Button variant="filled" fullWidth size="large" icon="done" onClick={onDone}>Done</Button>
      </Footer>
    </div>
  );
}

// ── Wizard host ──────────────────────────────────────────────────────────────

function DeviceSyncScreen({ nav }: ScreenProps) {
  const [step, setStep] = React.useState<Step>('role');
  const [range, setRange] = React.useState('1 year');
  const [types, setTypes] = React.useState(() => new Set(CATEGORIES.map((c) => c[0])));

  // Prototype transfer animation.
  const [pct, setPct] = React.useState(0);
  React.useEffect(() => {
    if (step !== 'progress') return;
    setPct(0);
    const id = setInterval(() => {
      setPct((p) => {
        if (p >= 100) { clearInterval(id); setTimeout(() => setStep('report'), 500); return 100; }
        return Math.min(100, p + 7);
      });
    }, 260);
    return () => clearInterval(id);
  }, [step]);

  const toggle = (k: string) => setTypes((prev) => {
    const next = new Set(prev);
    if (next.has(k)) next.delete(k); else next.add(k);
    return next;
  });
  const toggleAll = () => setTypes((prev) =>
    prev.size === CATEGORIES.length ? new Set<string>() : new Set(CATEGORIES.map((c) => c[0])));

  const phaseLabel =
    pct < 20 ? 'Handshake and dedup check' :
    pct < 85 ? 'Exchanging records' :
    pct < 100 ? 'Writing to Health Connect' : 'Building report';

  const sent = Math.round(13876 * pct / 100);
  const received = Math.round(14012 * pct / 100);
  const written = Math.round(13876 * Math.max(0, pct - 15) / 100);

  switch (step) {
    case 'host':
      return <HostStep onCancel={() => setStep('role')} onSimulateConnect={() => setStep('compare')} />;
    case 'guest':
      return <GuestStep onPick={() => setStep('compare')} onBack={() => setStep('role')} />;
    case 'compare':
      return <CompareStep code="428913" onMatch={() => setStep('range')} onDiffer={() => setStep('role')} />;
    case 'range':
      return <RangeStep range={range} onRange={setRange} onBack={() => setStep('role')} onNext={() => setStep('types')} />;
    case 'types':
      return <TypesStep selected={types} onToggle={toggle} onAll={toggleAll} onBack={() => setStep('range')} onSync={() => setStep('progress')} />;
    case 'progress':
      return <ProgressStep pct={pct} sent={sent} received={received} written={written} phaseLabel={phaseLabel} onCancel={() => setStep('types')} />;
    case 'report':
      return <ReportStep onDone={() => nav('settings')} />;
    case 'role':
    default:
      return <RoleStep onHost={() => setStep('host')} onGuest={() => setStep('guest')} onBack={() => nav('settings')} />;
  }
}

Object.assign(window, { DeviceSyncScreen });
