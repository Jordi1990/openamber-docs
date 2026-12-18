// Haalt het OpenAmber-manifest op en maakt er een manifest voor ESP Web Tools van.
//
// Eerst openamber.nl: daar staat altijd de nieuwste release, zonder dat de docs opnieuw
// gebouwd hoeven te worden. Lukt dat niet (geen CORS-header, factory.bin ontbreekt of
// de server is onbereikbaar), dan de kopie die `npm run firmware` bij de build in
// public/firmware zet.

// Boven 16 MB (het P4-board) geen WiFi-gegevens meeschrijven: of de flasher in de
// browser daar goed schrijft, is niet getest.
const NVS_MAX_OFFSET = 0x1000000

// De partitietabel van een ESP32-image staat op 0x8000; elke entry is 32 bytes en
// begint met de magic 0x50aa. NVS is type 1 (data), subtype 2.
const PARTITION_TABLE = 0x8000
const PARTITION_TABLE_SIZE = 0xc00

export const zoekNvsOffset = (bytes, start = 0) => {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  for (let at = PARTITION_TABLE - start; at + 32 <= bytes.length; at += 32) {
    if (view.getUint16(at, true) !== 0x50aa) break
    const offset = view.getUint32(at + 4, true)
    if (bytes[at + 2] === 1 && bytes[at + 3] === 2) return offset < NVS_MAX_OFFSET ? offset : undefined
  }
  return undefined
}

// Leest alleen de partitietabel uit de factory.bin (Range-request). Negeert de server
// het Range-verzoek, dan komt het hele bestand terug; dat werkt ook.
// Gooit een fout als het bestand er niet is: dan is deze bron niet bruikbaar.
const leesNvsOffset = async (url) => {
  const res = await fetch(url, {
    headers: { Range: `bytes=${PARTITION_TABLE}-${PARTITION_TABLE + PARTITION_TABLE_SIZE - 1}` },
  })
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  const bytes = new Uint8Array(await res.arrayBuffer())
  return zoekNvsOffset(bytes, res.status === 206 ? PARTITION_TABLE : 0)
}

const laadVan = async (manifestUrl) => {
  const res = await fetch(manifestUrl, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`${manifestUrl}: HTTP ${res.status}`)
  const bron = await res.json()

  const builds = await Promise.all(
    bron.builds.map(async ({ chipFamily, parts }) => {
      // Absolute paden: vanuit een blob-manifest werken relatieve paden niet.
      // ?v= voorkomt dat een browser na een nieuwe release een oude .bin uit de cache pakt.
      const absoluut = parts.map(({ path, offset }) => {
        const url = new URL(path, manifestUrl)
        url.searchParams.set('v', bron.version)
        return { path: url.href, offset }
      })
      const nvs_offset = await leesNvsOffset(absoluut[0].path)
      return { chipFamily, nvs_offset, parts: absoluut }
    }),
  )

  return {
    name: 'OpenAmber',
    version: bron.version,
    // De firmware heeft geen Improv (seriële logging staat uit): niet op wachten.
    new_install_improv_wait_time: 0,
    // Altijd eerst wissen, zonder vraag: deze knop is voor de eerste installatie.
    new_install_prompt_erase: false,
    builds,
  }
}

export const laadManifest = async (bronnen) => {
  for (const bron of bronnen) {
    try {
      return await laadVan(new URL(bron, location.href).href)
    } catch (e) {
      console.warn(`Firmware niet te laden van ${bron}:`, e)
    }
  }
  throw new Error('Geen firmwarebron bereikbaar')
}
