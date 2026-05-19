import { Link } from 'react-router-dom'
import { useState } from 'react'

const STEPS = [
  { num: '01', name: 'KAPSAM', desc: 'Ana işi tanımla, aktörleri ve kapsamı belirle.' },
  { num: '02', name: 'HARİTA', desc: '8 evrensel aşamada iş hiyerarşisini oluştur.' },
  { num: '03', name: 'ARAŞTIR', desc: 'Gizli ihtiyaçları ve zorluk anlarını ortaya çıkar.' },
  { num: '04', name: 'ODAKLAN', desc: 'Fırsat skoru: OPP = Önem + (10 – Tatmin).' },
  { num: '05', name: 'İNOVASYON', desc: 'Yüksek puanlı alanlarda YZ çözümü tasarla.' },
]

const METRICS = [
  { value: '8', label: 'Evrensel İş Aşaması' },
  { value: '20+', label: 'YZ Analiz Metriği' },
  { value: '3', label: 'Fırsat Zonu' },
]

// Mock data for the hero preview card — 3 farklı rol
const PREVIEW_SETS = [
  {
    role: 'Satış Müdürü · Perakende',
    count: 24,
    alert: '3 Yetersiz Hizmet Fırsatı',
    rows: [
      { name: 'Teklif Hazırla', score: 9.2, zone: 'Yetersiz Hizmet', bar: 5 },
      { name: 'Müşteri Takibi', score: 7.8, zone: 'Uygun Hizmet', bar: 4 },
      { name: 'Rapor Oluştur', score: 5.1, zone: 'Fazla Hizmet', bar: 2 },
    ],
  },
  {
    role: 'İK Uzmanı · Finans',
    count: 19,
    alert: '2 Yetersiz Hizmet Fırsatı',
    rows: [
      { name: 'CV Ön Eleme', score: 8.7, zone: 'Yetersiz Hizmet', bar: 5 },
      { name: 'Mülakat Planla', score: 7.1, zone: 'Uygun Hizmet', bar: 3 },
      { name: 'Bordro Hesapla', score: 4.4, zone: 'Fazla Hizmet', bar: 2 },
    ],
  },
  {
    role: 'Ürün Yöneticisi · SaaS',
    count: 31,
    alert: '5 Yetersiz Hizmet Fırsatı',
    rows: [
      { name: 'Kullanıcı Analizi', score: 9.6, zone: 'Yetersiz Hizmet', bar: 5 },
      { name: 'Roadmap Güncelle', score: 8.1, zone: 'Yetersiz Hizmet', bar: 4 },
      { name: 'Sprint Raporla', score: 5.8, zone: 'Uygun Hizmet', bar: 3 },
    ],
  },
]

const ZONE_COLOR: Record<string, string> = {
  'Yetersiz Hizmet': '#F87171',
  'Uygun Hizmet': '#FCD34D',
  'Fazla Hizmet': '#34D399',
}

