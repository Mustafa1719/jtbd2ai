import type { YZRow } from '../lib/claude'

interface Props {
  rows: YZRow[]
}

const PLOT_W = 560
const PLOT_H = 400
const PL = 52   // padding left
const PB = 44   // padding bottom
const PT = 24   // padding top
const PR = 20   // padding right

const IW = PLOT_W - PL - PR   // inner width
const IH = PLOT_H - PT - PB   // inner height

// Veri koordinatı (1-10) → SVG koordinatı
function sx(v: number) { return PL + ((v - 1) / 9) * IW }
function sy(v: number) { return PT + IH - ((v - 1) / 9) * IH } // y ters

// Polygon noktaları üretici
function pts(coords: Array<[number, number]>) {
  return coords.map(([x, y]) => `${sx(x)},${sy(y)}`).join(' ')
}

const ZONE_COLORS = {
  Underserved: '#F87171',
  'Appropriately Served': '#FCD34D',
  Overserved: '#34D399',
} as const

/*
  Bölge sınırları (Fırsat Skoru formülünden türetildi):
  Fırsat Skoru = Önem + (10 − Memnuniyet)

  Underserved      : Fırsat ≥ 15  →  Memnuniyet ≤ Önem − 5  (çizgi: y = x − 5)
  Appropriately    : Fırsat 10-14 →  bant
  Overserved       : Fırsat < 10  →  Memnuniyet > Önem       (çizgi: y = x)
*/

