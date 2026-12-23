// BodyEnergyScreen — body energy, and the daily readiness card that lives on it.
// Composes TopBar, DateNavigator, Card, MetricLineChart, ReadinessBanner,
// DataConfidenceCard.
const { TopBar, DateNavigator, Card, MetricLineChart, ReadinessBanner, DataConfidenceCard } =
  window.OpenVitalsDesignSystem_626946;

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ font: 'var(--ov-weight-medium) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>{label}</div>
      <div style={{ font: 'var(--ov-weight-bold) var(--ov-title-lg-size)/var(--ov-title-lg-line) var(--ov-font-sans)', color: 'var(--ov-on-surface)' }}>{value}</div>
    </div>
  );
}

function ReadinessTile({ icon, color, label, value }: { icon: string; color: string; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: 12, borderRadius: 'var(--ov-radius-sm)',
      background: 'var(--ov-surface-container-high)' }}>
      <span className="material-symbols-outlined" style={{ fontSize: 22, color }} aria-hidden="true">{icon}</span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ font: 'var(--ov-weight-medium) var(--ov-label-sm-size)/var(--ov-label-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>{label}</div>
        <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface)' }}>{value}</div>
      </div>
      <span className="material-symbols-outlined" style={{ fontSize: 18, color: 'var(--ov-on-surface-variant)' }} aria-hidden="true">chevron_right</span>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ font: 'var(--ov-weight-semibold) var(--ov-label-md-size)/var(--ov-label-md-line) var(--ov-font-sans)', color: 'var(--ov-on-surface)' }}>{label}</div>
      <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>{value}</div>
    </div>
  );
}

function Guidance({ icon, color, label, value }: { icon: string; color: string; label: string; value: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
      <span style={{ width: 28, height: 28, flex: '0 0 auto', borderRadius: 'var(--ov-radius-full)', display: 'inline-flex', alignItems: 'center',
        justifyContent: 'center', background: `color-mix(in srgb, ${color} var(--ov-emphasis-wash), transparent)` }}>
        <span className="material-symbols-outlined" style={{ fontSize: 17, color }} aria-hidden="true">{icon}</span>
      </span>
      <Info label={label} value={value} />
    </div>
  );
}

function BodyEnergyScreen({ nav }: ScreenProps) {
  // The score picks its own colour: primary from 80, tertiary from 60, secondary from 40, error below.
  const accent = 'var(--ov-primary)';
  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Body energy" onBack={() => nav('dashboard')} />
      <div style={{ padding: '4px 16px' }}>
        <DateNavigator title="Today" subtitle="Sun 28 Jun" canGoForward={false}
          onPrevious={() => {}} onOpenCalendar={() => {}} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '8px 16px 0' }}>
        <Card padding={16}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="material-symbols-outlined" style={{ fontSize: 28, color: accent }} aria-hidden="true">battery_charging_full</span>
            <div style={{ flex: 1 }}>
              <div style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)' }}>Body energy</div>
              <div style={{ font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' }}>Estimated by OpenVitals</div>
            </div>
            <div style={{ font: 'var(--ov-weight-bold) var(--ov-headline-lg-size)/1 var(--ov-font-sans)', color: accent }}>83</div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', margin: '16px 0' }}>
            <Stat label="Start" value="81" />
            <Stat label="Charged" value="+2" />
            <Stat label="Drained" value="−0" />
          </div>
          <MetricLineChart data={[81, 81, 82, 82, 83, 83, 83, 84]} yTicks={[0, 50, 100]}
            accentColor={accent} height={172} label="Body energy today, from 81 to 84" />
        </Card>

        <ReadinessBanner score="65/100" confidence="Medium confidence · sleep data missing"
          headline="Train, but keep it controlled"
          body="Do moderate training today, but avoid maximal effort."
          explanation="Your signals suggest this mainly because hydration is 0% of today's goal and resting heart rate is 2 bpm below your usual baseline.">
          <ReadinessTile icon="fitness_center" color="var(--ov-metric-workout)" label="Training readiness" value="75/100" />
          <Info label="HRV status" value="Needs more HRV · HRV was not available for this day." />
          <Info label="Intensity minutes" value="Goal met · 244/150 moderate-equivalent min this week." />
          <Info label="Stress level" value="Low · 32/100 · Signals suggest low physiological stress." />
          <div style={{ height: 1, background: 'var(--ov-outline-variant)', opacity: 0.55 }} />
          <Guidance icon="directions_run" color="var(--ov-metric-heart)" label="Recommended" value="Zone 2 cardio, moderate strength, technique work, or an easy bike ride." />
          <Guidance icon="close" color="var(--ov-error)" label="Avoid" value="Max effort, HIIT, and very long sessions." />
          <Guidance icon="self_improvement" color="var(--ov-metric-mindfulness)" label="Alternative" value="If you feel tired, choose a 30 min easy walk or a mobility session." />
        </ReadinessBanner>

        <DataConfidenceCard level="low" coverage="Some timeline buckets have sparse Health Connect data"
          samples="Estimated where calibration is incomplete" accentColor={accent}
          warnings={['Charge and drain rates are approximate today']} />
      </div>
    </div>
  );
}

Object.assign(window, { BodyEnergyScreen });
