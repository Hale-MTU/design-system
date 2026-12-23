// BeverageScreen — hydration logging. One card holds the day's total, the catalogue and
// the button. Composes TopBar, Card, Button, IconButton, AccentIconChip, TextField.
const { TopBar, Card, Button, IconButton, AccentIconChip, TextField } = window.OpenVitalsDesignSystem_626946;

const FREQUENT: [name: string, amount: string, detail: string, litres: number][] = [
  ['Still water', '250 ml', 'Liquid only', 0.25],
  ['Green tea', '240 ml', 'Nutrients: 6', 0.24],
];
const DRINK_GROUPS: [name: string, count: number][] = [['Coffees', 87], ['Energy drinks', 91], ['Teas', 15], ['Chocolate drinks', 3]];

function BeverageScreen({ nav }: ScreenProps) {
  const [total, setTotal] = React.useState(0.7);
  const [query, setQuery] = React.useState('');
  const goal = 2;
  const title = { font: 'var(--ov-weight-medium) var(--ov-title-md-size)/var(--ov-title-md-line) var(--ov-font-sans)', color: 'var(--ov-on-surface)' };
  const body = { font: 'var(--ov-weight-regular) var(--ov-body-md-size)/var(--ov-body-md-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' };
  const heading = { font: 'var(--ov-weight-medium) var(--ov-title-sm-size)/var(--ov-title-sm-line) var(--ov-font-sans)', color: 'var(--ov-on-surface-variant)' };
  const row = { width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: 12, boxSizing: 'border-box' as const,
    textAlign: 'left' as const, borderRadius: 'var(--ov-radius-sm)', cursor: 'pointer' };

  return (
    <div style={{ paddingBottom: 32 }}>
      <TopBar title="Beverage entry" onBack={() => nav('dashboard')} />
      <div style={{ padding: '8px 16px 0' }}>
        <Card padding={16} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <AccentIconChip icon="local_drink" color="var(--ov-metric-hydration)" size={40} />
            <div>
              <div style={title}>Log beverage</div>
              <div style={body}>Saved directly to Health Connect</div>
            </div>
          </div>

          <div style={{ background: 'var(--ov-surface-container-high)', borderRadius: 'var(--ov-radius-sm)', padding: 12 }}>
            <div style={{ ...title, textAlign: 'right', fontFeatureSettings: "'tnum'" }}>{total.toFixed(2)} L / {goal.toFixed(2)} L</div>
            <div style={{ marginTop: 16, height: 4, borderRadius: 'var(--ov-radius-full)', background: 'var(--ov-surface-container-highest)', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${Math.min(1, total / goal) * 100}%`, background: 'var(--ov-metric-hydration)' }} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={heading}>Drink catalog</span>
            <IconButton icon="edit" label="Edit drinks" />
          </div>
          <TextField value={query} onChange={setQuery} placeholder="Search drinks" />

          <div style={{ ...heading, marginTop: 8 }}>Frequently consumed</div>
          {FREQUENT.map(([name, amount, detail, litres]) => (
            <button key={name} type="button" onClick={() => setTotal((t) => Math.round((t + litres) * 100) / 100)}
              style={{ ...row, background: 'var(--ov-surface)', border: '1px solid var(--ov-outline-variant)' }}>
              <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 24, color: 'var(--ov-metric-hydration)' }}>local_drink</span>
              <span>
                <span style={{ ...title, display: 'block' }}>{name}</span>
                <span style={{ ...body, display: 'block' }}>{amount}</span>
                <span style={{ ...body, display: 'block', color: 'var(--ov-on-surface)' }}>{detail}</span>
              </span>
            </button>
          ))}

          {DRINK_GROUPS.map(([name, n]) => (
            <button key={name} type="button" aria-expanded={false}
              style={{ ...row, justifyContent: 'space-between', background: 'var(--ov-surface-container-high)', border: '1px solid var(--ov-outline-variant)' }}>
              <span>
                <span style={{ ...title, display: 'block' }}>{name}</span>
                <span style={{ ...body, display: 'block' }}>{n} drinks</span>
              </span>
              <span className="material-symbols-outlined" aria-hidden="true" style={{ fontSize: 24, color: 'var(--ov-on-surface)' }}>expand_more</span>
            </button>
          ))}

          <Button variant="filled" icon="add" fullWidth size="large" style={{ marginTop: 8 }}>New drink</Button>
        </Card>
      </div>
    </div>
  );
}

Object.assign(window, { BeverageScreen });
