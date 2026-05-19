import React, { useState } from 'react'
import type { YZRow, FirsatZonu } from '../lib/claude'
import { PromptModal } from './PromptModal'
import { generatePrototypePrompt } from '../lib/generatePrompt'

interface Props {
  rows: YZRow[]
  role: string
  sector: string
}

const ZONE_CONFIG: Record<FirsatZonu, { color: string; bg: string; border: string; label: string }> = {
  Underserved: {
    color: '#F87171',
    bg: 'rgba(248,113,113,0.12)',
    border: 'rgba(248,113,113,0.3)',
    label: 'Underserved',
  },
  'Appropriately Served': {
    color: '#FCD34D',
    bg: 'rgba(252,211,77,0.12)',
    border: 'rgba(252,211,77,0.3)',
    label: 'Appropriately Served',
  },
  Overserved: {
    color: '#34D399',
    bg: 'rgba(52,211,153,0.12)',
    border: 'rgba(52,211,153,0.3)',
    label: 'Overserved',
  },
}

function ScoreBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
      <span style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff', minWidth: '14px' }}>
        {value}
      </span>
      <div style={{
        flex: 1, height: '4px', background: 'rgba(255,255,255,0.08)',
        borderRadius: '2px', overflow: 'hidden', minWidth: '40px',
      }}>
        <div style={{
          height: '100%', width: `${(value / max) * 100}%`,
          background: color, borderRadius: '2px',
          transition: 'width 0.3s ease',
        }} />
      </div>
    </div>
  )
}

function ZoneBadge({ zone }: { zone: FirsatZonu }) {
  const cfg = ZONE_CONFIG[zone]
  return (
    <span style={{
      fontSize: '11px', fontWeight: 700,
      color: cfg.color, background: cfg.bg,
      border: `1px solid ${cfg.border}`,
      borderRadius: '6px', padding: '3px 8px',
      whiteSpace: 'nowrap',
    }}>
      {cfg.label}
    </span>
  )
}

function DetailCard({ row, onPrompt }: { row: YZRow; onPrompt: (r: YZRow) => void }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '12px', padding: '20px 24px',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '16px', marginBottom: '20px',
      }}>
        <DetailField label="Uygulama Senaryosu" value={row.uygulama_senaryosu} fullWidth />
        <DetailField label="Beklenen Çıktı" value={row.beklenen_cikti} fullWidth />
        <DetailField label="Operating Model" value={row.operating_model} />
        <DetailField label="YZ Çözüm Türü" value={row.yz_cozum_turu} />
        <DetailField label="İnsan Rolü" value={row.insan_rolu} />
        <DetailField label="Guardrails" value={row.guardrails} />
        <DetailField label="Tahmini Aylık Maliyet" value={row.tahmini_maliyet} />
        <DetailField label="Gerekli Yetkinlik" value={row.gerekli_yetkinlik} />
      </div>

      {/* Prompt Üret butonu */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: '16px' }}>
        <button
          onClick={() => onPrompt(row)}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 20px',
            background: 'rgba(129,140,248,0.1)',
            border: '1px solid rgba(129,140,248,0.3)',
            borderRadius: '99px',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '13px', fontWeight: 700, color: '#818CF8',
            cursor: 'pointer', transition: 'all 0.15s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(129,140,248,0.18)'
            e.currentTarget.style.borderColor = 'rgba(129,140,248,0.5)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(129,140,248,0.1)'
            e.currentTarget.style.borderColor = 'rgba(129,140,248,0.3)'
          }}
        >
          <span style={{ fontSize: '15px' }}>✦</span>
          Bu prototip için prompt üret
          <span style={{ fontSize: '10px', fontWeight: 600, color: 'rgba(255,255,255,0.35)' }}>
            Bolt · Lovable · Claude · Google AI
          </span>
        </button>
      </div>
    </div>
  )
}

function DetailField({ label, value, fullWidth }: { label: string; value: string; fullWidth?: boolean }) {
  return (
    <div style={{ gridColumn: fullWidth ? '1 / -1' : undefined }}>
      <div style={{
        fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
        textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
        marginBottom: '4px',
      }}>
        {label}
      </div>
      <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5 }}>
        {value}
      </div>
    </div>
  )
}

