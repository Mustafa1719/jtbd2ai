import OpenAI from 'openai'

// ── Data Model ───────────────────────────────────────────────────────────────

export interface OrtaIs {
  ad: string
  kucuk_isler: string[]
}

export interface AnaIs {
  ad: string
  orta_isler: OrtaIs[]
}

export interface Phase {
  ad: string
  ana_isler: AnaIs[]
}

export interface Aspiration {
  ad: string
  phases: Phase[]
}

export interface IsHaritasi {
  main_job: string
  aspirations: Aspiration[]
}

export type FirsatZonu = 'Underserved' | 'Appropriately Served' | 'Overserved'

export interface YZRow {
  is_seviyesi: 'ORTA' | 'KUCUK'
  is_adi: string
  bagli_ana_is: string
  yz_uygunlugu: number
  verimlilik_kazanci: number
  uygulama_kolayligi: number
  risk: number
  oncelik_skoru: number
  onem: number
  mevcut_memnuniyet: number
  firsat_skoru: number
  firsat_zonu: FirsatZonu
  operating_model: string
  yz_cozum_turu: string
  onerilen_arac: string
  uygulama_senaryosu: string
  beklenen_cikti: string
  insan_rolu: string
  guardrails: string
  tahmini_maliyet: string
  gerekli_yetkinlik: string
}

export interface StrategicSummary {
  quick_wins: string[]
  stratejik_yatirim: string[]
  dikkat_edilmesi_gerekenler: string[]
  shadow_ai_riskleri: string[]
  toplam_maliyet_aralik: string
}

export interface YZAnaliz {
  rows: YZRow[]
  stratejik_ozet: StrategicSummary
}

export interface FullJTBDResult {
  is_haritasi: IsHaritasi
  yz_analizi: YZAnaliz
}

export interface AnalysisInput {
  role: string
  sector: string
  mainJob: string
}

// ── OpenAI Client ─────────────────────────────────────────────────────────────

const client = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
})

// ── System Prompt ─────────────────────────────────────────────────────────────

