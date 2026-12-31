<!--
  FirmwareInstaller: zet OpenAmber via USB op een board.
  1. Verbinden: de pagina leest welke chip op het board zit (esptool-js) en kiest in het
     keuzemenu de firmware voor die chip. Je kunt zelf een andere kiezen.
  2. Installeren: het venster van ESP Web Tools opent met alleen de gekozen firmware. Daarin
     gaan ook het wissen, het schrijven en de WiFi-stap via Improv (zie firmwareManifest.js).
  Met het vinkje Beta komt de firmware uit het bètamanifest, hetzelfde dat het display
  gebruikt op het updatekanaal Beta. Beide manifesten komen van openamber.nl; elke download
  wordt tegen de sha256 van de GitHub-release gecontroleerd.
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { bewaakDownloads, laadManifest } from './firmwareManifest.js'

const MANIFESTEN = {
  stabiel: 'https://openamber.nl/openamber.manifest.json',
  beta: 'https://openamber.nl/openamber.beta.manifest.json',
}

// Het board bij elke chip. Een chip die hier niet staat, krijgt de chipnaam als label.
const BOARDS = {
  ESP32: 'Amber Control Module',
  'ESP32-S3': 'Waveshare ESP32-S3 Touch LCD 5 inch',
  'ESP32-P4': 'Waveshare ESP32-P4 Touch LCD 7 inch',
}

const status = ref('laden')
const manifesten = ref({})
const beta = ref(false)
const betaLaden = ref(false)
const betaFout = ref(false)
const ondersteund = ref(true)
const veilig = ref(true)

const poort = ref(null)
const verbinden = ref(false)
const chip = ref('')
const chipFout = ref('')
const gekozen = ref('')
const venster = ref(false)

// Verwachte sha256 per download-URL, van beide kanalen. De URL's bevatten ?v=<versie>,
// dus stabiel en beta zitten elkaar niet in de weg.
const hashes = new Map()
let stopBewaking = () => {}
let manifestUrl = ''
let serieel

const manifest = computed(() => manifesten.value[beta.value ? 'beta' : 'stabiel'])
const builds = computed(() => manifest.value?.builds ?? [])
const boardNaam = (chipFamily) => BOARDS[chipFamily] ?? chipFamily
const keuze = computed(() => builds.value.find((b) => b.chipFamily === gekozen.value))
const past = computed(() => !chip.value || chip.value === gekozen.value)
const geenFirmware = computed(() => chip.value && !builds.value.some((b) => b.chipFamily === chip.value))
const betaGelijk = computed(() => beta.value && manifest.value?.version === manifesten.value.stabiel?.version)

const laad = async (kanaal) => {
  const geladen = await laadManifest(MANIFESTEN[kanaal])
  for (const [url, hash] of geladen.hashes) hashes.set(url, hash)
  manifesten.value = { ...manifesten.value, [kanaal]: geladen.manifest }
}

onMounted(async () => {
  try {
    // ESP Web Tools kent ook WebUSB voor Chrome op Android; die keuze nemen we over.
    serieel = await import('esp-web-tools/dist/util/serial.js')
    ondersteund.value = serieel.isSerialSupported()
    veilig.value = window.isSecureContext
    // ESP Web Tools controleert de firmware niet zelf: dat doen wij bij het downloaden.
    stopBewaking = bewaakDownloads(hashes)
    await laad('stabiel')
    status.value = 'klaar'
  } catch (e) {
    console.error(e)
    status.value = 'fout'
  }
})

onBeforeUnmount(() => {
  stopBewaking()
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
})

// De beta pas ophalen als iemand hem aanvinkt: dat scheelt een opvraging bij GitHub.
const kiesBeta = async () => {
  betaFout.value = false
  if (!beta.value || manifesten.value.beta) return
  betaLaden.value = true
  try {
    await laad('beta')
  } catch (e) {
    console.error(e)
    betaFout.value = true
    beta.value = false
  } finally {
    betaLaden.value = false
  }
}

// Vraagt de browser om de poort en leest de chip uit. Het board gaat daarvoor even in de
// downloadmodus en start daarna opnieuw op; er wordt niets geschreven.
const verbind = async () => {
  let port
  try {
    port = await serieel.requestSerialPort()
  } catch {
    return // geen poort gekozen
  }
  if (!port) return
  poort.value = port
  chip.value = ''
  chipFout.value = ''
  verbinden.value = true
  const { ESPLoader, Transport } = await import('esptool-js')
  const transport = new Transport(port)
  const loader = new ESPLoader({ transport, baudrate: 115200 })
  try {
    await loader.main()
    chip.value = loader.chip.CHIP_NAME
    if (builds.value.some((b) => b.chipFamily === chip.value)) gekozen.value = chip.value
  } catch (e) {
    console.error(e)
    chipFout.value = 'De chip kon niet worden gelezen.'
  } finally {
    // Zelfde herstart als ESP Web Tools na het flashen.
    try {
      await transport.setRTS(true)
      await new Promise((r) => setTimeout(r, 100))
      await loader.after()
    } catch {}
    await transport.disconnect().catch(() => {})
    verbinden.value = false
  }
}

