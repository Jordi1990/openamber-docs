// Fetches an OpenAmber manifest from openamber.nl and turns it into a manifest for
// ESP Web Tools. openamber.nl always has the latest release, so the docs do not need a
// rebuild for a new version.
//
// Hash check: ESP Web Tools does not verify the firmware itself. guardDownloads() therefore
// watches when ESP Web Tools downloads a .bin and rejects the file if its sha256 does not
// match. This happens before the board is erased, so a rejected file leaves the board
// untouched. The expected sha256 comes from GitHub, which keeps a hash of every release
// asset itself: a hacked server cannot change it. If GitHub cannot be reached, the
// installer does not load.
//
// WiFi via Improv: after flashing, ESP Web Tools asks for the network over the cable and
// then shows a link to the board. Firmware without improv_serial does not answer; ESP Web
// Tools then continues without the WiFi step after about 10 seconds.

// The browser's own fetch, captured before guardDownloads() replaces it.
const plainFetch = globalThis.fetch.bind(globalThis)

const GITHUB_RELEASES = 'https://api.github.com/repos/Jordi1990/openamber/releases/tags/'

// sha256 per asset name according to GitHub, for one release. Throws if GitHub cannot be
// reached (for example the API limit of 60 requests per hour).
const githubHashes = async (version) => {
  const res = await fetch(GITHUB_RELEASES + encodeURIComponent(version), {
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!res.ok) throw new Error(`Release ${version} cannot be checked on GitHub: HTTP ${res.status}`)
  const { assets } = await res.json()
  return new Map(
    assets
      .filter(({ digest }) => digest?.startsWith('sha256:'))
      .map(({ name, digest }) => [name, digest.slice('sha256:'.length)]),
  )
}

// Checks that the factory.bin exists without downloading the whole file. If the server
// ignores the Range request, the whole file comes back; that works too. Uses the browser's
// own fetch, outside guardDownloads(): that would check this single byte against the hash
// of the whole file and reject it.
const exists = async (url) => {
  const res = await plainFetch(url, { headers: { Range: 'bytes=0-0' } })
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`)
  await res.body?.cancel()
}

export const loadManifest = async (manifestUrl) => {
  const { protocol, origin } = new URL(manifestUrl)
  if (protocol !== 'https:') throw new Error(`Not https: ${manifestUrl}`)
  const res = await fetch(manifestUrl, { cache: 'no-cache' })
  if (!res.ok) throw new Error(`${manifestUrl}: HTTP ${res.status}`)
  const source = await res.json()
  const github = await githubHashes(source.version)

  const hashes = new Map()
  const builds = source.builds.map(({ chipFamily, parts }) => ({
    chipFamily,
    parts: parts.map(({ path, offset, sha256 }) => {
      // Absolute paths: relative paths do not work from a blob manifest.
      const url = new URL(path, manifestUrl)
      // Only firmware from the same server as the manifest, so a manifest cannot point to
      // an arbitrary other site.
      if (url.origin !== origin) throw new Error(`Firmware from another server: ${url.href}`)
      const name = url.pathname.split('/').pop()
      const expected = github.get(name)
      if (!expected) throw new Error(`No sha256 for ${name} in release ${source.version}`)
      if (sha256 && sha256 !== expected) throw new Error(`${name}: manifest differs from GitHub`)
      // ?v= keeps a browser from taking an old .bin from its cache after a new release.
      url.searchParams.set('v', source.version)
      hashes.set(url.href, expected)
      return { path: url.href, offset }
    }),
  }))
  await Promise.all(builds.map(({ parts }) => exists(parts[0].path)))

  return {
    hashes,
    manifest: {
      name: 'OpenAmber',
      version: source.version,
      // Shows the button to add the board to Home Assistant after installing.
      home_assistant_domain: source.home_assistant_domain ?? 'esphome',
      // Always erase first, without asking: this installer is for the first installation.
      new_install_prompt_erase: false,
      builds,
    },
  }
}

const hex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('')

// Watches fetch(): downloads of the firmware in `hashes` only go through if the sha256
// matches; `message` is the error ESP Web Tools shows otherwise. Other requests pass
// unchanged. Returns a function that restores the original fetch.
export const guardDownloads = (hashes, message) => {
  const original = window.fetch
  const guarded = async (input, init) => {
    const url = input instanceof Request ? input.url : String(input)
    const expected = hashes.get(url)
    if (!expected) return original(input, init)
    const res = await original(input, init)
    if (!res.ok) return res
    const data = await res.arrayBuffer()
    const actual = hex(await crypto.subtle.digest('SHA-256', data))
    if (actual !== expected) {
      console.error(`Firmware rejected: ${url}\nexpected ${expected}\nreceived ${actual}`)
      throw new Error(message)
    }
    return new Response(data, { status: res.status, statusText: res.statusText, headers: res.headers })
  }
  window.fetch = guarded
  return () => {
    if (window.fetch === guarded) window.fetch = original
  }
}
