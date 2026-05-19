import type { YZRow, StrategicSummary as StrategicSummaryData } from '../lib/claude'

interface Props {
  summary: StrategicSummaryData
  rows: YZRow[]
}

function findRow(rows: YZRow[], isAdi: string) {
  return rows.find(r => r.is_adi === isAdi)
}

export function StrategicSummary({ summary, rows }: Props) {
  return (
    <div>
      <h3 style={{
        fontSize: '24px', fontWeight: 800, color: '#ffffff',
        letterSpacing: '-0.5px', marginBottom: '32px', marginTop: 0,
      }}>
        Stratejik Özet
      </h3>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {/* Top 5 Quick Wins */}
        <Section
          title="Top 5 Hızlı Kazanım"
          subtitle="Öncelik skoru yüksek, bugün başlanabilecek işler"
          accentColor="#34D399"
          icon="⚡"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {summary.quick_wins.slice(0, 5).map((isAdi, i) => {
              const row = findRow(rows, isAdi)
              return (
                <QuickWinCard key={i} rank={i + 1} isAdi={isAdi} row={row} color="#34D399" />
              )
            })}
          </div>
        </Section>

        {/* Top 3 Stratejik Yatırım */}
        <Section
          title="Top 3 Stratejik Yatırım"
          subtitle="Fırsat skoru yüksek, hazırlık süresi gerektiren işler"
          accentColor="#818CF8"
          icon="🎯"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {summary.stratejik_yatirim.slice(0, 3).map((isAdi, i) => {
              const row = findRow(rows, isAdi)
              return (
                <QuickWinCard key={i} rank={i + 1} isAdi={isAdi} row={row} color="#818CF8" />
              )
            })}
          </div>
        </Section>

        {/* Dikkat Edilmesi Gerekenler */}
        {summary.dikkat_edilmesi_gerekenler.length > 0 && (
          <Section
            title="Dikkat Edilmesi Gerekenler"
            subtitle="Risk skoru yüksek, insan denetimi zorunlu işler"
            accentColor="#F87171"
            icon="⚠️"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {summary.dikkat_edilmesi_gerekenler.map((isAdi, i) => {
                const row = findRow(rows, isAdi)
                return (
                  <RiskCard key={i} isAdi={isAdi} row={row} />
                )
              })}
            </div>
          </Section>
        )}

        {/* Shadow AI Riskleri */}
        {summary.shadow_ai_riskleri.length > 0 && (
          <Section
            title="Shadow AI Riski"
            subtitle="Çalışanların resmi süreç dışında kullanma ihtimali yüksek alanlar"
            accentColor="#FCD34D"
            icon="👤"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {summary.shadow_ai_riskleri.map((risk, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '10px',
                  padding: '12px 16px',
                  background: 'rgba(252,211,77,0.06)',
                  border: '1px solid rgba(252,211,77,0.15)',
                  borderRadius: '10px',
                }}>
                  <span style={{ color: '#FCD34D', fontWeight: 700, flexShrink: 0, marginTop: '1px' }}>›</span>
                  <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
                    {risk}
                  </span>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Toplam Maliyet */}
        <div style={{
          background: 'rgba(99,102,241,0.08)',
          border: '1px solid rgba(99,102,241,0.2)',
          borderRadius: '16px',
          padding: '24px',
          display: 'flex', alignItems: 'center', gap: '20px',
        }}>
          <div style={{
            width: '48px', height: '48px', borderRadius: '12px',
            background: 'rgba(99,102,241,0.15)',
            border: '1px solid rgba(99,102,241,0.3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', flexShrink: 0,
          }}>
            💰
          </div>
          <div>
            <div style={{
              fontSize: '11px', fontWeight: 700, letterSpacing: '2px',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)',
              marginBottom: '4px',
            }}>
              Toplam Tahmini Aylık Maliyet
            </div>
            <div style={{ fontSize: '22px', fontWeight: 800, color: '#ffffff' }}>
              {summary.toplam_maliyet_aralik}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({
  title, subtitle, accentColor, icon, children,
}: {
  title: string
  subtitle: string
  accentColor: string
  icon: string
  children: React.ReactNode
}) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', marginBottom: '16px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '10px',
          background: `${accentColor}15`,
          border: `1px solid ${accentColor}30`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '16px', flexShrink: 0,
        }}>
          {icon}
        </div>
        <div>
          <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', margin: '0 0 3px' }}>
            {title}
          </h4>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  )
}

function QuickWinCard({ rank, isAdi, row, color }: { rank: number; isAdi: string; row?: YZRow; color: string }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      padding: '14px 16px',
      background: `${color}08`,
      border: `1px solid ${color}20`,
      borderRadius: '12px',
    }}>
      <div style={{
        width: '28px', height: '28px', borderRadius: '8px',
        background: `${color}20`,
        border: `1px solid ${color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '12px', fontWeight: 800, color,
        flexShrink: 0,
      }}>
        {rank}
      </div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', lineHeight: 1.3 }}>
          {isAdi}
        </div>
        {row && (
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '3px' }}>
            {row.bagli_ana_is}
          </div>
        )}
      </div>
      {row && (
        <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
          <ScorePill label="Öncelik" value={row.oncelik_skoru} color={color} />
          <ScorePill label="Fırsat" value={row.firsat_skoru} color="#FCD34D" />
        </div>
      )}
    </div>
  )
}

function RiskCard({ isAdi, row }: { isAdi: string; row?: YZRow }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      padding: '12px 16px',
      background: 'rgba(248,113,113,0.06)',
      border: '1px solid rgba(248,113,113,0.18)',
      borderRadius: '10px',
    }}>
      <div style={{
        width: '8px', height: '8px', borderRadius: '50%',
        background: '#F87171', flexShrink: 0,
      }} />
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>{isAdi}</div>
        {row && (
          <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>
            Risk: {row.risk}/5 · {row.bagli_ana_is}
          </div>
        )}
      </div>
      {row?.guardrails && (
        <div style={{ maxWidth: '200px', fontSize: '11px', color: 'rgba(248,113,113,0.7)', lineHeight: 1.4, textAlign: 'right' }}>
          {row.guardrails.slice(0, 60)}{row.guardrails.length > 60 ? '…' : ''}
        </div>
      )}
    </div>
  )
}

function ScorePill({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      background: `${color}10`, border: `1px solid ${color}25`,
      borderRadius: '8px', padding: '4px 10px',
    }}>
      <span style={{ fontSize: '14px', fontWeight: 800, color }}>{value}</span>
      <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.5px' }}>{label}</span>
    </div>
  )
}
