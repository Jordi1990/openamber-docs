<!--
  FirmwareInstaller: knop die OpenAmber via USB op een board zet (ESP Web Tools),
  met optioneel de WiFi-gegevens erbij. Die blijven in de browser: ze worden hier
  omgezet naar een stukje flashgeheugen en via de kabel meegeschreven.
  Het manifest en de firmware komen van openamber.nl, met als reserve de kopie in
  public/firmware (`npm run firmware`). Zie firmwareManifest.js.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vuepress/client'
import { laadManifest } from './firmwareManifest.js'
import { controleerWifi, maakWifiNvs } from './wifiNvs.js'

const BRONNEN = ['https://openamber.nl/openamber.manifest.json', '/firmware/manifest.json']

const status = ref('laden')
const versie = ref('')
const ssid = ref('')
const wachtwoord = ref('')
const toonWachtwoord = ref(false)
const fout = ref('')
const knop = ref(null)

let manifest = null
let urls = []

const maakUrl = (inhoud, type) => {
  const url = URL.createObjectURL(new Blob([inhoud], { type }))
  urls.push(url)
  return url
}

const ruimOp = () => {
  urls.forEach((url) => URL.revokeObjectURL(url))
  urls = []
}

onMounted(async () => {
  try {
    manifest = await laadManifest(BRONNEN.map((bron) => (bron.startsWith('/') ? withBase(bron) : bron)))
    versie.value = manifest.version
    // Pas in de browser laden: ESP Web Tools werkt niet tijdens het bouwen van de site.
    await import('esp-web-tools')
    status.value = 'klaar'
  } catch (e) {
    console.error(e)
    status.value = 'fout'
  }
})

onBeforeUnmount(ruimOp)

// Loopt vóór de klik van ESP Web Tools zelf (capture), zodat die het juiste manifest krijgt.
const bereidVoor = (event) => {
  fout.value = controleerWifi(ssid.value, wachtwoord.value)
  if (fout.value) {
    event.preventDefault()
    event.stopPropagation()
    return
  }
  ruimOp()
  const nvs = ssid.value
    ? maakUrl(maakWifiNvs(ssid.value, wachtwoord.value), 'application/octet-stream')
    : null
  const builds = manifest.builds.map(({ nvs_offset: offset, parts, ...build }) => ({
    ...build,
    parts: nvs && offset ? [...parts, { path: nvs, offset }] : parts,
  }))
  knop.value.manifest = maakUrl(JSON.stringify({ ...manifest, builds }), 'application/json')
}
</script>

<template>
  <div class="firmware-installer">
    <template v-if="status === 'klaar'">
      <div class="velden">
        <label>
          WiFi-netwerk (optioneel)
          <input v-model="ssid" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" @input="fout = ''">
        </label>
        <label>
          WiFi-wachtwoord
          <input v-model="wachtwoord" :type="toonWachtwoord ? 'text' : 'password'" autocomplete="off" autocapitalize="none" spellcheck="false" @input="fout = ''">
        </label>
        <label class="toon"><input v-model="toonWachtwoord" type="checkbox"> Toon wachtwoord</label>
      </div>
      <p v-if="fout" class="fout" role="alert">{{ fout }}</p>
      <div @click.capture="bereidVoor">
        <esp-web-install-button ref="knop">
          <button slot="activate" type="button">Installeer OpenAmber {{ versie }}</button>
          <span slot="unsupported">Deze browser kan geen firmware via USB installeren. Open deze pagina in Chrome of Edge op een computer.</span>
          <span slot="not-allowed">Installeren kan alleen via een beveiligde verbinding (https).</span>
        </esp-web-install-button>
      </div>
      <p class="privacy">Je WiFi-gegevens gaan alleen via de kabel naar je board en worden niet via internet verstuurd.</p>
    </template>
    <span v-else-if="status === 'fout'">De installatie kon niet worden geladen. Gebruik de handmatige methode hieronder.</span>
    <span v-else>Nieuwste versie ophalen…</span>
  </div>
</template>

<style scoped>
.firmware-installer {
  margin: 1.5rem 0;
  padding: 1.5rem;
  text-align: center;
  border: 1px solid var(--c-border, #e2e8f0);
  border-radius: 8px;
  background: var(--c-bg-light, #f8fafc);
}

.velden {
  display: grid;
  gap: 0.9rem;
  max-width: 22rem;
  margin: 0 auto 1.25rem;
  text-align: left;
}

.velden label {
  font-weight: 600;
}

.velden input:not([type='checkbox']) {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 0.3rem;
  padding: 0.6rem 0.75rem;
  font: inherit;
  font-weight: 400;
  color: inherit;
  background: transparent;
  border: 1px solid #8a94a3;
  border-radius: 6px;
}

.velden .toon {
  font-weight: 400;
}

.fout {
  color: #c2261c;
  font-weight: 600;
}

[data-theme='dark'] .fout {
  color: #ff9a91;
}

.privacy {
  margin: 1rem 0 0;
  font-size: 0.9rem;
}

button {
  padding: 0.75rem 1.5rem;
  font: inherit;
  font-weight: 600;
  color: #fff;
  background: #1d4ed8;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background: #1e40af;
}

button:focus-visible,
input:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
</style>
