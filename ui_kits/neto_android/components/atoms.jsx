// Neto UI Kit — atoms & molecules.
// Uses tokens from ../../colors_and_type.css. No invented colors.

const T = {
  navy: '#3B495C', navy900: '#1F2732', navy800: '#2A3441',
  navy100: '#E6E9EE', navy200: '#CDD3DC', navy400: '#8290A2',
  navy500: '#607082', navy600: '#4C5B70',
  green: '#0AAE4D', green700: '#098A40', green100: '#E1F6E8', green400: '#5FD489',
  red: '#E23B3B', redBg: '#FDECEC',
  amber: '#F5A524', amberBg: '#FEF3DA',
  bg: '#F7F8FA', surface: '#FFFFFF', fg1: '#1F2732', fg2: '#4C5B70', fg3: '#8290A2',
};
const FONT = "'Inter', system-ui, -apple-system, sans-serif";
const MONO = "'JetBrains Mono', 'SF Mono', monospace";

// ──────────── Button ────────────
function Button({ children, variant = 'primary', size = 'md', full, onClick, icon }) {
  const sizes = {
    sm: { fs: 13, pad: '7px 12px', r: 8 },
    md: { fs: 14, pad: '11px 18px', r: 10 },
    lg: { fs: 16, pad: '14px 22px', r: 12 },
  }[size];
  const variants = {
    primary:   { bg: T.green,  fg: '#fff', br: 'transparent' },
    secondary: { bg: T.navy,   fg: '#fff', br: 'transparent' },
    outline:   { bg: 'transparent', fg: T.navy, br: T.navy200 },
    ghost:     { bg: 'transparent', fg: T.navy, br: 'transparent' },
    danger:    { bg: T.red,    fg: '#fff', br: 'transparent' },
  }[variant];
  return (
    <button onClick={onClick} style={{
      font: `600 ${sizes.fs}px ${FONT}`, padding: sizes.pad, borderRadius: sizes.r,
      border: `1.5px solid ${variants.br}`, background: variants.bg, color: variants.fg,
      cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      gap: 8, width: full ? '100%' : 'auto', transition: 'all 120ms cubic-bezier(.2,.8,.2,1)',
    }}>
      {icon}
      {children}
    </button>
  );
}

// ──────────── Badge ────────────
function Badge({ children, tone = 'profit', dot = true }) {
  const tones = {
    profit:  { bg: T.green100, fg: T.green700 },
    loss:    { bg: T.redBg,    fg: '#B9241F' },
    warn:    { bg: T.amberBg,  fg: '#8F5C0A' },
    neutral: { bg: T.navy100,  fg: T.navy },
  }[tone];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, padding: '4px 10px',
      borderRadius: 9999, fontSize: 12, fontWeight: 600, fontFamily: FONT,
      background: tones.bg, color: tones.fg,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: 99, background: 'currentColor' }} />}
      {children}
    </span>
  );
}

// ──────────── Amount (tabular mono) ────────────
function Amount({ value, currency = '$', sign = 'auto', size = 28, weight = 700, color }) {
  const n = typeof value === 'number' ? value : parseFloat(value);
  const showSign = sign === 'always' || (sign === 'auto' && n !== 0);
  const s = n > 0 ? '+' : n < 0 ? '−' : '';
  const c = color || (n > 0 ? T.green : n < 0 ? T.red : T.fg1);
  const formatted = Math.abs(n).toLocaleString('es-AR', { maximumFractionDigits: 0 });
  return (
    <span style={{
      fontFamily: MONO, fontVariantNumeric: 'tabular-nums',
      fontSize: size, fontWeight: weight, letterSpacing: '-0.02em', color: c,
    }}>
      {showSign ? s : ''}{currency}{formatted}
    </span>
  );
}

