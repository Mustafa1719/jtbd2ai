import { useState } from 'react'
import type { FullJTBDResult, Aspiration, Phase, AnaIs, OrtaIs } from '../lib/claude'

const ASPIRATION_COLORS = ['#6366F1', '#F59E0B']
const ASPIRATION_BG = ['rgba(99,102,241,0.08)', 'rgba(245,158,11,0.08)']
const ASPIRATION_BORDER = ['rgba(99,102,241,0.25)', 'rgba(245,158,11,0.25)']

interface Props {
  result: FullJTBDResult
  role: string
  sector: string
  onReset: () => void
}

export function JobMapTable({ result, role, sector }: Props) {
  const { is_haritasi } = result

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{
          fontSize: '32px', fontWeight: 800, letterSpacing: '-1px',
          color: '#ffffff', marginBottom: '12px', marginTop: 0,
        }}>
          İş Haritası
        </h2>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <MetaPill label="Rol" value={role} />
          <MetaPill label="Sektör" value={sector} />
          <MetaPill label="Ana İş" value={is_haritasi.main_job} />
        </div>
      </div>

      {/* Aspirations */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {is_haritasi.aspirations.map((asp, i) => (
          <AspirationBlock key={i} aspiration={asp} colorIdx={i % 2} />
        ))}
      </div>
    </div>
  )
}

function AspirationBlock({ aspiration, colorIdx }: { aspiration: Aspiration; colorIdx: number }) {
  const [open, setOpen] = useState(true)
  const color = ASPIRATION_COLORS[colorIdx]
  const bg = ASPIRATION_BG[colorIdx]
  const border = ASPIRATION_BORDER[colorIdx]

  return (
    <div style={{
      background: bg,
      border: `1px solid ${border}`,
      borderRadius: '16px',
      overflow: 'hidden',
    }}>
      {/* Aspiration header */}
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '12px',
          padding: '20px 24px', background: 'transparent', border: 'none',
          cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif', textAlign: 'left',
        }}
      >
        <span style={{
          fontSize: '10px', fontWeight: 700, letterSpacing: '2px',
          textTransform: 'uppercase', color, background: `${color}1a`,
          border: `1px solid ${color}40`, borderRadius: '6px', padding: '3px 8px',
          flexShrink: 0,
        }}>
          ASPIRATION
        </span>
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#ffffff', flex: 1 }}>
          {aspiration.ad}
        </span>
        <span style={{ fontSize: '18px', color, transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s' }}>
          ▾
        </span>
      </button>

      {open && (
        <div style={{ padding: '0 24px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {aspiration.phases.map((phase, i) => (
            <PhaseBlock key={i} phase={phase} accentColor={color} />
          ))}
        </div>
      )}
    </div>
  )
}

function PhaseBlock({ phase, accentColor }: { phase: Phase; accentColor: string }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.07)',
      borderLeft: `3px solid ${accentColor}`,
      borderRadius: '12px',
      overflow: 'hidden',
    }}>
      {/* Phase header */}
      <div style={{
        padding: '14px 20px',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <span style={{
          fontSize: '11px', fontWeight: 700, letterSpacing: '2px',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)',
        }}>
          AŞAMA
        </span>
        <span style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', marginLeft: '12px' }}>
          {phase.ad}
        </span>
      </div>

      {/* Ana işler */}
      <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {phase.ana_isler.map((anaIs, i) => (
          <AnaIsBlock key={i} anaIs={anaIs} accentColor={accentColor} />
        ))}
      </div>
    </div>
  )
}

function AnaIsBlock({ anaIs, accentColor }: { anaIs: AnaIs; accentColor: string }) {
  return (
    <div>
      {/* Ana iş label */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: '8px',
        marginBottom: '8px',
      }}>
        <span style={{
          width: '8px', height: '8px', borderRadius: '50%',
          background: accentColor, flexShrink: 0,
        }} />
        <span style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
          {anaIs.ad}
        </span>
        <span style={{
          fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
          textTransform: 'uppercase', color: accentColor,
          background: `${accentColor}1a`, border: `1px solid ${accentColor}30`,
          borderRadius: '4px', padding: '2px 7px', flexShrink: 0,
        }}>
          ANA İŞ
        </span>
      </div>

      {/* Orta işler */}
      <div style={{ paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {anaIs.orta_isler.map((ortaIs, i) => (
          <OrtaIsRow key={i} ortaIs={ortaIs} />
        ))}
      </div>
    </div>
  )
}

function OrtaIsRow({ ortaIs }: { ortaIs: OrtaIs }) {
  const [open, setOpen] = useState(false)

  return (
    <div style={{
      background: open ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '8px',
      overflow: 'hidden',
      transition: 'background 0.15s',
    }}>
      <button
        onClick={() => setOpen(v => !v)}
        style={{
          width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
          padding: '10px 14px', background: 'transparent', border: 'none',
          cursor: 'pointer', fontFamily: 'Space Grotesk, sans-serif', textAlign: 'left',
        }}
      >
        <span style={{
          fontSize: '10px', fontWeight: 700, letterSpacing: '1px',
          textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
          background: 'rgba(255,255,255,0.06)', borderRadius: '4px',
          padding: '2px 6px', flexShrink: 0,
        }}>
          ORTA
        </span>
        <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.85)', flex: 1 }}>
          {ortaIs.ad}
        </span>
        {ortaIs.kucuk_isler.length > 0 && (
          <span style={{
            fontSize: '11px', color: 'rgba(255,255,255,0.3)',
            transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.2s',
          }}>
            ▾
          </span>
        )}
      </button>

      {open && ortaIs.kucuk_isler.length > 0 && (
        <div style={{
          paddingLeft: '42px', paddingRight: '14px', paddingBottom: '10px',
          display: 'flex', flexDirection: 'column', gap: '4px',
        }}>
          {ortaIs.kucuk_isler.map((kis, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
              <span style={{ color: '#F59E0B', fontSize: '10px', marginTop: '3px', flexShrink: 0 }}>›</span>
              <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.5 }}>
                {kis}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function MetaPill({ label, value }: { label: string; value: string }) {
  return (
    <div style={{
      fontSize: '12px', fontWeight: 600,
      background: 'rgba(255,255,255,0.06)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: '99px', padding: '6px 14px',
      color: 'rgba(255,255,255,0.65)',
    }}>
      {label}: <span style={{ color: '#F59E0B' }}>{value}</span>
    </div>
  )
}