export default function Landing() {
  return (
    <div style={{ fontFamily: 'Space Grotesk, sans-serif', background: '#0A0818' }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '24px 72px',
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        background: 'rgba(10,8,24,0.85)', backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ fontSize: '20px', fontWeight: 800, letterSpacing: '-0.5px', color: '#ffffff' }}>
          JTBD<span style={{ color: '#F59E0B' }}>.</span>
        </div>
        <Link
          to="/analyzer"
          style={{
            fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.75)',
            textDecoration: 'none', letterSpacing: '0.3px',
            padding: '9px 22px',
            border: '1px solid rgba(255,255,255,0.15)', borderRadius: '99px',
            transition: 'all 0.2s',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = 'rgba(245,158,11,0.5)'
            e.currentTarget.style.color = '#F59E0B'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'
            e.currentTarget.style.color = 'rgba(255,255,255,0.75)'
          }}
        >
          Analiz →
        </Link>
      </nav>

      {/* ── HERO: SPLIT LAYOUT ── */}
      <section style={{
        minHeight: '100dvh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '0 72px',
        paddingTop: '80px',
        gap: '64px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle background glow — not the banned AI purple gradient */}
        <div style={{
          position: 'absolute', top: '-20%', right: '-10%',
          width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', bottom: '-10%', left: '-5%',
          width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(245,158,11,0.06) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Sol: Metin */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase',
            color: '#F59E0B', background: 'rgba(245,158,11,0.10)',
            border: '1px solid rgba(245,158,11,0.25)', borderRadius: '6px',
            padding: '5px 14px', marginBottom: '32px',
          }}>
            Jobs To Be Done Metodolojisi
          </div>

          <h1 style={{
            fontSize: 'clamp(40px, 4.5vw, 68px)', fontWeight: 800, lineHeight: 1.05,
            letterSpacing: '-2px', color: '#ffffff',
            margin: '0 0 24px',
          }}>
            Hangi İşlerinizi<br />
            <span style={{ color: '#F59E0B' }}>Yapay Zeka</span><br />
            Yapabilir?
          </h1>

          <p style={{
            fontSize: '17px', fontWeight: 400, color: 'rgba(255,255,255,0.55)',
            maxWidth: '420px', lineHeight: 1.65, margin: '0 0 40px',
          }}>
            Rolünüzü girin — dakikalar içinde 8 aşamalı iş haritanızı çıkarın
            ve işinizdeki yapay zeka fırsatlarını keşfedin.
          </p>

          <Link
            to="/analyzer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: '#F59E0B', color: '#0A0818',
              fontSize: '15px', fontWeight: 700, letterSpacing: '-0.2px',
              padding: '14px 32px', borderRadius: '99px',
              textDecoration: 'none',
              transition: 'transform 0.15s, background 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.02)'
              e.currentTarget.style.background = '#FCD34D'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.background = '#F59E0B'
            }}
          >
            Analiz Başlat
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        {/* Sağ: Analiz önizleme kartı */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <PreviewCard />
        </div>
      </section>

      {/* ── JTBD NEDİR: Asimetrik Bento ── */}
      <section style={{ padding: '100px 72px', background: '#0F0D2E' }}>
        <Eyebrow>Metodoloji</Eyebrow>
        <SectionH2 style={{ maxWidth: '500px', marginBottom: '56px' }}>
          Jobs To Be Done<br />Nedir?
        </SectionH2>

        {/* Asimetrik grid: büyük + küçük */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '3fr 2fr',
          gridTemplateRows: 'auto auto',
          gap: '16px',
        }}>
          {/* Büyük kart — sol üst */}
          <div style={{
            background: 'rgba(245,158,11,0.06)',
            border: '1px solid rgba(245,158,11,0.15)',
            borderRadius: '20px', padding: '48px',
            gridRow: '1 / 3',
          }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '12px',
              background: 'rgba(245,158,11,0.12)', border: '1px solid rgba(245,158,11,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '28px', color: '#F59E0B',
            }}>
              <InsightIcon />
            </div>
            <h3 style={{
              fontSize: 'clamp(20px, 2vw, 28px)', fontWeight: 700,
              letterSpacing: '-0.5px', lineHeight: 1.2,
              margin: '0 0 16px', color: '#ffffff',
            }}>
              Her rolün görünmeyen<br />işleri vardır
            </h3>
            <p style={{
              fontSize: '15px', color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.7, margin: 0, maxWidth: '380px',
            }}>
              Müşteriler, çalışanlar ve yöneticiler; hedeflerine ulaşmak için fark
              edilmeyen onlarca küçük işi sürekli yerine getirir. JTBD yaklaşımı,
              bu görünmeyen işleri ortaya çıkarır ve hangilerinin yapay zekâ ile
              hızlandırılabileceğini gösterir.
            </p>
          </div>

          {/* Küçük kart — sağ üst */}
          <BentoCard
            icon={<MapIcon />}
            title="Her işin bir haritası vardır"
            desc="Her görev 8 evrensel aşamadan geçer. Bu harita sektörden bağımsız geçerlidir."
          />

          {/* Küçük kart — sağ alt */}
          <BentoCard
            icon={<TargetIcon />}
            title="Fırsatlar gizlidir, biz buluruz"
            desc="Fırsatlar önem × tatminsizlik kesişiminde yatar. YZ bu formülü saniyeler içinde hesaplar."
          />
        </div>
      </section>

      {/* ── 5 ADIM ── */}
      <section style={{
        padding: '100px 72px',
        background: '#0A0818',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'flex-end',
          justifyContent: 'space-between', marginBottom: '56px',
          flexWrap: 'wrap', gap: '24px',
        }}>
          <div>
            <Eyebrow>Süreç</Eyebrow>
            <SectionH2 style={{ marginBottom: 0 }}>JTBD — 5 Adım</SectionH2>
          </div>
          <p style={{
            fontSize: '13px', color: 'rgba(255,255,255,0.35)',
            maxWidth: '220px', textAlign: 'right', lineHeight: 1.6, margin: 0,
          }}>
            Mosaic JTBD Toolkit v2.1 metodolojisi
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '12px',
        }}>
          {STEPS.map((step) => (
            <StepCard key={step.name} step={step} active={true} />
          ))}
        </div>
      </section>

      {/* ── CTA KAPANIŞ: Sol hizalı ── */}
      <section style={{
        padding: '100px 72px',
        background: '#0F0D2E',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        gap: '64px',
      }}>
        <div>
          <Eyebrow>Hazır mısınız?</Eyebrow>
          <h2 style={{
            fontSize: 'clamp(36px, 4vw, 60px)', fontWeight: 800,
            letterSpacing: '-2px', lineHeight: 1.05, color: '#ffffff',
            margin: '0 0 20px',
          }}>
            Analizinizi<br />
            <span style={{ color: '#F59E0B' }}>Şimdi</span> Başlatın
          </h2>
          <Link
            to="/analyzer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              background: '#F59E0B', color: '#0A0818',
              fontSize: '16px', fontWeight: 700,
              padding: '16px 36px', borderRadius: '99px', textDecoration: 'none',
              transition: 'transform 0.15s, background 0.15s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.03)'
              e.currentTarget.style.background = '#FCD34D'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.background = '#F59E0B'
            }}
          >
            Başla
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>

        <div style={{ color: 'rgba(255,255,255,0.45)', fontSize: '15px', lineHeight: 1.8 }}>
          <p style={{ margin: '0 0 12px' }}>
            Rolünüzü ve sektörünüzü girin. Sistemimiz dakikalar içinde şunları üretir:
          </p>
          <ul style={{ margin: 0, padding: '0 0 0 20px' }}>
            {['8 aşamalı iş haritası', 'YZ fırsat öncelik skoru', 'Fırsat matrisi (Scatter plot)', 'Stratejik özet ve Quick Win listesi', 'Her iş için kopyalanabilir prototip promptu'].map(item => (
              <li key={item} style={{ marginBottom: '6px' }}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── METRİK STRIP ── */}
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
        background: 'rgba(255,255,255,0.02)',
      }}>
        {METRICS.map((m, i) => (
          <div key={m.label} style={{
            padding: '40px 48px',
            borderRight: i < 2 ? '1px solid rgba(255,255,255,0.06)' : 'none',
          }}>
            <div style={{
              fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 800,
              letterSpacing: '-2px', lineHeight: 1,
              color: '#F59E0B', fontFamily: '"JetBrains Mono", monospace',
              marginBottom: '8px',
            }}>
              {m.value}
            </div>
            <div style={{
              fontSize: '13px', fontWeight: 500,
              color: 'rgba(255,255,255,0.45)', letterSpacing: '0.5px',
            }}>
              {m.label}
            </div>
          </div>
        ))}
      </div>

      {/* ── FOOTER ── */}
      <footer style={{
        background: '#0A0818',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '24px 72px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ fontSize: '16px', fontWeight: 700, color: 'rgba(255,255,255,0.35)' }}>
          JTBD<span style={{ color: '#F59E0B' }}>.</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.4)' }}>
            Mustafa Aydın
          </span>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a
              href="https://www.linkedin.com/in/mustafaaydinlabmind/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#0A66C2' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
              aria-label="LinkedIn"
            >
              <LinkedInIcon />
            </a>
            <a
              href="https://www.youtube.com/@mustafaaydinlabmind"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'rgba(255,255,255,0.3)', transition: 'color 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#FF0000' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.3)' }}
              aria-label="YouTube"
            >
              <YouTubeIcon />
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}

