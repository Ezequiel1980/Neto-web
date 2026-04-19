// Composed screens for the Neto app (inside the Android frame).

const ST = window.NETO_T;
const SFONT = window.NETO_FONT;
const SMONO = window.NETO_MONO;

// ──────────── Dashboard (Hoy) ────────────
function DashboardScreen({ shiftRunning, onToggleShift, onSimulateRequest }) {
  return (
    <div style={{ background: ST.bg, minHeight: '100%', fontFamily: SFONT }}>
      <window.ShiftHeader running={shiftRunning} onToggle={onToggleShift} elapsed="03:42" />

      <div style={{ padding: 16 }}>
        {/* Hero net */}
        <div style={{
          background: '#fff', borderRadius: 14, padding: 20,
          boxShadow: '0 1px 3px rgba(20,25,34,.08)', border: `1px solid ${ST.navy100}`,
        }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: ST.fg3, textTransform: 'uppercase', letterSpacing: '.08em' }}>
            Neto de hoy
          </div>
          <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: SMONO, fontVariantNumeric: 'tabular-nums', fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em', color: ST.green }}>
              +$4.820
            </span>
            <span style={{ fontFamily: SMONO, fontSize: 13, fontWeight: 600, color: ST.green }}>↑ 18%</span>
          </div>
          <div style={{ fontSize: 13, color: ST.fg2, marginTop: 2 }}>vs. promedio de martes · objetivo $6.500</div>
          {/* progress */}
          <div style={{ marginTop: 14, height: 6, borderRadius: 99, background: ST.navy100, overflow: 'hidden' }}>
            <div style={{ width: '74%', height: '100%', background: ST.green, borderRadius: 99 }} />
          </div>
          <div style={{ marginTop: 6, fontSize: 11, color: ST.fg3, fontFamily: SMONO, display: 'flex', justifyContent: 'space-between' }}>
            <span>74% del objetivo</span><span>$1.680 para llegar</span>
          </div>
        </div>

        {/* Stat tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <window.StatTile label="Por hora" value="$612" sub="Objetivo $650/h" />
          <window.StatTile label="Aceptación" value="64%" sub="14 de 22 viajes" />
          <window.StatTile label="Combustible" value="$890" sub="12.2 L · $73/L" />
          <window.StatTile label="Mejor viaje" value="+$840" sub="10:42 · 14 km" accent={ST.green} />
        </div>

        {/* Simulate */}
        <button onClick={onSimulateRequest} style={{
          marginTop: 16, width: '100%', padding: '14px 16px', borderRadius: 12,
          background: ST.navy, color: '#fff', border: 0, cursor: 'pointer',
          font: `600 14px ${SFONT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <i data-lucide="play" style={{ width: 16, height: 16 }}></i>
          Simular solicitud de Uber
        </button>
        <div style={{ fontSize: 11, color: ST.fg3, textAlign: 'center', marginTop: 8 }}>
          Demo · en producción Neto detecta la solicitud automáticamente.
        </div>
      </div>
    </div>
  );
}

// ──────────── Trips list ────────────
function TripsScreen() {
  const trips = [
    { platform: 'Uber',   time: '14:22', net: 640, km: 12.4, verdict: 'profit' },
    { platform: 'Cabify', time: '13:58', net: 180, km: 4.8,  verdict: 'marginal' },
    { platform: 'Uber',   time: '13:14', net: 840, km: 15.2, verdict: 'profit' },
    { platform: 'DiDi',   time: '12:40', net: -80, km: 3.1,  verdict: 'loss' },
    { platform: 'Uber',   time: '12:05', net: 420, km: 8.8,  verdict: 'profit' },
    { platform: 'Uber',   time: '11:28', net: 290, km: 6.2,  verdict: 'profit' },
  ];
  return (
    <div style={{ background: ST.bg, minHeight: '100%', padding: 16, fontFamily: SFONT }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 700, color: ST.fg1, letterSpacing: '-0.02em' }}>Viajes de hoy</h2>
        <span style={{ fontSize: 13, color: ST.fg3, fontFamily: SMONO }}>{trips.length} viajes</span>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${ST.navy100}`, overflow: 'hidden' }}>
        {trips.map((t, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
            borderTop: i === 0 ? 'none' : `1px solid ${ST.navy100}`,
          }}>
            <window.PlatformDot name={t.platform} size={32} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: ST.fg1 }}>{t.platform}</div>
              <div style={{ fontSize: 12, color: ST.fg3, fontFamily: SMONO }}>{t.time} · {t.km} km</div>
            </div>
            <window.Amount value={t.net} size={16} weight={700} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ──────────── Settings ────────────
