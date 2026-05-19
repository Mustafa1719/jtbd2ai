import * as XLSX from 'xlsx'
import type { FullJTBDResult, YZRow } from './claude'

function firsatZonuEmoji(zon: string) {
  if (zon === 'Underserved') return '🔴 Underserved'
  if (zon === 'Appropriately Served') return '🟡 Appropriately Served'
  return '🟢 Overserved'
}

function buildYZSheet(rows: YZRow[]) {
  const headers = [
    'İş Seviyesi',
    'İş Adı',
    'Bağlı Ana İş / Orta İş',
    'YZ Uygunluğu (0-5)',
    'Verimlilik Kazancı (0-5)',
    'Uygulama Kolaylığı (0-5)',
    'Risk (0-5)',
    'Öncelik Skoru',
    'Önem (1-10)',
    'Mevcut Memnuniyet (1-10)',
    'Fırsat Skoru',
    'Fırsat Zonu',
    'Operating Model',
    'YZ Çözüm Türü',
    'Önerilen Araç(lar)',
    'Uygulama Senaryosu',
    'Beklenen Çıktı',
    'İnsan Rolü',
    'Guardrails / Kontrol',
    'Tahmini Aylık Maliyet',
    'Gerekli Yetkinlik',
  ]

  const dataRows = rows.map(r => [
    r.is_seviyesi === 'KUCUK' ? 'Küçük İş' : 'Orta İş',
    r.is_adi,
    r.bagli_ana_is,
    r.yz_uygunlugu,
    r.verimlilik_kazanci,
    r.uygulama_kolayligi,
    r.risk,
    r.oncelik_skoru,
    r.onem,
    r.mevcut_memnuniyet,
    r.firsat_skoru,
    firsatZonuEmoji(r.firsat_zonu),
    r.operating_model,
    r.yz_cozum_turu,
    r.onerilen_arac,
    r.uygulama_senaryosu,
    r.beklenen_cikti,
    r.insan_rolu,
    r.guardrails,
    r.tahmini_maliyet,
    r.gerekli_yetkinlik,
  ])

  return XLSX.utils.aoa_to_sheet([headers, ...dataRows])
}

function buildStrategikSheet(result: FullJTBDResult) {
  const { stratejik_ozet } = result.yz_analizi
  const rows = result.yz_analizi.rows

  function findRow(isAdi: string) {
    return rows.find(r => r.is_adi === isAdi)
  }

  const data: (string | number)[][] = []

  data.push(['STRATEJİK ÖZET'])
  data.push([])

  // Quick Wins
  data.push(['TOP 5 HIZLI KAZANIM (Quick Wins)'])
  data.push(['#', 'İş Adı', 'Öncelik Skoru', 'Fırsat Skoru', 'Önerilen Araç'])
  stratejik_ozet.quick_wins.slice(0, 5).forEach((isAdi, i) => {
    const row = findRow(isAdi)
    data.push([
      i + 1,
      isAdi,
      row?.oncelik_skoru ?? '',
      row?.firsat_skoru ?? '',
      row?.onerilen_arac ?? '',
    ])
  })

  data.push([])

  // Stratejik Yatırım
  data.push(['TOP 3 STRATEJİK YATIRIM'])
  data.push(['#', 'İş Adı', 'Fırsat Skoru', 'Uygulama Kolaylığı', 'Önerilen Araç'])
  stratejik_ozet.stratejik_yatirim.slice(0, 3).forEach((isAdi, i) => {
    const row = findRow(isAdi)
    data.push([
      i + 1,
      isAdi,
      row?.firsat_skoru ?? '',
      row?.uygulama_kolayligi ?? '',
      row?.onerilen_arac ?? '',
    ])
  })

  data.push([])

  // Dikkat Edilmesi Gerekenler
  data.push(['DİKKAT EDİLMESİ GEREKENLER (Risk ≥ 4)'])
  data.push(['İş Adı', 'Risk Skoru', 'Guardrails'])
  stratejik_ozet.dikkat_edilmesi_gerekenler.forEach(isAdi => {
    const row = findRow(isAdi)
    data.push([isAdi, row?.risk ?? '', row?.guardrails ?? ''])
  })

  data.push([])

  // Shadow AI
  data.push(['SHADOW AI RİSKLERİ'])
  stratejik_ozet.shadow_ai_riskleri.forEach(risk => {
    data.push([risk])
  })

  data.push([])

  // Maliyet
  data.push(['TOPLAM TAHMİNİ AYLIK MALİYET'])
  data.push([stratejik_ozet.toplam_maliyet_aralik])

  return XLSX.utils.aoa_to_sheet(data)
}

function applyColumnWidths(ws: XLSX.WorkSheet, widths: number[]) {
  ws['!cols'] = widths.map(w => ({ wch: w }))
}

export function exportToExcel(result: FullJTBDResult, role: string, sector: string) {
  const wb = XLSX.utils.book_new()

  // Sheet 1: YZ Verimlilik Analizi
  const yzSheet = buildYZSheet(result.yz_analizi.rows)
  applyColumnWidths(yzSheet, [12, 30, 25, 18, 20, 20, 12, 15, 12, 22, 13, 22, 20, 16, 25, 60, 40, 30, 40, 22, 30])
  XLSX.utils.book_append_sheet(wb, yzSheet, 'YZ Verimlilik Analizi')

  // Sheet 2: Stratejik Özet
  const stratSheet = buildStrategikSheet(result)
  applyColumnWidths(stratSheet, [5, 40, 15, 18, 30])
  XLSX.utils.book_append_sheet(wb, stratSheet, 'Özet & Stratejik Öneriler')

  // Dosya adı
  const safeName = `${role}_${sector}`.replace(/[^a-zA-Z0-9ğüşıöçĞÜŞİÖÇ]/g, '_').slice(0, 30)
  const date = new Date().toISOString().slice(0, 10)
  const fileName = `JTBD_YZ_Analizi_${safeName}_${date}.xlsx`

  XLSX.writeFile(wb, fileName)
}
