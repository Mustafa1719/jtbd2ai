import { useState, useEffect } from 'react'

interface Props {
  title: string
  prompt: string
  onClose: () => void
}

const TOOLS = [
  { name: 'Bolt.new', url: 'https://bolt.new', color: '#818CF8' },
  { name: 'Lovable', url: 'https://lovable.dev', color: '#F87171' },
  { name: 'Claude', url: 'https://claude.ai', color: '#F59E0B' },
  { name: 'Google AI Studio', url: 'https://aistudio.google.com', color: '#34D399' },
]

export function PromptModal({ title, prompt, onClose }: Props) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  function handleCopy() {
    navigator.clipboard.writeText(prompt).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    })
  }

  return (
    /* Overlay */
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(10,8,24,0.85)',
        backdropFilter: 'blur(6px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
      }}
    >
      {/* Panel */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          width: '100%', maxWidth: '780px', maxHeight: '88vh',
          background: '#0F0D2E',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          display: 'flex', flexDirection: 'column',
          fontFamily: 'Space Grotesk, sans-serif',
          boxShadow: '0 40px 100px rgba(0,0,0,0.6)',
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', alignItems: 'flex-start', gap: '12px',
        }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{
              fontSize: '11px', fontWeight: 700, letterSpacing: '2px',
              textTransform: 'uppercase', color: '#818CF8', marginBottom: '4px',
            }}>
              Prototip Promptu
            </div>
            <div style={{
              fontSize: '15px', fontWeight: 700, color: '#ffffff',
              whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
            }}>
              {title}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px', padding: '6px 10px', cursor: 'pointer',
              color: 'rgba(255,255,255,0.5)', fontSize: '14px',
              fontFamily: 'Space Grotesk, sans-serif', flexShrink: 0,
            }}
          >
            ✕
          </button>
        </div>

        {/* Araç önerileri */}
        <div style={{
          padding: '14px 24px',
          borderBottom: '1px solid rgba(255,255,255,0.05)',
          display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap',
        }}>
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', whiteSpace: 'nowrap' }}>
            Nereye yapıştır:
          </span>
          {TOOLS.map(t => (
            <span key={t.name} style={{
              fontSize: '11px', fontWeight: 600,
              color: t.color,
              background: `${t.color}12`,
              border: `1px solid ${t.color}30`,
              borderRadius: '6px', padding: '3px 10px',
              whiteSpace: 'nowrap',
            }}>
              {t.name}
            </span>
          ))}
          <span style={{
            fontSize: '11px', color: 'rgba(255,255,255,0.3)',
            marginLeft: '4px',
          }}>
            · Format: <strong style={{ color: 'rgba(255,255,255,0.5)' }}>Markdown</strong>
          </span>
        </div>

        {/* Prompt metni */}
        <div style={{ flex: 1, overflow: 'auto', padding: '20px 24px' }}>
          <pre style={{
            margin: 0,
            padding: '20px',
            background: 'rgba(255,255,255,0.025)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            fontSize: '12px',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.75)',
            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word',
          }}>
            {prompt}
          </pre>
        </div>

        {/* Footer — kopyala butonu */}
        <div style={{
          padding: '16px 24px',
          borderTop: '1px solid rgba(255,255,255,0.07)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px',
        }}>
          <p style={{
            fontSize: '12px', color: 'rgba(255,255,255,0.3)', margin: 0, lineHeight: 1.5,
          }}>
            Kopyala → istediğin araca yapıştır → prototip üret
          </p>
          <button
            onClick={handleCopy}
            style={{
              padding: '10px 24px',
              background: copied ? 'rgba(52,211,153,0.15)' : '#F59E0B',
              color: copied ? '#34D399' : '#0F0D2E',
              border: copied ? '1px solid rgba(52,211,153,0.4)' : 'none',
              borderRadius: '99px',
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: '14px', fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s',
              whiteSpace: 'nowrap', flexShrink: 0,
            }}
          >
            {copied ? '✓ Kopyalandı!' : '⎘ Promptu Kopyala'}
          </button>
        </div>
      </div>
    </div>
  )
}
