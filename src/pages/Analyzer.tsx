import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnalysisForm } from '../components/AnalysisForm'
import { JobMapTable } from '../components/JobMapTable'
import { YZAnalysis } from '../components/YZAnalysis'
import { FirsatMatrisi } from '../components/FirsatMatrisi'
import { StrategicSummary } from '../components/StrategicSummary'
import { analyzeJob } from '../lib/claude'
import type { AnalysisInput, FullJTBDResult } from '../lib/claude'
import { exportToExcel } from '../lib/exportExcel'

type AppState =
  | { status: 'idle' }
  | { status: 'loading'; input: AnalysisInput }
  | { status: 'result'; input: AnalysisInput; data: FullJTBDResult }
  | { status: 'error'; message: string }

type Tab = 'harita' | 'yz'

const SIDEBAR_STEPS = [
  { label: 'Kapsam (Scope)', desc: 'İşi tanımla' },
  { label: 'Harita (Map)', desc: 'Haritayı çıkar' },
  { label: 'Araştır (Investigate)', desc: 'İhtiyaçları araştır' },
  { label: 'Odaklan (Pinpoint)', desc: 'Fırsatları bul' },
  { label: 'İnovasyon (Innovate)', desc: 'YZ fırsatlarını belirle' },
]

// Her adım kaç ms'de geçsin (toplam ~25sn)
const STEP_INTERVAL = 5000

export default function Analyzer() {
  const [state, setState] = useState<AppState>({ status: 'idle' })
  const [activeTab, setActiveTab] = useState<Tab>('harita')
  const [loadingStep, setLoadingStep] = useState(0)

  useEffect(() => {
    if (state.status !== 'loading') {
      setLoadingStep(0)
      return
    }
    const interval = setInterval(() => {
      setLoadingStep(prev => Math.min(prev + 1, SIDEBAR_STEPS.length - 1))
    }, STEP_INTERVAL)
    return () => clearInterval(interval)
  }, [state.status])

  async function handleSubmit(input: AnalysisInput) {
    setState({ status: 'loading', input })
    try {
      const data = await analyzeJob(input)
      setState({ status: 'result', input, data })
      setActiveTab('harita')
    } catch {
      setState({ status: 'error', message: 'Analiz sırasında bir hata oluştu. Lütfen tekrar deneyin.' })
    }
  }

  function handleReset() {
    setState({ status: 'idle' })
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: state.status === 'result' ? '#0A0818' : '#0F0D2E',
      fontFamily: 'Space Grotesk, sans-serif',
      transition: 'background 0.4s ease',
    }}>
      {/* Navbar */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '20px 72px',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <Link to="/" style={{
          fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px',
          color: '#ffffff', textDecoration: 'none',
        }}>
          JTBD<span style={{ color: '#F59E0B' }}>.</span>
        </Link>
        {state.status === 'result' && (
          <button
            onClick={handleReset}
            style={{
              fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.6)',
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.15)',
              padding: '8px 18px', borderRadius: '99px', cursor: 'pointer',
              fontFamily: 'Space Grotesk, sans-serif',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'
              e.currentTarget.style.color = '#F59E0B'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.6)'
            }}
          >
            ← Yeni Analiz
          </button>
        )}
      </nav>

      <main style={{ padding: '64px 72px', maxWidth: '1400px', margin: '0 auto' }}>

        {/* DURUM: BOŞ veya YÜKLEME */}
        {(state.status === 'idle' || state.status === 'loading') && (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 360px',
            gap: '48px',
            alignItems: 'start',
          }}>
            <AnalysisForm
              onSubmit={handleSubmit}
              loading={state.status === 'loading'}
            />
            <div style={{ paddingTop: '8px' }}>
              <p style={{
                fontSize: '12px', fontWeight: 700, letterSpacing: '2px',
                textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)',
                marginBottom: '16px', marginTop: 0,
              }}>
                JTBD Süreci
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {SIDEBAR_STEPS.map((step, i) => (
                  <SidebarStep
                    key={step.label}
                    num={i + 1}
                    label={step.label}
                    desc={step.desc}
                    active={state.status === 'loading' && i === loadingStep}
                    done={state.status === 'loading' && i < loadingStep}
                  />
                ))}
              </div>

              {state.status === 'loading' && (
                <div style={{
                  marginTop: '28px',
                  padding: '16px',
                  background: 'rgba(245,158,11,0.06)',
                  border: '1px solid rgba(245,158,11,0.15)',
                  borderRadius: '12px',
                }}>
                  <p style={{
                    fontSize: '12px', color: 'rgba(255,255,255,0.55)',
                    margin: 0, lineHeight: 1.6,
                  }}>
                    İş haritası ve YZ analizi üretiliyor. Bu işlem <strong style={{ color: '#FCD34D' }}>20-30 saniye</strong> sürebilir.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* DURUM: SONUÇ */}
        {state.status === 'result' && (
          <ResultView
            data={state.data}
            input={state.input}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onReset={handleReset}
          />
        )}

        {/* DURUM: HATA */}
        {state.status === 'error' && (
          <div style={{
            background: 'rgba(248,113,113,0.08)',
            border: '1px solid rgba(248,113,113,0.25)',
            borderRadius: '16px', padding: '32px',
            textAlign: 'center', maxWidth: '480px', margin: '0 auto',
          }}>
            <p style={{ fontSize: '16px', color: '#F87171', marginBottom: '16px', marginTop: 0 }}>
              {(state as { status: 'error'; message: string }).message}
            </p>
            <button
              onClick={handleReset}
              style={{
                background: '#F59E0B', color: '#0F0D2E',
                fontSize: '14px', fontWeight: 700, border: 'none',
                padding: '12px 24px', borderRadius: '99px', cursor: 'pointer',
                fontFamily: 'Space Grotesk, sans-serif',
              }}
            >
              Tekrar Dene
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

// ── Result View with tabs ──────────────────────────────────────────────────────

function ResultView({
  data, input, activeTab, onTabChange, onReset,
}: {
  data: FullJTBDResult
  input: AnalysisInput
  activeTab: Tab
  onTabChange: (t: Tab) => void
  onReset: () => void
}) {
  const rowCount = data.yz_analizi.rows.length
  const underservedCount = data.yz_analizi.rows.filter(r => r.firsat_zonu === 'Underserved').length

  return (
    <div>
      {/* Tab bar */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0',
        marginBottom: '40px',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}>
        <TabButton
          active={activeTab === 'harita'}
          onClick={() => onTabChange('harita')}
          label="İş Haritası"
        />
        <TabButton
          active={activeTab === 'yz'}
          onClick={() => onTabChange('yz')}
          label={`YZ Analizi · ${rowCount} iş`}
          badge={underservedCount > 0 ? `${underservedCount} underserved` : undefined}
        />
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: '8px', marginBottom: '1px' }}>
          <button
            onClick={() => exportToExcel(data, input.role, input.sector)}
            style={{
              fontSize: '13px', fontWeight: 700, color: '#34D399',
              background: 'rgba(52,211,153,0.08)',
              border: '1px solid rgba(52,211,153,0.25)',
              padding: '7px 16px', borderRadius: '99px', cursor: 'pointer',
              fontFamily: 'Space Grotesk, sans-serif',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'rgba(52,211,153,0.15)'
              e.currentTarget.style.borderColor = 'rgba(52,211,153,0.45)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'rgba(52,211,153,0.08)'
              e.currentTarget.style.borderColor = 'rgba(52,211,153,0.25)'
            }}
          >
            ↓ Excel İndir
          </button>
          <button
            onClick={onReset}
            style={{
              fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.5)',
              background: 'transparent', border: '1px solid rgba(255,255,255,0.1)',
              padding: '7px 16px', borderRadius: '99px', cursor: 'pointer',
              fontFamily: 'Space Grotesk, sans-serif',
              transition: 'all 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = 'rgba(245,158,11,0.35)'
              e.currentTarget.style.color = '#F59E0B'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
              e.currentTarget.style.color = 'rgba(255,255,255,0.5)'
            }}
          >
            + Yeni Analiz
          </button>
        </div>
      </div>

      {/* Tab: İş Haritası */}
      {activeTab === 'harita' && (
        <JobMapTable
          result={data}
          role={input.role}
          sector={input.sector}
          onReset={onReset}
        />
      )}

      {/* Tab: YZ Analizi */}
      {activeTab === 'yz' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
          <YZAnalysis rows={data.yz_analizi.rows} role={input.role} sector={input.sector} />
          <FirsatMatrisi rows={data.yz_analizi.rows} />
          <StrategicSummary
            summary={data.yz_analizi.stratejik_ozet}
            rows={data.yz_analizi.rows}
          />
        </div>
      )}
    </div>
  )
}