// ── Hero Önizleme Kartı ───────────────────────────────────────────────────────

function PreviewCard() {
  const [active, setActive] = useState(0)
  const set = PREVIEW_SETS[active]
  const dotColors = ['rgba(248,113,113,0.7)', 'rgba(252,211,77,0.7)', 'rgba(52,211,153,0.7)']

  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.10)',
      borderRadius: '20px', padding: '28px',
      backdropFilter: 'blur(16px)',
      boxShadow: '0 40px 80px rgba(0,0,0,0.4)',
    }}>
      {/* Kart başlığı */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '20px',
        paddingBottom: '16px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
      }}>
        <div>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: '#F59E0B', marginBottom: '4px' }}>
            YZ Fırsat Analizi
          </div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', transition: 'opacity 0.2s' }}>
            {set.role}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          {dotColors.map((c, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                width: '10px', height: '10px', borderRadius: '50%',
                background: active === i ? c : 'rgba(255,255,255,0.15)',
                border: 'none', cursor: 'pointer', padding: 0,
                transition: 'background 0.2s, transform 0.15s',
                transform: active === i ? 'scale(1.3)' : 'scale(1)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Önizleme satırları */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {set.rows.map(row => (
          <PreviewRow key={row.name} {...row} />
        ))}
      </div>

      {/* Alt bilgi */}
      <div style={{
        marginTop: '20px', paddingTop: '16px',
        borderTop: '1px solid rgba(255,255,255,0.07)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)' }}>
          {set.count} iş analiz edildi
        </span>
        <span style={{
          fontSize: '11px', fontWeight: 700, color: '#F87171',
          background: 'rgba(248,113,113,0.1)', border: '1px solid rgba(248,113,113,0.25)',
          borderRadius: '6px', padding: '3px 10px',
        }}>
          {set.alert}
        </span>
      </div>
    </div>
  )
}

