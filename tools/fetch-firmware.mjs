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

const REPO = 'https://github.com/Jordi1990/openamber/releases'
const OUT = fileURLToPath(new URL('../docs/.vuepress/public/firmware/', import.meta.url))

const tag = process.argv[2]
const base = tag ? `${REPO}/download/${tag}` : `${REPO}/latest/download`

const download = async (name) => {
  const res = await fetch(`${base}/${name}`)
  if (!res.ok) throw new Error(`${name}: HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

const source = JSON.parse(await download('openamber.manifest.json'))

const files = new Map()
for (const { chipFamily, parts } of source.builds) {
  for (const { path, sha256 } of parts) {
    if (path !== basename(path)) throw new Error(`Onverwacht pad in manifest: ${path}`)
    const data = await download(path)
    const actual = createHash('sha256').update(data).digest('hex')
    if (actual !== sha256) throw new Error(`${path}: checksum klopt niet`)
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
