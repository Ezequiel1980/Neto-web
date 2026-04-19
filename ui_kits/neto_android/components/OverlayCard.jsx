// Neto UI Kit — the signature surface: the floating overlay card.
// This is what the driver sees on top of Uber/Cabify/DiDi.

const OT = window.NETO_T;
const OFONT = window.NETO_FONT;
const OMONO = window.NETO_MONO;

function OverlayCard({ request, onAccept, onReject }) {
  const { platform, fare, distanceKm, durationMin, surge, net, netPerHour, verdict, commission, fuel, wear } = request;
  const isProfit = net > 0;
  const verdictLabel = verdict === 'profit' ? 'Rentable' : verdict === 'marginal' ? 'Marginal' : 'Pérdida';
  const verdictColor = verdict === 'profit' ? '#5FD489' : verdict === 'marginal' ? '#F5C265' : '#FF6B6B';

  return (
    <div style={{
      width: 340, background: 'rgba(31,39,50,0.94)', borderRadius: 14, padding: 18,
      border: '1px solid rgba(255,255,255,0.08)', color: '#fff', fontFamily: OFONT,
      boxShadow: '0 8px 24px rgba(0,0,0,0.35), 0 2px 6px rgba(0,0,0,0.25)',
      backdropFilter: 'blur(8px)',
    }}>
      {/* handle */}
      <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,.2)', margin: '-4px auto 10px' }} />

      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <window.PlatformDot name={platform} size={22} />
          <span style={{ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', fontWeight: 600, color: 'rgba(255,255,255,.55)' }}>
            Neto · sobre {platform}
          </span>
        </div>
        <span style={{ fontSize: 11, letterSpacing: '.06em', textTransform: 'uppercase', fontWeight: 700, color: verdictColor }}>
          {verdictLabel}
        </span>
      </div>

      {/* hero amount */}
      <div style={{
        fontFamily: OMONO, fontVariantNumeric: 'tabular-nums',
        fontSize: 44, fontWeight: 800, letterSpacing: '-0.03em',
        color: verdictColor, lineHeight: 1.05, marginTop: 4,
      }}>
        {net > 0 ? '+' : net < 0 ? '−' : ''}${Math.abs(net).toLocaleString('es-AR')}
      </div>
      <div style={{ fontSize: 13, color: 'rgba(255,255,255,.7)', marginTop: 2 }}>
        Neto estimado · ${netPerHour}/h
      </div>

      {/* trip metadata */}
      <div style={{
        display: 'flex', gap: 16, marginTop: 14, paddingTop: 14,
        borderTop: '1px solid rgba(255,255,255,.08)',
        fontSize: 12, fontFamily: OMONO, color: 'rgba(255,255,255,.75)',
      }}>
        <span>{distanceKm} km</span>
        <span>·</span>
        <span>{durationMin} min</span>
        {surge > 1 && <>
          <span>·</span>
          <span style={{ color: '#F5C265' }}>surge x{surge}</span>
        </>}
      </div>

      {/* mini breakdown */}
      <div style={{ marginTop: 10, fontSize: 11, color: 'rgba(255,255,255,.55)', fontFamily: OMONO, display: 'flex', justifyContent: 'space-between' }}>
        <span>Tarifa ${fare}</span>
        <span>− ${commission} com.</span>
        <span>− ${fuel} comb.</span>
        <span>− ${wear} desgaste</span>
      </div>

      {/* buttons */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button onClick={onReject} style={{
          flex: 1, padding: 11, borderRadius: 10, border: 0, cursor: 'pointer',
          background: 'rgba(255,255,255,.08)', color: '#fff', font: `600 14px ${OFONT}`,
        }}>Rechazar</button>
        <button onClick={onAccept} style={{
          flex: 1.4, padding: 11, borderRadius: 10, border: 0, cursor: 'pointer',
          background: isProfit ? '#0AAE4D' : '#4C5B70', color: '#fff', font: `600 14px ${OFONT}`,
        }}>Aceptar</button>
      </div>
    </div>
  );
}

window.OverlayCard = OverlayCard;
