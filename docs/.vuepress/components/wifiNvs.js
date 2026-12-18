// Maakt in de browser een NVS-page met de WiFi-gegevens, in het formaat waarin ESPHome
// ze zelf opslaat. Meegeflasht op de plek van de nvs-partitie leest de firmware ze bij de
// eerste start, alsof ze via het display of de captive portal zijn ingevuld.
//
// ESPHome: wifi_component.cpp (sleutel en SavedWifiSettings), esp32/preferences.cpp (namespace).
// De sleutel is vast zolang er in de YAML geen eigen netwerk onder `wifi:` staat.
const NAMESPACE = 'esphome'
const WIFI_KEY = '88491487'
const SSID_SIZE = 33
const PASSWORD_SIZE = 65

const PAGE_SIZE = 4096
const ENTRY_SIZE = 32
const FIRST_ENTRY = 64
const TYPE_U8 = 0x01
const TYPE_BLOB_DATA = 0x42
const TYPE_BLOB_INDEX = 0x48

const utf8 = new TextEncoder()

// CRC-32 zoals de ESP32-ROM hem voor NVS gebruikt (startwaarde 0 in plaats van 0xffffffff).
const crc32 = (bytes) => {
  let crc = 0
  for (const byte of bytes) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0)
  }
  return ~crc >>> 0
}

export const controleerWifi = (ssid, password) => {
  if (!ssid) return password ? 'Vul ook de naam van je WiFi-netwerk in.' : ''
  if (utf8.encode(ssid).length > 32) return 'De netwerknaam is te lang (maximaal 32 tekens).'
  const length = utf8.encode(password).length
  if (length > 0 && length < 8) return 'Een WiFi-wachtwoord heeft minstens 8 tekens.'
  if (length > 64) return 'Het WiFi-wachtwoord is te lang (maximaal 64 tekens).'
  return ''
}

export const maakWifiNvs = (ssid, password) => {
  const settings = new Uint8Array(SSID_SIZE + PASSWORD_SIZE)
  settings.set(utf8.encode(ssid), 0)
  settings.set(utf8.encode(password), SSID_SIZE)

  const page = new Uint8Array(PAGE_SIZE).fill(0xff)
  const view = new DataView(page.buffer)
  let entry = 0

  const addEntry = ({ ns, type, chunk = 0xff, key, value, data }) => {
    const start = FIRST_ENTRY + entry * ENTRY_SIZE
    const span = 1 + Math.ceil((data?.length ?? 0) / ENTRY_SIZE)
    page.set([ns, type, span, chunk], start)
    page.fill(0, start + 8, start + 24)
    page.set(utf8.encode(key), start + 8)
    value(start + 24)
    if (data) page.set(data, start + ENTRY_SIZE)
    const header = page.slice(start, start + ENTRY_SIZE)
    view.setUint32(start + 4, crc32([...header.slice(0, 4), ...header.slice(8)]), true)
    // Bitmap: twee bits per entry, 11 = leeg en 10 = beschreven.
    for (let i = entry; i < entry + span; i++) page[32 + (i >> 2)] &= ~(1 << ((i & 3) * 2))
    entry += span
  }

  // Page header: actief, volgnummer 0, NVS-versie 2.
  view.setUint32(0, 0xfffffffe, true)
  view.setUint32(4, 0, true)
  page[8] = 0xfe
  view.setUint32(28, crc32(page.slice(4, 28)), true)

  addEntry({ ns: 0, type: TYPE_U8, key: NAMESPACE, value: (at) => { page[at] = 1 } })
  addEntry({
    ns: 1, type: TYPE_BLOB_DATA, chunk: 0, key: WIFI_KEY, data: settings,
    value: (at) => {
      view.setUint16(at, settings.length, true)
      view.setUint32(at + 4, crc32(settings), true)
    },
  })
  addEntry({
    ns: 1, type: TYPE_BLOB_INDEX, key: WIFI_KEY,
    value: (at) => {
      view.setUint32(at, settings.length, true)
      page.set([1, 0], at + 4)
    },
  })
  return page
}