export function FirsatMatrisi({ rows }: Props) {
  const ticks = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

  return (
    <div>
      <h3 style={{
        fontSize: '24px', fontWeight: 800, color: '#ffffff',
        letterSpacing: '-0.5px', marginBottom: '4px', marginTop: 0,
      }}>
        Fırsat Matrisi
        <span style={{ fontSize: '14px', fontWeight: 400, color: 'rgba(255,255,255,0.35)', marginLeft: '10px' }}>
          (Opportunity Map)
        </span>
      </h3>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', marginBottom: '24px', marginTop: 0 }}>
        X = Önem (Importance) · Y = Memnuniyet (Satisfaction) · Boyut = Öncelik Skoru
      </p>

      <div style={{
        background: 'rgba(255,255,255,0.025)',
        border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: '16px', padding: '24px',
        overflowX: 'auto',
      }}>
        <svg width={PLOT_W} height={PLOT_H} style={{ display: 'block', maxWidth: '100%' }}>

          {/* ── Bölge arka planları (diagonal) ── */}

          {/* Fazla Hizmet Verilen — Memnuniyet > Önem (y > x) → sol üst üçgen */}
          <polygon
            points={pts([[1,1],[1,10],[10,10]])}
            fill="rgba(52,211,153,0.09)"
          />

          {/* Uygun Hizmet Verilen — bant */}
          <polygon
            points={pts([[1,1],[10,10],[10,5],[6,1]])}
            fill="rgba(252,211,77,0.09)"
          />

          {/* Yetersiz Hizmet Verilen — Memnuniyet ≤ Önem−5 → sağ alt üçgen */}
          <polygon
            points={pts([[6,1],[10,1],[10,5]])}
            fill="rgba(248,113,113,0.13)"
          />

          {/* ── Bölge sınır çizgileri ── */}

          {/* Üst sınır: y = x  (Overserved / Appropriately Served) */}
          <line
            x1={sx(1)} y1={sy(1)} x2={sx(10)} y2={sy(10)}
            stroke="rgba(52,211,153,0.35)" strokeWidth="1.5" strokeDasharray="5 3"
          />

          {/* Alt sınır: y = x − 5  (Appropriately / Underserved), x ∈ [6,10] */}
          <line
            x1={sx(6)} y1={sy(1)} x2={sx(10)} y2={sy(5)}
            stroke="rgba(248,113,113,0.35)" strokeWidth="1.5" strokeDasharray="5 3"
          />

          {/* ── Grid çizgileri ── */}
          {ticks.map(v => (
            <g key={v}>
              <line x1={sx(v)} y1={PT} x2={sx(v)} y2={PT + IH}
                stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <line x1={PL} y1={sy(v)} x2={PL + IW} y2={sy(v)}
                stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
              <text x={sx(v)} y={PT + IH + 16}
                fill="rgba(255,255,255,0.3)" fontSize="10" textAnchor="middle">
                {v}
              </text>
              <text x={PL - 8} y={sy(v) + 4}
                fill="rgba(255,255,255,0.3)" fontSize="10" textAnchor="end">
                {v}
              </text>
            </g>
          ))}

          {/* ── Eksenler ── */}
          <line x1={PL} y1={PT + IH} x2={PL + IW} y2={PT + IH}
            stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <line x1={PL} y1={PT} x2={PL} y2={PT + IH}
            stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

          {/* ── Eksen başlıkları ── */}
          <text
            x={PL + IW / 2} y={PLOT_H - 2}
            fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle" fontWeight="700"
          >
            ÖNEM (Importance)
          </text>
          <text
            x={12} y={PT + IH / 2}
            fill="rgba(255,255,255,0.45)" fontSize="11" textAnchor="middle" fontWeight="700"
            transform={`rotate(-90, 12, ${PT + IH / 2})`}
          >
            MEMNUNİYET (Satisfaction)
          </text>

          {/* ── Bölge etiketleri ── */}
          <text x={sx(2)} y={sy(8.5)}
            fill="rgba(52,211,153,0.75)" fontSize="11" fontWeight="700">
            Fazla Hizmet Verilen
          </text>
          <text x={sx(2)} y={sy(8.5) + 14}
            fill="rgba(52,211,153,0.45)" fontSize="10">
            (Overserved)
          </text>

          <text x={sx(3.5)} y={sy(3.5)}
            fill="rgba(252,211,77,0.75)" fontSize="11" fontWeight="700">
            Uygun Hizmet Verilen
          </text>
          <text x={sx(3.5)} y={sy(3.5) + 14}
            fill="rgba(252,211,77,0.45)" fontSize="10">
            (Appropriately Served)
          </text>

          <text x={sx(7.2)} y={sy(1.5)}
            fill="rgba(248,113,113,0.75)" fontSize="11" fontWeight="700">
            Yetersiz Hizmet
          </text>
          <text x={sx(7.2)} y={sy(1.5) + 14}
            fill="rgba(248,113,113,0.45)" fontSize="10">
            (Underserved)
          </text>

          {/* ── Veri noktaları ── */}
          {rows.map((row, i) => {
            const cx = sx(row.onem)
            const cy = sy(row.mevcut_memnuniyet)
            const r = Math.max(3, Math.min(9, 3 + row.oncelik_skoru * 0.45))
            const color = ZONE_COLORS[row.firsat_zonu] ?? '#818CF8'
            const isKucuk = row.is_seviyesi === 'KUCUK'
            const isUnderserved = row.firsat_zonu === 'Underserved'

            return (
              <g key={i}>
                {isKucuk ? (
                  <rect
                    x={cx - r * 0.75} y={cy - r * 0.75}
                    width={r * 1.5} height={r * 1.5}
                    fill={`${color}80`} stroke={color} strokeWidth="1" opacity={0.75}
                  />
                ) : (
                  <circle
                    cx={cx} cy={cy} r={r}
                    fill={`${color}BB`} stroke={color} strokeWidth="1.5"
                  />
                )}
                {/* Yüksek öncelikli Underserved orta işlerin etiketi */}
                {isUnderserved && row.oncelik_skoru >= 8 && !isKucuk && (
                  <text x={cx + r + 4} y={cy + 4}
                    fill={color} fontSize="9"
                    style={{ pointerEvents: 'none' }}>
                    {row.is_adi.length > 22 ? row.is_adi.slice(0, 20) + '…' : row.is_adi}
                  </text>
                )}
              </g>
            )
          })}
        </svg>

        {/* Renk açıklaması */}
        <div style={{ display: 'flex', gap: '20px', marginTop: '14px', flexWrap: 'wrap' }}>
          {(['Underserved', 'Appropriately Served', 'Overserved'] as const).map(zone => {
            const tr = zone === 'Underserved' ? 'Yetersiz Hizmet Verilen'
              : zone === 'Appropriately Served' ? 'Uygun Hizmet Verilen'
              : 'Fazla Hizmet Verilen'
            const count = rows.filter(r => r.firsat_zonu === zone).length
            return (
              <div key={zone} style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: ZONE_COLORS[zone], flexShrink: 0,
                }} />
                <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)' }}>
                  {tr} ({count})
                </span>
              </div>
            )
          })}
          <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
            <div style={{ width: '10px', height: '10px', background: 'rgba(255,255,255,0.3)', flexShrink: 0 }} />
            <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)' }}>Kare = Küçük İş · Boyut = Öncelik Skoru</span>
          </div>
        </div>
      </div>

      {/* ── Kavram Tanımları ── */}
      <ZoneDefinitions rows={rows} />
    </div>
  )
}

