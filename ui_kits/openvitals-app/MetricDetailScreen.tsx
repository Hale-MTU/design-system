// MetricDetailScreen — the shape of every metric's own screen: range, period, chart,
// goal, statistics, entries. Shown for steps; the accent and the glyph are all that change.
const { TopBar, TimeRangeSelector, DateNavigator, Card, MetricBarChart, DailyGoalCard, SectionHeader, InsightStatCard, DataConfidenceCard } =
  window.OpenVitalsDesignSystem_626946;

function MetricDetailScreen({ nav }: ScreenProps) {
  const [range, setRange] = React.useState('Week');
  const accent = 'var(--ov-metric-steps)';
  const days = [6200, 8100, 7400, 9000, 12300, 5100, 10097];
  const entries: [day: string, value: string][] = [['Sun 28 Jun', '10,097'], ['Sat 27 Jun', '5,100'], ['Fri 26 Jun', '12,300']];
  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Steps" onBack={() => nav('dashboard')} actions={[{ icon: 'tune', label: 'Arrange sections' }]} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 16px 0' }}>
        <TimeRangeSelector value={range} onChange={setRange} />
        <DateNavigator title="This week" subtitle="Mon 22 Jun – Sun 28 Jun" onPrevious={() => {}} onOpenCalendar={() => {}}
          style={{ padding: '8px 0' }} />
        <Card padding={16}>
          <div style={{ font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)', marginBottom: 16 }}>Steps</div>
          <MetricBarChart data={days} labels={['22', '23', '24', '25', '26', '27', '28']}
            valueLabels={days.map((n) => n.toLocaleString('en'))}
            accentColor={accent} label="Steps, this week, 58,197" />
          <div style={{ marginTop: 12, font: 'var(--ov-weight-regular) var(--ov-body-sm-size)/var(--ov-body-sm-line) var(--ov-font-sans)',
            color: 'var(--ov-on-surface-variant)' }}>This week · 58,197 steps</div>
        </Card>
        <DailyGoalCard goal="8,000" unit="steps" icon="directions_walk" accentColor={accent}
          progress="4 of 7 tracked days met" balance="2,197 steps ahead" onDecrease={() => {}} onIncrease={() => {}} />
        <SectionHeader text="Statistics" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <InsightStatCard title="Goals met" value="4" unit="days" icon="check_circle" accentColor={accent} />
          <InsightStatCard title="Daily average" value="8,314" unit="steps" icon="show_chart" accentColor={accent} />
          <InsightStatCard title="Best day" value="12,300" unit="steps" icon="calendar_month" accentColor={accent} />
          <InsightStatCard title="Vs previous week" value="+6" unit="%" icon="trending_up" accentColor={accent} />
        </div>
        <DataConfidenceCard level="high" coverage="7 of 7 days tracked (100%)" samples="7 records"
          valueKind="Aggregated from Health Connect records" accentColor={accent} style={{ marginTop: 8 }} />
        <SectionHeader text="Entries" />
        {entries.map(([day, value]) => (
          <Card key={day} padding={16} style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ font: 'var(--ov-weight-regular) var(--ov-body-lg-size)/var(--ov-body-lg-line) var(--ov-font-sans)' }}>{day}</span>
            <span style={{ font: 'var(--ov-weight-semibold) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)' }}>{value} steps</span>
          </Card>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, { MetricDetailScreen });
