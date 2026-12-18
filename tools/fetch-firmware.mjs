// Haalt de nieuwste stabiele OpenAmber-release op voor de installatieknop in de docs.
//
// De knop leest eerst van openamber.nl. Dit is de reserve voor als dat niet lukt:
// GitHub Releases stuurt geen CORS-headers, dus de browser mag de firmware daar niet
// rechtstreeks ophalen. Daarom zetten we manifest en factory.bin's naast de site zelf.
//
// Gebruik: npm run firmware           (nieuwste stabiele release)
//          npm run firmware -- 1.0.0  (een specifieke versie)
import { createHash } from 'node:crypto'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { basename, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const API = 'https://api.github.com/repos/Jordi1990/openamber/releases'
const OUT = fileURLToPath(new URL('../docs/.vuepress/public/firmware/', import.meta.url))

const tag = process.argv[2]
const res = await fetch(tag ? `${API}/tags/${tag}` : `${API}/latest`, {
  headers: {
    Accept: 'application/vnd.github+json',
    // In GitHub Actions: de token van de workflow, tegen de API-limiet van gedeelde runners.
    ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
  },
})
if (!res.ok) throw new Error(`Release ${tag ?? 'latest'}: HTTP ${res.status}`)
const release = await res.json()

// Alles komt uit deze ene release, ook als er intussen een nieuwe verschijnt.
// GitHub houdt zelf van elk bestand een sha256 bij (`digest`). Daartegen controleren we,
// zodat een gewijzigd bestand of manifest in de release niet ongemerkt door kan.
const assets = new Map(release.assets.map((asset) => [asset.name, asset]))
const download = async (name) => {
  const asset = assets.get(name)
  if (!asset) throw new Error(`${name} staat niet in release ${release.tag_name}`)
  if (!asset.digest?.startsWith('sha256:')) throw new Error(`${name}: GitHub geeft geen sha256`)
  const res = await fetch(asset.browser_download_url)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  const data = Buffer.from(await res.arrayBuffer())
  const actual = createHash('sha256').update(data).digest('hex')
  if (`sha256:${actual}` !== asset.digest) throw new Error(`${name}: checksum klopt niet met GitHub`)
  return { data, sha256: actual }
}

const source = JSON.parse((await download('openamber.manifest.json')).data)

const files = new Map()
for (const { chipFamily, parts } of source.builds) {
  for (const { path, sha256 } of parts) {
    if (path !== basename(path)) throw new Error(`Onverwacht pad in manifest: ${path}`)
    const { data, sha256: actual } = await download(path)
    if (actual !== sha256) throw new Error(`${path}: checksum klopt niet met het manifest`)
    files.set(path, data)
    console.log(`${chipFamily.padEnd(9)} ${path} (${(data.length / 1048576).toFixed(1)} MB)`)
  }
}

// Het manifest gaat ongewijzigd mee: de installatieknop zet het in de browser om
// (zie docs/.vuepress/components/firmwareManifest.js), net als dat van openamber.nl.
await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })
for (const [name, data] of files) await writeFile(join(OUT, name), data)
await writeFile(join(OUT, 'manifest.json'), JSON.stringify(source, null, 2) + '\n')
console.log(`OpenAmber ${source.version} klaar in docs/.vuepress/public/firmware`)