function ZoneDefinitions({ rows }: { rows: YZRow[] }) {
  const underCount = rows.filter(r => r.firsat_zonu === 'Underserved').length
  const appCount = rows.filter(r => r.firsat_zonu === 'Appropriately Served').length
  const overCount = rows.filter(r => r.firsat_zonu === 'Overserved').length

  const definitions = [
    {
      zone: 'Yetersiz Hizmet Verilen' as const,
      en: 'Underserved',
      color: '#F87171',
      bg: 'rgba(248,113,113,0.08)',
      border: 'rgba(248,113,113,0.2)',
      count: underCount,
      formula: 'Fırsat Skoru ≥ 15',
      desc: 'Bu işler çalışanlar için kritik önemde ama mevcut çözümler yetersiz. YZ yatırımının en yüksek getiri sağlayacağı alan. Zaman ve maliyet tasarrufunun etkisi en büyük burada hissedilir.',
      action: 'Öncelikli hedef — bugün başla',
    },
    {
      zone: 'Uygun Hizmet Verilen' as const,
      en: 'Appropriately Served',
      color: '#FCD34D',
      bg: 'rgba(252,211,77,0.07)',
      border: 'rgba(252,211,77,0.2)',
      count: appCount,
      formula: 'Fırsat Skoru 10-14',
      desc: 'Önem ve mevcut çözüm kalitesi dengeli. YZ ile iyileştirme yapılabilir ancak acil değil. Kapasite açıldıkça bu grubu ele al; mevcut süreci bozmamaya dikkat et.',
      action: 'Orta vadeli plan — strateji gerektirir',
    },
    {
      zone: 'Fazla Hizmet Verilen' as const,
      en: 'Overserved',
      color: '#34D399',
      bg: 'rgba(52,211,153,0.07)',
      border: 'rgba(52,211,153,0.2)',
      count: overCount,
      formula: 'Fırsat Skoru < 10',
      desc: 'Mevcut çözüm zaten mükemmel veya iş düşük önemli. YZ yatırımı anlamsız — kaynakları buraya harcamak değer yaratmaz, aksine gereksiz karmaşıklık ekler.',
      action: 'Yatırım yapma — mevcut çözüm yeterli',
    },
  ]

  return (
    <div style={{ marginTop: '32px' }}>
      <p style={{
        fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
        marginBottom: '16px', marginTop: 0,
      }}>
        Bölge Tanımları
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {definitions.map(d => (
          <div key={d.zone} style={{
            background: d.bg,
            border: `1px solid ${d.border}`,
            borderRadius: '14px',
            padding: '18px 20px',
            display: 'grid',
            gridTemplateColumns: '220px 1fr',
            gap: '16px',
            alignItems: 'start',
          }}>
            {/* Sol: isim + sayı + formül */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <div style={{
                  width: '10px', height: '10px', borderRadius: '50%',
                  background: d.color, flexShrink: 0,
                }} />
                <span style={{ fontSize: '15px', fontWeight: 800, color: '#ffffff' }}>
                  {d.zone}
                </span>
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>
                ({d.en})
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{
                  fontSize: '11px', fontWeight: 700,
                  color: d.color, background: `${d.color}15`,
                  border: `1px solid ${d.color}30`,
                  borderRadius: '6px', padding: '3px 8px',
                }}>
                  {d.formula}
                </span>
                <span style={{
                  fontSize: '11px', fontWeight: 700,
                  color: 'rgba(255,255,255,0.5)',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: '6px', padding: '3px 8px',
                }}>
                  {d.count} iş
                </span>
              </div>
            </div>

            {/* Sağ: açıklama + aksiyon */}
            <div>
              <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, margin: '0 0 8px' }}>
                {d.desc}
              </p>
              <div style={{
                fontSize: '11px', fontWeight: 700,
                color: d.color, display: 'flex', alignItems: 'center', gap: '6px',
              }}>
                <span style={{ fontSize: '10px' }}>▸</span>
                {d.action}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fırsat Skoru formül kutusu */}
      <div style={{
        marginTop: '16px',
        padding: '16px 20px',
        background: 'rgba(99,102,241,0.08)',
        border: '1px solid rgba(99,102,241,0.2)',
        borderRadius: '12px',
        display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
      }}>
        <div>
          <div style={{
            fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
            textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
            marginBottom: '4px',
          }}>
            Fırsat Skoru Formülü (Opportunity Score)
          </div>
          <div style={{ fontSize: '16px', fontWeight: 800, color: '#818CF8', letterSpacing: '-0.3px' }}>
            Fırsat Skoru = Önem + (10 − Memnuniyet)
          </div>
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
          Kaynak: Tony Ulwick — Outcome-Driven Innovation (ODI)
        </div>
      </div>
    </div>
  )
}
