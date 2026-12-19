<!--
  FirmwareInstaller: knop die OpenAmber via USB op een bord zet (ESP Web Tools).
  WiFi stel je daarna in het venster van ESP Web Tools in, via Improv (zie firmwareManifest.js).
  Elke download wordt tegen de sha256 van de GitHub-release gecontroleerd.
  Het manifest en de firmware komen van openamber.nl, met als reserve de kopie in
  public/firmware (`npm run firmware`). Zie firmwareManifest.js.
-->
<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { withBase } from 'vuepress/client'
import { bewaakDownloads, laadManifest } from './firmwareManifest.js'

const BRONNEN = ['https://openamber.nl/openamber.manifest.json', '/firmware/manifest.json']

const status = ref('laden')
const versie = ref('')
const manifestUrl = ref('')
let stopBewaking = () => {}

onMounted(async () => {
  try {
    const { manifest, hashes } = await laadManifest(BRONNEN.map((bron) => (bron.startsWith('/') ? withBase(bron) : bron)))
    // ESP Web Tools controleert de firmware niet zelf: dat doen wij bij het downloaden.
    stopBewaking = bewaakDownloads(hashes)
    versie.value = manifest.version
    manifestUrl.value = URL.createObjectURL(new Blob([JSON.stringify(manifest)], { type: 'application/json' }))
    // Pas in de browser laden: ESP Web Tools werkt niet tijdens het bouwen van de site.
    await import('esp-web-tools')
    status.value = 'klaar'
  } catch (e) {
    console.error(e)
    status.value = 'fout'
  }
})

onBeforeUnmount(() => {
  stopBewaking()
  if (manifestUrl.value) URL.revokeObjectURL(manifestUrl.value)
})
</script>

<template>
  <div class="firmware-installer">
    <esp-web-install-button v-if="status === 'klaar'" :manifest="manifestUrl">
      <button slot="activate" type="button">Installeer OpenAmber {{ versie }}</button>
      <span slot="unsupported">Deze browser kan geen firmware via USB installeren. Open deze pagina op een computer in Chrome, Edge of Firefox (versie 151 of nieuwer).</span>
      <span slot="not-allowed">Installeren kan alleen via een beveiligde verbinding (https).</span>
    </esp-web-install-button>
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

button:focus-visible {
  outline: 3px solid #93c5fd;
  outline-offset: 2px;
}
</style>