// Opent het venster van ESP Web Tools met alleen de gekozen firmware, op de poort die al
// gekozen is: de browser vraagt dus niet nog een keer.
const installeer = async () => {
  await import('esp-web-tools/dist/install-dialog.js')
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
  const eigen = { ...manifest.value, builds: [keuze.value] }
  manifestUrl = URL.createObjectURL(new Blob([JSON.stringify(eigen)], { type: 'application/json' }))
  const port = poort.value
  try {
    await port.open({ baudRate: 115200, bufferSize: 8192 })
  } catch (e) {
    console.error(e)
    alert('Het board is niet meer bereikbaar. Controleer de kabel en klik opnieuw op "Verbind met je board".')
    poort.value = null
    return
  }
  const el = document.createElement('ewt-install-dialog')
  el.port = port
  el.manifestPath = manifestUrl
  el.addEventListener('closed', () => {
    port.close().catch(() => {})
    venster.value = false
  }, { once: true })
  venster.value = true
  document.body.appendChild(el)
}
</script>

<template>
  <div class="firmware-installer">
    <template v-if="status === 'klaar'">
      <p v-if="!veilig">Installeren kan alleen via een beveiligde verbinding (https).</p>
      <p v-else-if="!ondersteund">Deze browser kan geen firmware via USB installeren. Open deze pagina op een computer in Chrome, Edge of Firefox (versie 151 of nieuwer).</p>

      <template v-else>
        <template v-if="!poort">
          <button type="button" @click="verbind">Verbind met je board</button>
        </template>

        <p v-else-if="verbinden">Chip op het board lezen…</p>

        <template v-else>
          <p v-if="geenFirmware" class="let-op">Gevonden: <strong>{{ chip }}</strong>. Daarvoor is geen OpenAmber-firmware.</p>
          <p v-else-if="chip">Gevonden: <strong>{{ chip }}</strong>. De firmware hieronder is daarop gekozen.</p>
          <p v-else class="let-op">{{ chipFout }} Kies zelf de firmware, of zie de tips hieronder.</p>

          <label class="keuze">
            Firmware voor
            <select v-model="gekozen">
              <option disabled value="">Kies je board</option>
              <option v-for="b in builds" :key="b.chipFamily" :value="b.chipFamily">
                {{ boardNaam(b.chipFamily) }} ({{ b.chipFamily }}){{ b.chipFamily === chip ? ' – aanbevolen' : '' }}
              </option>
            </select>
          </label>

          <p v-if="gekozen && !past" class="let-op">
            Deze firmware is voor een {{ gekozen }}, maar op je board zit een {{ chip }}. Daarop start ze niet, dus installeren kan niet.
          </p>
        </template>

        <label class="vinkje">
          <input v-model="beta" type="checkbox" :disabled="betaLaden || venster" @change="kiesBeta" />
          Beta installeren in plaats van de stabiele versie
        </label>
        <p v-if="betaLaden" class="klein">Beta ophalen…</p>
        <p v-else-if="betaFout" class="let-op">De beta kon niet worden geladen. Je installeert de stabiele versie.</p>
        <p v-else-if="betaGelijk" class="klein">Er is nu geen nieuwere beta: de beta is gelijk aan de stabiele versie.</p>
        <p v-else-if="beta" class="let-op">Een beta is nieuwer en kan nog fouten bevatten.</p>
        <p class="klein">Versie: OpenAmber {{ manifest.version }}</p>

        <div v-if="poort && !verbinden" class="knoppen">
          <button type="button" :disabled="!keuze || !past || venster || betaLaden" @click="installeer">
            Installeer OpenAmber {{ manifest.version }}
          </button>
          <button type="button" class="tweede" :disabled="venster" @click="verbind">Ander board verbinden</button>
        </div>
      </template>
    </template>
    <p v-else-if="status === 'fout'">De installatie kon niet worden geladen. Gebruik de handmatige methode hieronder.</p>
    <p v-else>Nieuwste versie ophalen…</p>
  </div>
</template>

<style scoped>
/* Kleuren van het thema, zodat de knop ook in dark mode klopt. */
.firmware-installer {
  margin: 1.5rem 0;
  padding: 1.5rem;
  text-align: center;
  color: var(--vp-c-text);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: var(--vp-c-bg-alt);
}

.firmware-installer p {
  margin: 0.5rem 0;
}

.klein {
  font-size: 0.9em;
  color: var(--vp-c-text-mute);
}

.let-op {
  color: var(--vp-c-yellow-text, #b45309);
}

label {
  display: block;
}

.keuze {
  margin: 1rem 0;
}

.vinkje {
  margin: 1rem 0 0.25rem;
  cursor: pointer;
}

.vinkje input {
  margin-right: 0.4rem;
  accent-color: var(--vp-c-accent-bg);
}

select {
  margin-left: 0.5rem;
  padding: 0.4rem 0.5rem;
  font: inherit;
  max-width: 100%;
  color: var(--vp-c-text);
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
}

.knoppen {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  justify-content: center;
  margin-top: 1rem;
}

button {
  padding: 0.75rem 1.5rem;
  font: inherit;
  font-weight: 600;
  color: var(--vp-c-white, #fff);
  background: var(--vp-c-accent-bg);
  border: 1px solid var(--vp-c-accent-bg);
  border-radius: 8px;
  cursor: pointer;
}

button:hover:not(:disabled) {
  background: var(--vp-c-accent-hover);
  border-color: var(--vp-c-accent-hover);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

button:focus-visible {
  outline: 3px solid var(--vp-c-accent-soft);
  outline-offset: 2px;
}

button.tweede {
  color: var(--vp-c-accent);
  background: transparent;
  border-color: var(--vp-c-accent);
}

button.tweede:hover:not(:disabled) {
  background: var(--vp-c-accent-soft);
}
</style>
