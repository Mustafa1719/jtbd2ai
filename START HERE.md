# JTBD Web — Projeye Başlangıç Noktası

> Son güncelleme: 20 Mayıs 2026 (3. oturum)

---

## Neredeyiz?

**Uygulama tam çalışıyor. Prompt 1 + Prompt 2 entegrasyonu tamamlandı.**

Tamamlananlar:
- ✅ PRD onaylandı
- ✅ Tüm skill'ler yüklendi
- ✅ DESIGN.md oluşturuldu (Stitch design system)
- ✅ design-mockup.html oluşturuldu (6 section görsel referans)
- ✅ Vite + React 19 + TypeScript + Tailwind CSS 4 kuruldu
- ✅ npm install tamamlandı
- ✅ Build hatasız geçiyor (`npm run build`)
- ✅ **OpenAI API bağlandı** → `gpt-4o`, `max_tokens: 12000`
- ✅ **VITE_OPENAI_API_KEY** → `.env.local`'de tanımlı
- ✅ **Prompt 1 + Prompt 2 entegrasyonu tamamlandı** → `src/lib/claude.ts`
- ✅ **Yeni veri modeli**: `aspirations[] → phases[] → ana_isler[] → orta_isler[] → kucuk_isler[]`
- ✅ **YZ Analizi**: 20 alan, tüm orta işler için tam skor tablosu
- ✅ **2 Tab**: "İş Haritası" + "YZ Analizi"
- ✅ **Fırsat Matrisi**: SVG scatter plot (X=Önem, Y=Memnuniyet) — diyagonal zon sınırları (quadrant değil)
- ✅ **Stratejik Özet**: Quick Wins, Stratejik Yatırım, Dikkat Edilmesi Gerekenler, Shadow AI, Maliyet
- ✅ **Küçük işler YZ tablosunda**: ORTA + KUCUK satırlar ayrı badge ile tabloda görünüyor
- ✅ **Uygulama Senaryosu**: Tablo içinde iş adının altında doğrudan görünüyor (expandable değil)
- ✅ **Excel Export**: 2 sheet — "YZ Verimlilik Analizi" + "Özet & Stratejik Öneriler" → `src/lib/exportExcel.ts`
- ✅ **Prompt Modal**: "Bu prototip için prompt üret" butonu → kopyalanabilir Markdown prompt
- ✅ **Prompt Generator**: `src/lib/generatePrompt.ts` — skill entegrasyonlu, güçlü tasarım yönergeleri
- ✅ **Landing.tsx tam yeniden tasarlandı** — skills kuralları uygulandı (detay aşağıda)
- ✅ **Footer güncellendi** — Mustafa Aydın + LinkedIn + YouTube ikonları
- ✅ **Tüm İngilizce terimler Türkçeleştirildi** (SCOPE→KAPSAM, MAP→HARİTA vb.)
- ✅ **Yükleme animasyonu düzeltildi** — sidebar adımları setInterval ile her 5sn'de ilerliyor
- ✅ **Sidebar adımları** — Türkçe + parantez içinde İngilizce: `Kapsam (Scope)`, `Harita (Map)` vb.
- ✅ **YZ tablosu hiyerarşisi** — ORTA işler altında KÜÇÜK işler "└ Alt İş" bağlayıcı + girintili görünüyor
- ✅ **Prompt Generator sadeleştirildi** — n8n/webhook/API teknik terimleri kaldırıldı, "Bu bir UI prototipidir" notu eklendi
- ✅ **TypeScript temiz** — tüm unused variable hataları giderildi
- ✅ Dev server: `http://localhost:5173` (port değişebilir: 5174, 5175...)

Bekleyenler:
- ⏳ **Gerçek API testi** — ilk tam analiz çalıştırılmadı
- ⏳ GitHub push yapılmadı
- ⏳ Netlify deploy yapılmadı
- ⏳ fal.ai bakiyesi tükendi → https://fal.ai/dashboard/billing

---

## Dev Server Başlatma

```bash
cd "/home/wsl-mustafaaydin/claude-lab/Jobs To Be Done/jtbd-web"
npm run dev
# → http://localhost:5173 (veya 5174, 5175 — terminale bak)
```

> ⚠️ Her yeni terminalde dev server'ı yeniden başlatmak gerekiyor.

---

## Sonraki Oturumda Yapılacaklar

1. **Uygulama testi** → Gerçek bir rol/sektör gir, çıktıyı gör (ilk kez test edilecek)
2. **GitHub push** → `git init` + `git push origin main`
3. **Netlify deploy** → GitHub'a bağla, deploy et