function TabButton({
  active, onClick, label, badge,
}: {
  active: boolean
  onClick: () => void
  label: string
  badge?: string
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        padding: '14px 20px',
        background: 'transparent', border: 'none',
        borderBottom: active ? '2px solid #F59E0B' : '2px solid transparent',
        marginBottom: '-1px',
        fontSize: '14px', fontWeight: active ? 700 : 500,
        color: active ? '#ffffff' : 'rgba(255,255,255,0.45)',
        cursor: 'pointer',
        fontFamily: 'Space Grotesk, sans-serif',
        transition: 'color 0.15s, border-color 0.15s',
      }}
    >
      {label}
      {badge && (
        <span style={{
          fontSize: '11px', fontWeight: 700,
          background: 'rgba(248,113,113,0.15)',
          border: '1px solid rgba(248,113,113,0.3)',
          color: '#F87171', borderRadius: '6px',
          padding: '2px 7px',
        }}>
          {badge}
        </span>
      )}
    </button>
  )
}

// ── Yardımcı bileşenler ───────────────────────────────────────────────────────

function SidebarStep({
  num, label, desc, active, done,
}: {
  num: number; label: string; desc: string; active: boolean; done: boolean
}) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: '14px',
      padding: '12px 16px', borderRadius: '12px',
      background: active ? 'rgba(245,158,11,0.12)' : done ? 'rgba(245,158,11,0.06)' : 'transparent',
      border: `1px solid ${active ? 'rgba(245,158,11,0.3)' : done ? 'rgba(245,158,11,0.15)' : 'transparent'}`,
    }}>
      <div style={{
        width: '30px', height: '30px', borderRadius: '50%', flexShrink: 0,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '12px', fontWeight: 700,
        background: active ? '#F59E0B' : done ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.06)',
        border: `1px solid ${active ? '#F59E0B' : done ? '#F59E0B' : 'rgba(255,255,255,0.1)'}`,
        color: active ? '#0F0D2E' : done ? '#F59E0B' : 'rgba(255,255,255,0.45)',
      }}>
        {done ? '✓' : num}
      </div>
      <div>
        <div style={{ fontSize: '13px', fontWeight: 700, color: active ? '#FCD34D' : '#ffffff' }}>
          {num}. {label}
        </div>
        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.45)' }}>{desc}</div>
      </div>
    </div>
  )
}