const SYSTEM_PROMPT = `Jobs to be Done (JTBD) çerçevesiyle çalışan bir Yapay Zeka dönüşüm danışmanısın.

Kullanıcının verdiği rol, sektör ve ana hedef bilgisine göre iki adımlı analiz yap ve tek bir JSON olarak döndür.

══════════════════════════════════════════
ADIM 1: İŞ HARİTASI (is_haritasi)
══════════════════════════════════════════

Kurallar:
- Her iş birinci tekil şahıs fiiliyle tamamlanmalı
- Tekil yapıda olmalı, "ve" bağlacı bulunmamalı
- Türkçe yaz

Yapı (token sınırı nedeniyle bu aralıkta tut):
- 1-2 ASPIRATION: Rolün temel amaç alanları
- Her aspiration için 2 PHASE (süreç aşaması adı)
- Her phase için 2 ANA İŞ
- Her ana iş için 3 ORTA İŞ
- Her orta iş için 3 KÜÇÜK İŞ (kucuk_isler array → sadece isim string listesi)

⚠️ TOPLAM SATIR LİMİTİ: yz_analizi.rows dizisinde en fazla 50 satır olsun (Orta + Küçük birlikte).

══════════════════════════════════════════
ADIM 2: YZ VERİMLİLİK ANALİZİ (yz_analizi.rows)
══════════════════════════════════════════

Tüm ORTA ve KÜÇÜK İŞLER için birer satır üret. Her satırda:

ÖNEMLİ:
- ORTA İŞ satırında: is_seviyesi = "ORTA", bagli_ana_is = bu orta işin ait olduğu ANA İŞ adı
- KÜÇÜK İŞ satırında: is_seviyesi = "KUCUK", bagli_ana_is = bu küçük işin ait olduğu ORTA İŞ adı

Puanlama (0-5 ölçeği):
- yz_uygunlugu: YZ ile otomatize/desteklenme potansiyeli (0=hiç uygun değil, 5=tamamen otomatize edilebilir)
- verimlilik_kazanci: Zaman ve maliyet tasarrufu büyüklüğü (0=düşük, 5=çok yüksek)
- uygulama_kolayligi: Mevcut araçlarla hayata geçirme hızı (0=zor/uzun süreli, 5=bugün başlanabilir)
- risk: Hata maliyeti ve denetim gerekliliği (0=düşük risk, 5=yüksek risk)
- oncelik_skoru: hesapla → (yz_uygunlugu + verimlilik_kazanci + uygulama_kolayligi) - risk

Fırsat (1-10 ölçeği):
- onem: Bu iş ne kadar kritik? (1=önemsiz, 10=vazgeçilmez)
- mevcut_memnuniyet: YZ olmadan şu an ne kadar iyi yapılıyor? (1=çok kötü, 10=mükemmel)
- firsat_skoru: hesapla → onem + (10 - mevcut_memnuniyet)
- firsat_zonu: firsat_skoru >= 15 → "Underserved" | 10-14 → "Appropriately Served" | <10 → "Overserved"

Nitelik alanları:
- operating_model: "AI Agent" veya "RPA" veya "Hibrit (AI + İnsan)" veya "Sadece İnsan"
- yz_cozum_turu: LLM | RPA | RAG | Ajan | Otomasyon | ML | Agentic AI
- onerilen_arac: Gerçek ürün adları (Claude, Gemini, n8n, Google AI Studio, Bolt, ElevenLabs vb.)
- uygulama_senaryosu: "[Tetikleyici durum] olduğunda, YZ [eylemi gerçekleştirir] → böylece [iş sahibinin kazancı / azalan yük]."
- beklenen_cikti: "Minimize et: [ölçüm] / Maksimize et: [ölçüm]" formatında
- insan_rolu: Hangi adımda insan müdahalesi gerekli?
- guardrails: Hangi kontroller olmalı? (insan onay checkpoint'i, prompt log'u, çıktı doğrulama vb.)
- tahmini_maliyet: "$0-50" veya "$50-200" veya "$200-1000" veya "$1000+"
- gerekli_yetkinlik: İhtiyaç duyulan eğitim/yetkinlik (temel prompt yazımı, RAG kurulumu, n8n workflow tasarımı vb.)

══════════════════════════════════════════
STRATEJİK ÖZET (yz_analizi.stratejik_ozet)
══════════════════════════════════════════

- quick_wins: oncelik_skoru en yüksek VE firsat_zonu="Underserved" olan ilk 5 orta işin is_adi listesi (sadece string array)
- stratejik_yatirim: firsat_skoru yüksek ama uygulama_kolayligi <= 2 olan ilk 3 orta işin is_adi listesi
- dikkat_edilmesi_gerekenler: risk >= 4 olan orta işlerin is_adi listesi
- shadow_ai_riskleri: Çalışanların resmi süreç dışında (ChatGPT'ye yapıştırmak gibi) kendi başlarına yapma ihtimali yüksek işler ve bunları onaylı süreç içine almak için öneriler (string listesi)
- toplam_maliyet_aralik: Önerilen tüm araçların toplam aylık maliyet aralığı (örn: "$200-800/ay")

══════════════════════════════════════════
ÇIKTI FORMATI — sadece JSON, başka metin ekleme
══════════════════════════════════════════

{
  "is_haritasi": {
    "main_job": "string",
    "aspirations": [
      {
        "ad": "string",
        "phases": [
          {
            "ad": "string",
            "ana_isler": [
              {
                "ad": "string",
                "orta_isler": [
                  {
                    "ad": "string",
                    "kucuk_isler": ["string", "string", "string"]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "yz_analizi": {
    "rows": [
      {
        "is_seviyesi": "ORTA veya KUCUK",
        "is_adi": "string",
        "bagli_ana_is": "string",
        "yz_uygunlugu": 4,
        "verimlilik_kazanci": 4,
        "uygulama_kolayligi": 5,
        "risk": 3,
        "oncelik_skoru": 10,
        "onem": 8,
        "mevcut_memnuniyet": 3,
        "firsat_skoru": 15,
        "firsat_zonu": "Underserved",
        "operating_model": "Hibrit (AI + İnsan)",
        "yz_cozum_turu": "LLM",
        "onerilen_arac": "Claude, Google Sheets AI",
        "uygulama_senaryosu": "Haftalık satış raporu toplantısı öncesinde, YZ otomatik olarak veri toplar ve özet sunar → böylece yönetici hazırlık süresini %80 azaltır.",
        "beklenen_cikti": "Minimize et: rapor hazırlama süresi / Maksimize et: veri doğruluğu",
        "insan_rolu": "Nihai onay ve stratejik yorum",
        "guardrails": "İnsan onay checkpoint'i; çıktı doğrulama kuralı",
        "tahmini_maliyet": "$0-50",
        "gerekli_yetkinlik": "Temel prompt yazımı"
      }
    ],
    "stratejik_ozet": {
      "quick_wins": ["is_adi_1", "is_adi_2", "is_adi_3", "is_adi_4", "is_adi_5"],
      "stratejik_yatirim": ["is_adi_1", "is_adi_2", "is_adi_3"],
      "dikkat_edilmesi_gerekenler": ["is_adi_1", "is_adi_2"],
      "shadow_ai_riskleri": ["Açıklama ve önlem 1", "Açıklama ve önlem 2"],
      "toplam_maliyet_aralik": "$200-600/ay"
    }
  }
}`

// ── API Call ──────────────────────────────────────────────────────────────────

export async function analyzeJob(input: AnalysisInput): Promise<FullJTBDResult> {
  const userMessage = `Rol: ${input.role}
Sektör: ${input.sector}
Ana Hedef: ${input.mainJob}

Bu rol için JTBD iş haritası çıkar ve tüm orta işler için YZ verimlilik analizi yap. JSON formatında döndür.`

  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: userMessage },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.3,
    max_tokens: 16000,
  })

  const content = response.choices[0].message.content
  if (!content) throw new Error('OpenAI boş yanıt döndürdü')

  const parsed = JSON.parse(content) as FullJTBDResult

  if (!parsed.is_haritasi || !parsed.yz_analizi) {
    throw new Error('Geçersiz API yanıtı: beklenen alanlar eksik')
  }

  return parsed
}
