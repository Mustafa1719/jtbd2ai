import type { YZRow } from './claude'

// ── Ana prompt üretici ────────────────────────────────────────────────────────

export function generatePrototypePrompt(
  row: YZRow,
  role: string,
  sector: string,
): string {
  const senaryo = row.uygulama_senaryosu && row.uygulama_senaryosu !== 'Zorluk anı yok'
    ? row.uygulama_senaryosu
    : null

  return `# ${row.is_adi} — Prototip Talebi

---

## Görevin Tanımı

Sen deneyimli bir geliştiricisin. Aşağıdaki iş senaryosunu demo-ready bir web uygulamasına dönüştür.

**Ne yapacaksın:** ${
    senaryo
      ? `${senaryo} Bu akışı kullanıcının ekranda adım adım görebileceği, tıklanabilir bir arayüze dönüştür.`
      : `${executor(role)} rolündeki kullanıcının "${row.is_adi.toLowerCase()}" işini yapay zeka yardımıyla daha hızlı tamamlamasını sağla.`
  }${sector ? `\n**Sektör:** ${sector} — örnek veriler ve içerik dili buna uygun olsun.` : ''}
**Hedef çıktı:** ${row.beklenen_cikti || 'Kullanıcının işi daha hızlı ve hatasız tamamlamasını sağlayan somut bir sonuç.'}

> Bu bir UI prototipidir. Gerçek API veya servis bağlantısı gerekmez — tüm yapay zeka işlemleri simüle edilecek. Gerçekçi örnek verilerle çalış.

---

## Kullanıcı Akışı

Uygulamada şu adımlar sırayla gerçekleşsin:

1. **Başlangıç:** Kullanıcı${senaryo ? ' senaryodaki tetikleyici durumu görür ve' : ''} işlemi başlatır.
2. **İşlem:** Yapay zeka görevi gerçekleştirir — ilerleme ekranda görünür.
3. **Sonuç:** ${row.beklenen_cikti || 'Çıktı net ve ölçülebilir biçimde gösterilir.'}
4. **Onay:** "${row.insan_rolu}" adımında sistem durur — kullanıcı **"Onayla"** veya **"Reddet"** seçer.
5. **Tamamlama:** Onay sonrası işlem tamamlandı mesajı gösterilir.

---

## Ekran Durumları

Her durumu mutlaka uygula:

| Durum | Ekranda Ne Görünür |
|-------|-------------------|
| Bekleme | Başlat butonu aktif, form dolu |
| İşleniyor | Yükleme animasyonu, buton pasif |
| Sonuç | Çıktı kartı + Onayla/Reddet butonları |
| Hata | Kırmızı uyarı mesajı (formun altında, popup değil) |

---

## Kural: ${row.guardrails}

Bu kural çiğnenirse kullanıcıya açık bir uyarı göster — ne olduğunu ve ne yapması gerektiğini belirt.

---

## UI Kuralları

- Yüklenme sırasında: skeleton loader göster, spinner değil
- Hata mesajı: input'un altında inline göster, modal açma
- Onay adımı: "Onayla" ve "Reddet" butonları her zaman görünür olsun
- Harici API gerekiyorsa: \`YOUR_API_KEY\` placeholder kullan, yorum satırında hangi servis olduğunu belirt
- Mock data: gerçekçi${sector ? `, ${sector} sektörüne uygun` : ''} örnek veriler — "Lorem ipsum", "Test", "ABC" yasak
`
}

// Yardımcı: role → executor etiketi
function executor(role: string): string {
  return role || 'İş sahibi'
}