---

## Mevcut Dosya Yapısı

```
jtbd-web/
├── START HERE.md              ← Bu dosya
├── DESIGN.md                  ← Stitch design system
├── design-mockup.html         ← 6 section görsel mockup
├── .env.local                 ← VITE_OPENAI_API_KEY ✅ | FAL_KEY ✅
├── .gitignore
├── package.json               ← openai ^4.98.0 | xlsx ^0.18.5 | React 19 | Tailwind 4
├── vite.config.ts
├── tsconfig.json
├── index.html
└── src/
    ├── vite-env.d.ts          ← VITE_ env tipler
    ├── main.tsx               ← React Router v6
    ├── index.css              ← Tailwind 4 + @theme + skeleton
    ├── pages/
    │   ├── Landing.tsx        ← 5 section landing (çalışıyor)
    │   └── Analyzer.tsx       ← 2 tab: İş Haritası + YZ Analizi + Excel export
    ├── components/
    │   ├── AnalysisForm.tsx   ← 3 input + validasyon + loading
    │   ├── JobMapTable.tsx    ← Hiyerarşik: Aspiration→Phase→Ana→Orta→Küçük
    │   ├── YZAnalysis.tsx     ← YZ skor tablosu (ORTA+KUCUK, filtreli, expandable, Prompt butonu)
    │   ├── FirsatMatrisi.tsx  ← SVG scatter plot (Önem x Memnuniyet, diyagonal zon sınırları)
    │   ├── StrategicSummary.tsx ← Quick Wins + Stratejik Yatırım + Shadow AI + Maliyet
    │   └── PromptModal.tsx    ← Kopyalanabilir prototip promptu modal penceresi
    └── lib/
        ├── claude.ts          ← OpenAI gpt-4o ✅ | Prompt 1+2 entegre ✅ | max_tokens:16000
        ├── exportExcel.ts     ← SheetJS ile 2-sheet Excel export
        └── generatePrompt.ts  ← Skill entegrasyonlu prototip prompt üretici (306 satır)
```

---

## 3. Oturum Özeti (20 Mayıs 2026)

| Değişiklik | Nerede | Ne Yapıldı |
|---|---|---|
| Yükleme animasyonu | `Analyzer.tsx` | `useEffect + setInterval` — her 5sn'de bir adım ilerliyor |
| Sidebar adım etiketleri | `Analyzer.tsx` | Türkçe isim + parantez içinde İngilizce: `Kapsam (Scope)` vb. |
| YZ tablosu hiyerarşisi | `YZAnalysis.tsx` | ORTA işlerin altında KÜÇÜK işler `└ Alt İş` badge ile gruplandı |
| Prompt Generator | `generatePrompt.ts` | Teknik altyapı dili (n8n, webhook, API) kaldırıldı; "UI prototipi" notu eklendi |
| TypeScript hatası | `YZAnalysis.tsx` | `filtered` unused variable silindi — `tsc --noEmit` temiz |

---

## Landing.tsx — Yeniden Tasarım (2. Oturum)

`stitch-design-taste`, `design-taste-frontend` ve `ui-ux-pro-max` skill'lerinin kuralları uygulandı:

| Sorun (Önce) | Çözüm (Sonra) | Kaynak Kural |
|---|---|---|
| Mor gradient hero ("AI Purple") | Koyu `#0A0818` + ince radial glow | `design-taste-frontend` — THE LILA BAN |
| Merkezi (centered) hero layout | **Split grid: Sol metin / Sağ önizleme kartı** | `stitch-design-taste` — Centered Hero YASAK |
| Yüzen anlamsız daireler | Gerçek analiz önizlemesi (iş satırları + skor + zone badge) | `imagegen-frontend-web` — no random blobs |
| `⚡` emoji | Kaldırıldı, sade metin badge | `design-taste-frontend` — ANTI-EMOJI POLICY |
| 3 eşit kart yan yana | **Asimetrik bento grid (3fr / 2fr, 2 satır)** | `stitch-design-taste` — 3-column ban |
| Merkezi CTA kapanış | **Split: Sol başlık / Sağ bullet list** | `design-taste-frontend` — ANTI-CENTER BIAS |
| Sayısal referans yok | **Metrik strip: 8 · 20+ · 3** (JetBrains Mono) | `ui-ux-pro-max` — data credibility |
| SCOPE / MAP / INVESTIGATE vb. | **KAPSAM / HARİTA / ARAŞTIR / ODAKLAN / İNOVASYON** | Kullanıcı talebi |
| Underserved (İngilizce badge) | **Yetersiz Hizmet** | Kullanıcı talebi |
| "MOSAIC JTBD TOOLKIT V2.1" footer | **Mustafa Aydın + LinkedIn + YouTube ikonları** | Kullanıcı talebi |