export function YZAnalysis({ rows, role, sector }: Props) {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(null)
  const [filterZone, setFilterZone] = useState<FirsatZonu | 'all'>('all')
  const [promptRow, setPromptRow] = useState<YZRow | null>(null)

  return (
    <div>
      {/* Header + filter */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '24px', flexWrap: 'wrap', gap: '16px',
      }}>
        <div>
          <h3 style={{
            fontSize: '24px', fontWeight: 800, color: '#ffffff',
            letterSpacing: '-0.5px', marginBottom: '4px', marginTop: 0,
          }}>
            YZ Verimlilik Analizi
          </h3>
          <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', margin: 0 }}>
            {rows.filter(r => r.is_seviyesi === 'ORTA').length} orta iş · {rows.filter(r => r.is_seviyesi === 'KUCUK').length} küçük iş · Satıra tıkla → detay görüntüle
          </p>
        </div>

        {/* Zone filter */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {(['all', 'Underserved', 'Appropriately Served', 'Overserved'] as const).map(zone => (
            <button
              key={zone}
              onClick={() => setFilterZone(zone)}
              style={{
                fontSize: '11px', fontWeight: 700,
                padding: '6px 14px', borderRadius: '99px', cursor: 'pointer',
                fontFamily: 'Space Grotesk, sans-serif',
                border: filterZone === zone
                  ? `1px solid ${zone === 'all' ? 'rgba(255,255,255,0.4)' : ZONE_CONFIG[zone as FirsatZonu].border}`
                  : '1px solid rgba(255,255,255,0.1)',
                background: filterZone === zone
                  ? zone === 'all' ? 'rgba(255,255,255,0.08)' : ZONE_CONFIG[zone as FirsatZonu].bg
                  : 'transparent',
                color: filterZone === zone
                  ? zone === 'all' ? '#ffffff' : ZONE_CONFIG[zone as FirsatZonu].color
                  : 'rgba(255,255,255,0.45)',
                transition: 'all 0.15s',
              }}
            >
              {zone === 'all' ? 'Tümü' : zone}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%', borderCollapse: 'separate', borderSpacing: '0 0',
          minWidth: '900px',
        }}>
          <thead>
            <tr>
              {['İş Adı', 'YZ Uyg.', 'Verimlilik', 'Uygulama', 'Risk', 'Öncelik', 'Önem', 'Memnun.', 'Fırsat', 'Fırsat Zonu', 'Önerilen Araç'].map(h => (
                <th key={h} style={{
                  fontSize: '10px', fontWeight: 700, letterSpacing: '1.5px',
                  textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)',
                  padding: '0 12px 12px', textAlign: 'left', whiteSpace: 'nowrap',
                }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {(() => {
              // Orta işleri al, filtreye göre görünürlük belirle
              const ortaRows = rows.filter(r => r.is_seviyesi === 'ORTA')
              const kucukByParent: Record<string, YZRow[]> = {}
              rows.filter(r => r.is_seviyesi === 'KUCUK').forEach(r => {
                if (!kucukByParent[r.bagli_ana_is]) kucukByParent[r.bagli_ana_is] = []
                kucukByParent[r.bagli_ana_is].push(r)
              })

              const visibleOrta = filterZone === 'all'
                ? ortaRows
                : ortaRows.filter(r => r.firsat_zonu === filterZone ||
                    (kucukByParent[r.is_adi] ?? []).some(k => k.firsat_zonu === filterZone))

              return visibleOrta.map(orta => {
                const ortaIdx = rows.indexOf(orta)
                const isOrtaExpanded = expandedIdx === ortaIdx
                const children = (kucukByParent[orta.is_adi] ?? []).filter(k =>
                  filterZone === 'all' || k.firsat_zonu === filterZone
                )

                return (
                  <React.Fragment key={`orta-${ortaIdx}`}>
                    {/* Orta iş satırı */}
                    <TableRow
                      row={orta}
                      isExpanded={isOrtaExpanded}
                      isKucuk={false}
                      isLast={children.length === 0}
                      onClick={() => setExpandedIdx(isOrtaExpanded ? null : ortaIdx)}
                    />
                    {isOrtaExpanded && (
                      <tr>
                        <td colSpan={11} style={{ padding: '0 0 4px' }}>
                          <DetailCard row={orta} onPrompt={r => setPromptRow(r)} />
                        </td>
                      </tr>
                    )}

                    {/* Küçük iş satırları */}
                    {children.map((kucuk, ki) => {
                      const kucukIdx = rows.indexOf(kucuk)
                      const isKucukExpanded = expandedIdx === kucukIdx
                      const isLastChild = ki === children.length - 1
                      return (
                        <React.Fragment key={`kucuk-${kucukIdx}`}>
                          <TableRow
                            row={kucuk}
                            isExpanded={isKucukExpanded}
                            isKucuk
                            isLast={isLastChild}
                            onClick={() => setExpandedIdx(isKucukExpanded ? null : kucukIdx)}
                          />
                          {isKucukExpanded && (
                            <tr>
                              <td colSpan={11} style={{ padding: '0 0 4px', paddingLeft: '32px' }}>
                                <DetailCard row={kucuk} onPrompt={r => setPromptRow(r)} />
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      )
                    })}

                    {/* Grup arası boşluk */}
                    <tr><td colSpan={11} style={{ height: '10px' }} /></tr>
                  </React.Fragment>
                )
              })
            })()}
          </tbody>
        </table>
      </div>

      {/* Prompt Modal */}
      {promptRow && (
        <PromptModal
          title={promptRow.is_adi}
          prompt={generatePrototypePrompt(promptRow, role, sector)}
          onClose={() => setPromptRow(null)}
        />
      )}
    </div>
  )
}

function TableRow({ row, isExpanded, isKucuk, isLast, onClick }: {
  row: YZRow
  isExpanded: boolean
  isKucuk: boolean
  isLast: boolean
  onClick: () => void
}) {
  const priorityColor = row.oncelik_skoru >= 10 ? '#34D399' : row.oncelik_skoru >= 5 ? '#FCD34D' : '#F87171'

  const bgColor = isExpanded
    ? 'rgba(99,102,241,0.08)'
    : isKucuk
      ? 'rgba(255,255,255,0.015)'
      : 'rgba(255,255,255,0.03)'

  const cellBase: React.CSSProperties = {
    padding: isKucuk ? '9px 12px' : '12px',
    background: bgColor,
    borderTop: `1px solid ${isExpanded ? 'rgba(99,102,241,0.2)' : 'rgba(255,255,255,0.04)'}`,
    borderBottom: `1px solid ${isExpanded ? 'rgba(99,102,241,0.2)' : isLast ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.03)'}`,
    transition: 'background 0.15s',
    whiteSpace: 'nowrap',
  }

  return (
    <tr
      onClick={onClick}
      style={{ cursor: 'pointer' }}
      onMouseEnter={e => {
        if (!isExpanded) Array.from((e.currentTarget as HTMLTableRowElement).cells).forEach(c => {
          (c as HTMLTableCellElement).style.background = isKucuk ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.05)'
        })
      }}
      onMouseLeave={e => {
        if (!isExpanded) Array.from((e.currentTarget as HTMLTableRowElement).cells).forEach(c => {
          (c as HTMLTableCellElement).style.background = bgColor
        })
      }}
    >
      {/* İş Adı */}
      <td style={{
        ...cellBase,
        borderRadius: '10px 0 0 10px',
        borderLeft: isKucuk
          ? '3px solid rgba(255,255,255,0.08)'
          : `3px solid ${priorityColor}`,
        maxWidth: '320px', minWidth: '220px',
        paddingLeft: isKucuk ? '28px' : '12px',
      }}>
        {isKucuk && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
            <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '12px', lineHeight: 1 }}>└</span>
            <span style={{
              fontSize: '9px', fontWeight: 700, letterSpacing: '1px',
              textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)',
              background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '4px', padding: '1px 5px',
            }}>
              Alt İş
            </span>
          </div>
        )}
        <span style={{
          fontSize: isKucuk ? '12px' : '13px',
          fontWeight: isKucuk ? 500 : 600,
          color: isKucuk ? 'rgba(255,255,255,0.65)' : '#ffffff',
          whiteSpace: 'normal', lineHeight: 1.3, display: 'block',
          marginBottom: row.uygulama_senaryosu && row.uygulama_senaryosu !== 'Zorluk anı yok' ? '4px' : '0',
        }}>
          {row.is_adi}
        </span>
        {row.uygulama_senaryosu && row.uygulama_senaryosu !== 'Zorluk anı yok' && (
          <p style={{
            fontSize: '11px', color: 'rgba(255,255,255,0.35)',
            margin: 0, lineHeight: 1.5, whiteSpace: 'normal',
          }}>
            {row.uygulama_senaryosu}
          </p>
        )}
      </td>

      {/* Scores */}
      <td style={{ ...cellBase, width: '80px' }}>
        <ScoreBar value={row.yz_uygunlugu} max={5} color="#818CF8" />
      </td>
      <td style={{ ...cellBase, width: '80px' }}>
        <ScoreBar value={row.verimlilik_kazanci} max={5} color="#A78BFA" />
      </td>
      <td style={{ ...cellBase, width: '80px' }}>
        <ScoreBar value={row.uygulama_kolayligi} max={5} color="#34D399" />
      </td>
      <td style={{ ...cellBase, width: '80px' }}>
        <ScoreBar value={row.risk} max={5} color="#F87171" />
      </td>

      {/* Öncelik */}
      <td style={{ ...cellBase, width: '70px' }}>
        <span style={{
          fontSize: isKucuk ? '14px' : '16px', fontWeight: 800, color: priorityColor,
          display: 'block', textAlign: 'center',
        }}>
          {row.oncelik_skoru}
        </span>
      </td>

      {/* Önem & Memnuniyet & Fırsat */}
      <td style={{ ...cellBase, width: '50px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#F59E0B', display: 'block', textAlign: 'center' }}>
          {row.onem}
        </span>
      </td>
      <td style={{ ...cellBase, width: '60px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: 'rgba(255,255,255,0.45)', display: 'block', textAlign: 'center' }}>
          {row.mevcut_memnuniyet}
        </span>
      </td>
      <td style={{ ...cellBase, width: '60px' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#FCD34D', display: 'block', textAlign: 'center' }}>
          {row.firsat_skoru}
        </span>
      </td>

      {/* Fırsat Zonu */}
      <td style={{ ...cellBase, width: '160px' }}>
        <ZoneBadge zone={row.firsat_zonu} />
      </td>

      {/* Araç */}
      <td style={{ ...cellBase, borderRadius: '0 10px 10px 0', maxWidth: '150px' }}>
        <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.55)', whiteSpace: 'normal', lineHeight: 1.3, display: 'block' }}>
          {row.onerilen_arac}
        </span>
      </td>
    </tr>
  )
}
