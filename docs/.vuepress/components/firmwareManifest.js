// Haalt het OpenAmber-manifest op en maakt er een manifest voor ESP Web Tools van.
//
// Eerst openamber.nl: daar staat altijd de nieuwste release, zonder dat de docs opnieuw
// gebouwd hoeven te worden. Lukt dat niet (geen CORS-header, factory.bin ontbreekt, geen
// release op GitHub om tegen te controleren of de server is onbereikbaar), dan de kopie
// die `npm run firmware` bij de build in public/firmware zet.
//
// Hashcontrole: ESP Web Tools controleert de firmware zelf niet. Daarom kijkt
// bewaakDownloads() mee als ESP Web Tools een .bin downloadt, en keurt het bestand af als
// de sha256 niet klopt. Dat gebeurt vóór het wissen van het board, dus een afgekeurd
// bestand laat het board ongemoeid. De verwachte sha256 komt van GitHub, dat van elk
// release-bestand zelf een hash bijhoudt: een gehackte server kan die niet aanpassen.
//
// WiFi via Improv: na het flashen vraagt ESP Web Tools via de kabel om het netwerk en
// toont het daarna een link naar het board. Dat vraagt firmware met improv_serial (en
// seriële logging aan). Tot die release er is, staat het uit: dan slaat ESP Web Tools de
// stap over en stel je WiFi in op het display.
// Aanzetten: zet IMPROV op true en zet de stappen in docs/installatie/firmware-flashen.md
// aan (die staan daar in een commentaarblok).
const IMPROV = false

const GITHUB_RELEASES = 'https://api.github.com/repos/Jordi1990/openamber/releases/tags/'

// sha256 per bestandsnaam volgens GitHub, voor één release. undefined als GitHub niet te
// bereiken is (bijvoorbeeld de API-limiet van 60 opvragingen per uur).
const githubHashes = async (versie) => {
  try {
    const res = await fetch(GITHUB_RELEASES + encodeURIComponent(versie), {
      headers: { Accept: 'application/vnd.github+json' },
    })
    if (!res.ok) return undefined
    const { assets } = await res.json()
    return new Map(
      assets
        .filter(({ digest }) => digest?.startsWith('sha256:'))
        .map(({ name, digest }) => [name, digest.slice('sha256:'.length)]),
    )
  } catch {
    return undefined
  }
}

// Controleert of de factory.bin er is, zonder het hele bestand op te halen. Negeert de
// server het Range-verzoek, dan komt het hele bestand terug; dat werkt ook.
const bestaat = async (url) => {
  const res = await fetch(url, { headers: { Range: 'bytes=0-0' } })
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  await res.body?.cancel()
}

// eigenSite: de kopie op de docs-site zelf. Die is bij de build al tegen GitHub
// gecontroleerd, dus daar mag de sha256 uit het manifest dienen als GitHub niet reageert.
// Voor een andere server is GitHub verplicht.
const laadVan = async (manifestUrl, eigenSite) => {
  const { protocol, hostname, origin } = new URL(manifestUrl)
  if (protocol !== 'https:' && hostname !== 'localhost') throw new Error(`Geen https: ${manifestUrl}`)
  const res = await fetch(manifestUrl, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`${manifestUrl}: HTTP ${res.status}`)
  const bron = await res.json()

  const github = await githubHashes(bron.version)
  if (!github && !eigenSite) throw new Error(`Release ${bron.version} niet te controleren op GitHub`)

  const hashes = new Map()
  const builds = bron.builds.map(({ chipFamily, parts }) => ({
    chipFamily,
    parts: parts.map(({ path, offset, sha256 }) => {
      // Absolute paden: vanuit een blob-manifest werken relatieve paden niet.
      const url = new URL(path, manifestUrl)
      // Alleen firmware van dezelfde server als het manifest, zodat een manifest niet naar
      // een willekeurige andere site kan verwijzen.
      if (url.origin !== origin) throw new Error(`Firmware van andere server: ${url.href}`)
      const naam = url.pathname.split('/').pop()
      const verwacht = github ? github.get(naam) : sha256
      if (!verwacht) throw new Error(`Geen sha256 voor ${naam} in release ${bron.version}`)
      if (github && sha256 && sha256 !== verwacht) throw new Error(`${naam}: manifest wijkt af van GitHub`)
      // ?v= voorkomt dat een browser na een nieuwe release een oude .bin uit de cache pakt.
      url.searchParams.set('v', bron.version)
      hashes.set(url.href, verwacht)
      return { path: url.href, offset }
    }),
  }))
  await Promise.all(builds.map(({ parts }) => bestaat(parts[0].path)))

  return {
    hashes,
    manifest: {
      name: 'OpenAmber',
      version: bron.version,
      // Toont na de installatie de knop om het board aan Home Assistant toe te voegen.
      home_assistant_domain: bron.home_assistant_domain ?? 'esphome',
      // Altijd eerst wissen, zonder vraag: deze knop is voor de eerste installatie.
      new_install_prompt_erase: false,
      // 0 = niet wachten op Improv na de installatie (zie IMPROV bovenaan).
      ...(!IMPROV && { new_install_improv_wait_time: 0 }),
      builds,
    },
  }
}

export const laadManifest = async (bronnen) => {
  for (const bron of bronnen) {
    try {
      const url = new URL(bron, location.href)
      return await laadVan(url.href, url.origin === location.origin)
    } catch (e) {
      console.warn(`Firmware niet te laden van ${bron}:`, e)
    }
  }
  throw new Error('Geen firmwarebron bereikbaar')
}

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')

// Kijkt mee met fetch(): downloads van de firmware in `hashes` gaan pas door als de
// sha256 klopt. Andere verzoeken gaan ongewijzigd door. Geeft een functie terug die de
// oorspronkelijke fetch terugzet.
export const bewaakDownloads = (hashes) => {
  const origineel = window.fetch
  const bewaakt = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input)
    const verwacht = hashes.get(url)
    if (!verwacht) return origineel(input, init)
    const res = await origineel(input, init)
    if (!res.ok) return res
    const data = await res.arrayBuffer()
    const echt = hex(await crypto.subtle.digest('SHA-256', data))
    if (echt !== verwacht) {
      console.error(`Firmware afgekeurd: ${url}\nverwacht ${verwacht}\nontvangen ${echt}`)
      throw new Error('De firmware klopt niet met de officiële release en is niet geïnstalleerd. Je board is niet gewijzigd.')
    }
    return new Response(data, { status: res.status, statusText: res.statusText, headers: res.headers })
  }
  window.fetch = bewaakt
  return () => {
    if (window.fetch === bewaakt) window.fetch = origineel
  }
}