function PreviewRow({ name, score, zone, bar }: { name: string; score: number; zone: string; bar: number }) {
  const color = ZONE_COLOR[zone] ?? '#94A3B8'
  return (
    <div style={{
      background: 'rgba(255,255,255,0.025)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '12px', padding: '14px 16px',
    }}>
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        marginBottom: '10px',
      }}>
        <span style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>{name}</span>
        <span style={{
          fontSize: '14px', fontWeight: 700, color: '#F59E0B',
          fontFamily: '"JetBrains Mono", monospace',
        }}>
          {score}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
        {/* Bar */}
        <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.08)', borderRadius: '2px' }}>
          <div style={{
            height: '100%', borderRadius: '2px',
            width: `${(bar / 5) * 100}%`,
            background: color,
            transition: 'width 0.3s ease',
          }} />
        </div>
        {/* Zone badge */}
        <span style={{
          fontSize: '10px', fontWeight: 700, whiteSpace: 'nowrap',
          color: color, background: `${color}18`,
          border: `1px solid ${color}35`,
          borderRadius: '5px', padding: '2px 8px',
        }}>
          {zone}
        </span>
      </div>
    </div>
  )
}

// ── Bento Card ────────────────────────────────────────────────────────────────

function BentoCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div style={{
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: '20px', padding: '32px',
      transition: 'border-color 0.2s, background 0.2s',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.055)'
        e.currentTarget.style.borderColor = 'rgba(245,158,11,0.25)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,0.03)'
        e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
      }}
    >
      <div style={{
        width: '44px', height: '44px', borderRadius: '12px',
        background: 'rgba(245,158,11,0.10)', border: '1px solid rgba(245,158,11,0.18)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: '20px', color: '#F59E0B',
      }}>
        {icon}
      </div>
      <h3 style={{
        fontSize: '17px', fontWeight: 700, letterSpacing: '-0.4px',
        margin: '0 0 10px', lineHeight: 1.25, color: '#ffffff',
      }}>
        {title}
      </h3>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65, margin: 0 }}>
        {desc}
      </p>
    </div>
  )
}

// ── Step Card ─────────────────────────────────────────────────────────────────

function StepCard({ step, active }: { step: typeof STEPS[0]; active: boolean }) {
  return (
    <div style={{
      background: active ? 'rgba(245,158,11,0.07)' : 'rgba(255,255,255,0.025)',
      border: `1px solid ${active ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.07)'}`,
      borderTop: `3px solid ${active ? '#F59E0B' : 'rgba(255,255,255,0.1)'}`,
      borderRadius: '16px', padding: '28px 20px 24px',
      transition: 'transform 0.2s, background 0.2s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = '' }}
    >
      <div style={{
        fontSize: '42px', fontWeight: 800, lineHeight: 1,
        color: active ? 'rgba(245,158,11,0.5)' : 'rgba(255,255,255,0.08)',
        marginBottom: '20px', letterSpacing: '-2px',
        fontFamily: '"JetBrains Mono", monospace',
      }}>
        {step.num}
      </div>
      <div style={{
        fontSize: '12px', fontWeight: 700, textTransform: 'uppercase',
        letterSpacing: '1.5px', color: active ? '#F59E0B' : 'rgba(255,255,255,0.5)',
        marginBottom: '10px',
      }}>
        {step.name}
      </div>
      <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.6, margin: 0 }}>
        {step.desc}
      </p>
    </div>
  )
}

// ── Yardımcı UI ───────────────────────────────────────────────────────────────

function Eyebrow({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <p style={{
      fontSize: '11px', fontWeight: 700, letterSpacing: '3px',
      textTransform: 'uppercase', color: '#F59E0B',
      margin: '0 0 14px', ...style,
    }}>
      {children}
    </p>
  )
}

function SectionH2({ children, style }: { children: React.ReactNode; style?: React.CSSProperties }) {
  return (
    <h2 style={{
      fontSize: 'clamp(32px, 3.5vw, 52px)', fontWeight: 800, lineHeight: 1.1,
      letterSpacing: '-1.5px', color: '#ffffff',
      margin: '0 0 64px', ...style,
    }}>
      {children}
    </h2>
  )
}

// ── SVG İkonlar ───────────────────────────────────────────────────────────────

function InsightIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
    </svg>
  )
}

function MapIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3V6z"/><path d="M9 3v15M15 6v15"/>
    </svg>
  )
}

function TargetIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z"/>
      <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="#0A0818"/>
    </svg>
  )
}