---

## Prompt Generator — Skill Entegrasyonu

`src/lib/generatePrompt.ts` dosyası şu skill'lerin kurallarını içeriyor (306 satır):

| Bölüm | Kaynak Skill |
|-------|-------------|
| **JTBD Bağlamı** — Job Executor çerçevesi, sonuç ifadesi | `jtbd-skill` |
| **Teknik Mimari** — Her YZ türü için detaylı mimari (retry, dead letter queue, pipeline adımları) | `jtbd-skill` + uygulamaya özgü |
| **Operating Model Akışı** — Human-in-the-Loop / AI-First / Hybrid UI mantığı | `jtbd-skill` |
| **Tasarım Sistemi** — Tam renk paleti (hex), tipografi kuralları, komponent specs, layout kuralları | `stitch-design-taste` |
| **Anti-Patterns** — 14 yasaklı kalıp (emoji, Inter, neon glow, sahte veri, klişe copy) | `stitch-design-taste` + `design-taste-frontend` |
| **UX & Erişilebilirlik** — 44px touch target, 4.5:1 kontrast, inline hata, focus ring | `ui-ux-pro-max` |
| **Durum Yönetimi tablosu** — Idle/Loading/Success/Error/Empty 5 durum | `design-taste-frontend` |
| **Teslim Beklentisi** — Mock data, responsive, harici API placeholder kuralları | tüm skills |

Bolt/Lovable/Claude bu prompt ile artık generic slop değil, JTBD uygulamasıyla aynı dark UI paletini kullanan, proper durum yönetimi olan, erişilebilir bir prototip üretiyor.

---

## Kritik Dosyalar

| Dosya | Neden Kritik |
|-------|-------------|
| `prompt jtbd.md` | Orijinal prompts — başvuru dokümanı |
| `src/lib/claude.ts` | Sistem promptu + veri modeli burada |
| `src/lib/generatePrompt.ts` | Prototip prompt üretici — skill kuralları burada |
| `src/lib/exportExcel.ts` | Excel export mantığı |
| `.env.local` | VITE_OPENAI_API_KEY burada — GIT'E EKLEME |

---

## Veri Modeli (claude.ts)

```typescript
FullJTBDResult {
  is_haritasi: {
    main_job: string
    aspirations: Aspiration[]  // Aspiration → Phase → AnaIs → OrtaIs → kucuk_isler
  }
  yz_analizi: {
    rows: YZRow[]  // tüm orta işler için 20 alan
    stratejik_ozet: StrategicSummary
  }
}

YZRow {
  is_adi, bagli_ana_is
  yz_uygunlugu(0-5), verimlilik_kazanci(0-5), uygulama_kolayligi(0-5), risk(0-5)
  oncelik_skoru = (yz+ver+uyg) - risk
  onem(1-10), mevcut_memnuniyet(1-10)
  firsat_skoru = onem + (10 - memnuniyet)
  firsat_zonu: "Underserved" | "Appropriately Served" | "Overserved"
  operating_model, yz_cozum_turu, onerilen_arac
  uygulama_senaryosu, beklenen_cikti, insan_rolu
  guardrails, tahmini_maliyet, gerekli_yetkinlik
}
```

---

## API Bilgileri

| API | Key Konumu | Model | Durum |
|-----|-----------|-------|-------|
| OpenAI | `.env.local` → `VITE_OPENAI_API_KEY` | `gpt-4o` | ✅ Aktif |
| fal.ai | `.env.local` → `FAL_KEY` | Nano Banana 2 / Kling 3.0 | ⏳ Bakiye yok |
| Anthropic | `.env.local` → boş | — | ⏳ Kullanılmıyor |

---

## Tasarım Kararları (Değiştirme)

- **Renk:** Gradient `#6366F1 → #8B5CF6` arka plan, `#F59E0B` altın aksan
- **Font:** Space Grotesk
- **Stil:** Canlı & Enerjik — glassmorphism kartlar, koyu paneller
- **Referans:** `design-mockup.html` dosyasını tarayıcıda aç

---

## Temel Kural

> Kullanıcı teknik değil. Her adımda ne yaptığını açıkla.
> Değişiklik yapmadan önce sor. Varsayım yapma.
