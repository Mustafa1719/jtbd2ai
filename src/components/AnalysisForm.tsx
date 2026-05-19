import { useState } from 'react'
import type { AnalysisInput } from '../lib/claude'

interface Props {
  onSubmit: (data: AnalysisInput) => void
  loading?: boolean
}

export function AnalysisForm({ onSubmit, loading = false }: Props) {
  const [form, setForm] = useState<AnalysisInput>({
    role: '',
    sector: '',
    mainJob: '',
  })
  const [errors, setErrors] = useState<Partial<AnalysisInput>>({})

  function validate(): boolean {
    const next: Partial<AnalysisInput> = {}
    if (!form.role.trim()) next.role = 'Rolünüzü girin'
    if (!form.sector.trim()) next.sector = 'Sektörü girin'
    if (!form.mainJob.trim()) next.mainJob = 'Ana hedefi girin'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (validate()) onSubmit(form)
  }

  return (
    <div style={{
      background: '#1E1B4B',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '24px',
      padding: '48px',
      boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
    }}>
      <h1 style={{ fontSize: '32px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '8px' }}>
        JTBD Analizi
      </h1>
      <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.65)', marginBottom: '36px', lineHeight: 1.6 }}>
        Rol ve hedeflerinizi girin, yapay zeka iş haritanızı oluştursun.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <Field
          label="Rolünüz"
          placeholder="örn. Pazarlama Müdürü"
          value={form.role}
          error={errors.role}
          onChange={v => setForm(f => ({ ...f, role: v }))}
        />
        <Field
          label="Sektör"
          placeholder="örn. SaaS / Teknoloji"
          value={form.sector}
          error={errors.sector}
          onChange={v => setForm(f => ({ ...f, sector: v }))}
        />
        <Field
          label="Ana Hedef"
          placeholder="Ne yapmaya çalışıyorsunuz? Hangi işi tamamlamak istiyorsunuz?"
          value={form.mainJob}
          error={errors.mainJob}
          onChange={v => setForm(f => ({ ...f, mainJob: v }))}
          multiline
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '16px',
            background: loading ? 'rgba(245,158,11,0.5)' : '#F59E0B',
            color: '#0F0D2E',
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: '16px',
            fontWeight: 700,
            border: 'none',
            borderRadius: '12px',
            cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            boxShadow: loading ? 'none' : '0 0 30px rgba(245,158,11,0.3)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
          }}
          onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.transform = '' }}
        >
          {loading ? (
            <>
              <LoadingDots /> Analiz Ediliyor...
            </>
          ) : (
            <>Analiz Et <span style={{ fontSize: '18px' }}>→</span></>
          )}
        </button>
      </form>
    </div>
  )
}

interface FieldProps {
  label: string
  placeholder: string
  value: string
  error?: string
  onChange: (v: string) => void
  multiline?: boolean
}

function Field({ label, placeholder, value, error, onChange, multiline }: FieldProps) {
  const baseStyle: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: `1px solid ${error ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.10)'}`,
    borderRadius: '12px',
    padding: '14px 18px',
    fontFamily: 'Space Grotesk, sans-serif',
    fontSize: '15px',
    color: '#ffffff',
    outline: 'none',
    resize: 'none' as const,
    transition: 'border-color 0.2s',
  }

  return (
    <div style={{ marginBottom: '24px' }}>
      <label style={{
        display: 'block',
        fontSize: '12px',
        fontWeight: 700,
        letterSpacing: '1.5px',
        textTransform: 'uppercase',
        color: 'rgba(255,255,255,0.65)',
        marginBottom: '8px',
      }}>
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={4}
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={baseStyle}
          onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.5)')}
          onBlur={e => (e.target.style.borderColor = error ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.10)')}
        />
      ) : (
        <input
          type="text"
          placeholder={placeholder}
          value={value}
          onChange={e => onChange(e.target.value)}
          style={baseStyle}
          onFocus={e => (e.target.style.borderColor = 'rgba(245,158,11,0.5)')}
          onBlur={e => (e.target.style.borderColor = error ? 'rgba(248,113,113,0.6)' : 'rgba(255,255,255,0.10)')}
        />
      )}
      {error && (
        <p style={{ fontSize: '12px', color: '#F87171', marginTop: '6px' }}>{error}</p>
      )}
    </div>
  )
}

function LoadingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: '3px', alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <span
          key={i}
          style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: '#0F0D2E',
            animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes pulse {
          0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); }
          40% { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </span>
  )
}