// ──────────── Stat tile ────────────
function StatTile({ label, value, delta, sub, accent }) {
  return (
    <div style={{
      background: T.surface, border: `1px solid ${T.navy100}`, borderRadius: 10,
      padding: 16, boxShadow: '0 1px 3px rgba(20,25,34,0.08)', fontFamily: FONT,
    }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: T.fg3, textTransform: 'uppercase', letterSpacing: '.08em' }}>{label}</div>
      <div style={{ marginTop: 8, color: accent || T.fg1, fontFamily: MONO, fontVariantNumeric: 'tabular-nums', fontWeight: 700, fontSize: 26, letterSpacing: '-0.02em' }}>
        {value}
      </div>
      {delta && <div style={{ fontSize: 12, fontFamily: MONO, color: T.green, fontWeight: 600, marginTop: 4 }}>{delta}</div>}
      {sub && <div style={{ fontSize: 12, color: T.fg3, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

// ──────────── Row (list item) ────────────
function Row({ label, value, emphasize, isTotal }) {
  return (
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '10px 0', borderTop: isTotal ? `1px solid ${T.navy100}` : 'none',
      marginTop: isTotal ? 6 : 0, paddingTop: isTotal ? 14 : 10,
    }}>
      <span style={{ fontSize: 14, color: isTotal ? T.fg1 : T.fg2, fontWeight: isTotal ? 600 : 500, fontFamily: FONT }}>{label}</span>
      <span style={{ fontFamily: MONO, fontVariantNumeric: 'tabular-nums', fontSize: isTotal ? 16 : 14, fontWeight: isTotal ? 700 : 500, color: emphasize || T.fg1 }}>
        {value}
      </span>
    </div>
  );
}

// ──────────── Platform dot ────────────
function PlatformDot({ name = 'Uber', size = 28 }) {
  const c = { Uber: '#000', Cabify: '#6B1FB1', DiDi: '#FF7A00' }[name] || T.navy;
  return (
    <div style={{
      width: size, height: size, borderRadius: 9999, background: c, color: '#fff',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: FONT, fontWeight: 700, fontSize: size * 0.42,
    }}>{name[0]}</div>
  );
}

// ──────────── Chip group ────────────
function ChipGroup({ options, value, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {options.map(o => {
        const on = o === value;
        return (
          <button key={o} onClick={() => onChange(o)} style={{
            padding: '6px 14px', borderRadius: 9999, fontSize: 13, fontWeight: 600,
            fontFamily: FONT, cursor: 'pointer',
            background: on ? T.navy : '#fff', color: on ? '#fff' : T.fg1,
            border: `1px solid ${on ? T.navy : T.navy200}`,
          }}>{o}</button>
        );
      })}
    </div>
  );
}

// ──────────── Toggle ────────────
function Toggle({ on, onChange, label }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontFamily: FONT }}>
      <div onClick={() => onChange(!on)} style={{
        width: 40, height: 22, borderRadius: 9999, position: 'relative',
        background: on ? T.green : T.navy200, transition: '200ms',
      }}>
        <div style={{
          position: 'absolute', top: 2, left: on ? 20 : 2,
          width: 18, height: 18, borderRadius: '50%', background: '#fff',
          boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: '200ms',
        }} />
      </div>
      <span style={{ fontSize: 14, color: T.fg1 }}>{label}</span>
    </label>
  );
}

// ──────────── Bottom nav (app) ────────────
function BottomNav({ active, onChange }) {
  const items = [
    { id: 'home', label: 'Hoy', icon: 'trending-up' },
    { id: 'trips', label: 'Viajes', icon: 'list' },
    { id: 'stats', label: 'Análisis', icon: 'bar-chart-3' },
    { id: 'settings', label: 'Ajustes', icon: 'settings' },
  ];
  return (
    <div style={{
      background: '#fff', borderTop: `1px solid ${T.navy100}`,
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', padding: '8px 4px 6px',
    }}>
      {items.map(it => {
        const on = it.id === active;
        return (
          <button key={it.id} onClick={() => onChange(it.id)} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            padding: '6px 0', background: 'transparent', border: 0, cursor: 'pointer',
            color: on ? T.green : T.fg3,
          }}>
            <i data-lucide={it.icon} style={{ width: 22, height: 22, strokeWidth: 1.75 }}></i>
            <span style={{ fontSize: 11, fontWeight: on ? 600 : 500, fontFamily: FONT }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ──────────── Shift header (navy band) ────────────
function ShiftHeader({ running, onToggle, elapsed = '03:42' }) {
  return (
    <div style={{
      background: T.navy, color: '#fff', padding: '18px 20px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: FONT,
    }}>
      <div>
        <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', opacity: .6 }}>
          {running ? 'Turno activo' : 'Turno pausado'}
        </div>
        <div style={{ fontFamily: MONO, fontVariantNumeric: 'tabular-nums', fontSize: 24, fontWeight: 700, marginTop: 4, letterSpacing: '-0.02em' }}>{elapsed}</div>
      </div>
      <button onClick={onToggle} style={{
        background: running ? 'rgba(255,255,255,.1)' : T.green, color: '#fff',
        border: 0, borderRadius: 9999, padding: '10px 18px', fontSize: 13, fontWeight: 600,
        fontFamily: FONT, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        <i data-lucide={running ? 'pause' : 'play'} style={{ width: 14, height: 14 }}></i>
        {running ? 'Pausar' : 'Empezar'}
      </button>
    </div>
  );
}

Object.assign(window, { Button, Badge, Amount, StatTile, Row, PlatformDot, ChipGroup, Toggle, BottomNav, ShiftHeader, NETO_T: T, NETO_FONT: FONT, NETO_MONO: MONO });