function SettingsScreen() {
  const [overlay, setOverlay] = React.useState(true);
  const [sound, setSound] = React.useState(false);
  return (
    <div style={{ background: ST.bg, minHeight: '100%', padding: 16, fontFamily: SFONT }}>
      <h2 style={{ margin: '0 0 16px', fontSize: 22, fontWeight: 700, color: ST.fg1, letterSpacing: '-0.02em' }}>Ajustes</h2>

      <Section title="Vehículo">
        <SetRow label="Modelo" value="Toyota Corolla 2019" />
        <SetRow label="Consumo" value="14.2 km/L" />
        <SetRow label="Desgaste estimado" value="$8 / km" />
      </Section>

      <Section title="Objetivos">
        <SetRow label="Por hora" value="$650" />
        <SetRow label="Diario" value="$6.500" />
      </Section>

      <Section title="Comportamiento">
        <SetToggle label="Mostrar overlay al recibir solicitud" on={overlay} onChange={setOverlay} />
        <SetToggle label="Sonido al marcar pérdida" on={sound} onChange={setSound} />
      </Section>

      <Section title="Plataformas">
        <SetRow label="Uber" value="Comisión 25%" leading={<window.PlatformDot name="Uber" size={24} />} />
        <SetRow label="Cabify" value="Comisión 22%" leading={<window.PlatformDot name="Cabify" size={24} />} />
        <SetRow label="DiDi" value="Comisión 20%" leading={<window.PlatformDot name="DiDi" size={24} />} />
      </Section>
    </div>
  );
}
function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 11, fontWeight: 700, color: ST.fg3, textTransform: 'uppercase', letterSpacing: '.08em', padding: '0 4px 8px' }}>{title}</div>
      <div style={{ background: '#fff', borderRadius: 12, border: `1px solid ${ST.navy100}`, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}
function SetRow({ label, value, leading }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderTop: `1px solid ${ST.navy100}`, fontFamily: SFONT }}>
      {leading}
      <div style={{ flex: 1, fontSize: 14, color: ST.fg1 }}>{label}</div>
      <div style={{ fontSize: 13, color: ST.fg2, fontFamily: SMONO }}>{value}</div>
      <i data-lucide="chevron-right" style={{ width: 16, height: 16, color: ST.fg3 }}></i>
    </div>
  );
}
function SetToggle({ label, on, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', padding: '12px 14px', borderTop: `1px solid ${ST.navy100}` }}>
      <div style={{ flex: 1, fontSize: 14, color: ST.fg1 }}>{label}</div>
      <window.Toggle on={on} onChange={onChange} />
    </div>
  );
}

// ──────────── Trip breakdown (bottom sheet post-accept) ────────────
function TripBreakdownSheet({ request, onClose }) {
  return (
    <div style={{
      width: 380, background: '#fff', borderRadius: 20, padding: 22,
      fontFamily: SFONT, boxShadow: '0 12px 32px rgba(20,25,34,.18)',
    }}>
      <div style={{ width: 40, height: 4, borderRadius: 2, background: ST.navy200, margin: '-6px auto 14px' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <window.PlatformDot name={request.platform} size={28} />
        <div>
          <div style={{ fontSize: 11, fontWeight: 600, color: ST.fg3, textTransform: 'uppercase', letterSpacing: '.08em' }}>Desglose</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: ST.fg1, letterSpacing: '-0.02em' }}>{request.platform} · {request.distanceKm} km</div>
        </div>
      </div>
      <div style={{ marginTop: 16 }}>
        <window.Row label="Tarifa base" value={`$${request.fare}`} />
        <window.Row label={`Comisión (${Math.round(request.commission/request.fare*100)}%)`} value={`−$${request.commission}`} emphasize={ST.red} />
        <window.Row label={`Combustible (${(request.distanceKm/14.2).toFixed(1)} L)`} value={`−$${request.fuel}`} emphasize={ST.red} />
        <window.Row label="Desgaste / km" value={`−$${request.wear}`} emphasize={ST.red} />
        <window.Row label="Neto" value={`+$${request.net}`} emphasize={ST.green} isTotal />
      </div>
      <div style={{ marginTop: 18 }}>
        <window.Button variant="primary" full onClick={onClose}>Entendido</window.Button>
      </div>
    </div>
  );
}

Object.assign(window, { DashboardScreen, TripsScreen, SettingsScreen, TripBreakdownSheet });
