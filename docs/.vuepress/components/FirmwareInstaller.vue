<!--
  FirmwareInstaller: installs OpenAmber on a board over USB.
  1. Connect: the page reads which chip is on the board (esptool-js) and selects the
     firmware for that chip in a dropdown. The user can choose another one.
  2. Install: the ESP Web Tools dialog opens with only the chosen firmware. It also handles
     erasing, writing and the WiFi step via Improv (see firmwareManifest.js).
  With the Beta checkbox the firmware comes from the beta manifest, the same one the display
  uses on the Beta update channel. Both manifests come from openamber.nl; every download is
  checked against the sha256 of the GitHub release.
  Texts follow the page language (nl, en, de).
-->
<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { usePageLang } from 'vuepress/client'
import { guardDownloads, loadManifest } from './firmwareManifest.js'

const MANIFESTS = {
  stable: 'https://openamber.nl/openamber.manifest.json',
  beta: 'https://openamber.nl/openamber.beta.manifest.json',
}

const TEXTS = {
  nl: {
    boards: { 'ESP32-S3': 'Waveshare ESP32-S3 Touch LCD 5 inch', 'ESP32-P4': 'Waveshare ESP32-P4 Touch LCD 7 inch' },
    notSecure: 'Installeren kan alleen via een beveiligde verbinding (https).',
    unsupported: 'Deze browser kan geen firmware via USB installeren. Open deze pagina op een computer in Chrome, Edge of Firefox (versie 151 of nieuwer).',
    connect: 'Verbind met je board',
    reading: 'Chip op het board lezen…',
    found: 'Gevonden:',
    chosen: 'De firmware hieronder is daarop gekozen.',
    noFirmware: 'Daarvoor is geen OpenAmber-firmware.',
    chipError: 'De chip kon niet worden gelezen. Kies zelf de firmware, of zie de tips hieronder.',
    firmwareFor: 'Firmware voor',
    chooseBoard: 'Kies je board',
    recommended: 'aanbevolen',
    mismatch: (chosen, chip) => `Deze firmware is voor een ${chosen}, maar op je board zit een ${chip}. Daarop start ze niet, dus installeren kan niet.`,
    install: (version) => `Installeer OpenAmber ${version}`,
    other: 'Ander board verbinden',
    beta: 'Beta installeren in plaats van de stabiele versie',
    betaLoading: 'Beta ophalen…',
    betaError: 'De beta kon niet worden geladen. Je installeert de stabiele versie.',
    betaSame: 'Er is nu geen nieuwere beta: de beta is gelijk aan de stabiele versie.',
    betaWarning: 'Een beta is nieuwer en kan nog fouten bevatten.',
    version: 'Versie:',
    loadError: 'De installatie kon niet worden geladen. Gebruik de handmatige methode hieronder.',
    loading: 'Nieuwste versie ophalen…',
    portGone: 'Het board is niet meer bereikbaar. Controleer de kabel en klik opnieuw op "Verbind met je board".',
    hashError: 'De firmware klopt niet met de officiële release en is niet geïnstalleerd. Je board is niet gewijzigd.',
  },
  en: {
    boards: { 'ESP32-S3': 'Waveshare ESP32-S3 Touch LCD 5 inch', 'ESP32-P4': 'Waveshare ESP32-P4 Touch LCD 7 inch' },
    notSecure: 'Installing only works over a secure connection (https).',
    unsupported: 'This browser cannot install firmware over USB. Open this page on a computer in Chrome, Edge or Firefox (version 151 or newer).',
    connect: 'Connect your board',
    reading: 'Reading the chip on the board…',
    found: 'Found:',
    chosen: 'The firmware below was chosen for it.',
    noFirmware: 'There is no OpenAmber firmware for it.',
    chipError: 'The chip could not be read. Choose the firmware yourself, or see the tips below.',
    firmwareFor: 'Firmware for',
    chooseBoard: 'Choose your board',
    recommended: 'recommended',
    mismatch: (chosen, chip) => `This firmware is for an ${chosen}, but your board has an ${chip}. It does not start on that chip, so it cannot be installed.`,
    install: (version) => `Install OpenAmber ${version}`,
    other: 'Connect another board',
    beta: 'Install the beta instead of the stable version',
    betaLoading: 'Loading the beta…',
    betaError: 'The beta could not be loaded. You are installing the stable version.',
    betaSame: 'There is no newer beta right now: the beta is the same as the stable version.',
    betaWarning: 'A beta is newer and may still contain bugs.',
    version: 'Version:',
    loadError: 'The installer could not be loaded. Use the manual method below.',
    loading: 'Fetching the latest version…',
    portGone: 'The board can no longer be reached. Check the cable and click "Connect your board" again.',
    hashError: 'The firmware does not match the official release and was not installed. Your board has not been changed.',
  },
  de: {
    boards: { 'ESP32-S3': 'Waveshare ESP32-S3 Touch LCD 5 Zoll', 'ESP32-P4': 'Waveshare ESP32-P4 Touch LCD 7 Zoll' },
    notSecure: 'Installieren geht nur über eine sichere Verbindung (https).',
    unsupported: 'Dieser Browser kann keine Firmware per USB installieren. Öffne diese Seite auf einem Computer in Chrome, Edge oder Firefox (Version 151 oder neuer).',
    connect: 'Board verbinden',
    reading: 'Chip auf dem Board wird gelesen…',
    found: 'Gefunden:',
    chosen: 'Die Firmware unten wurde danach gewählt.',
    noFirmware: 'Dafür gibt es keine OpenAmber-Firmware.',
    chipError: 'Der Chip konnte nicht gelesen werden. Wähle die Firmware selbst oder sieh dir die Tipps unten an.',
    firmwareFor: 'Firmware für',
    chooseBoard: 'Wähle dein Board',
    recommended: 'empfohlen',
    mismatch: (chosen, chip) => `Diese Firmware ist für einen ${chosen}, aber auf deinem Board sitzt ein ${chip}. Darauf startet sie nicht, daher kann sie nicht installiert werden.`,
    install: (version) => `OpenAmber ${version} installieren`,
    other: 'Anderes Board verbinden',
    beta: 'Beta statt der stabilen Version installieren',
    betaLoading: 'Beta wird geladen…',
    betaError: 'Die Beta konnte nicht geladen werden. Du installierst die stabile Version.',
    betaSame: 'Zurzeit gibt es keine neuere Beta: Die Beta ist gleich der stabilen Version.',
    betaWarning: 'Eine Beta ist neuer und kann noch Fehler enthalten.',
    version: 'Version:',
    loadError: 'Die Installation konnte nicht geladen werden. Nutze die manuelle Methode unten.',
    loading: 'Neueste Version wird geladen…',
    portGone: 'Das Board ist nicht mehr erreichbar. Prüfe das Kabel und klicke erneut auf „Board verbinden“.',
    hashError: 'Die Firmware stimmt nicht mit dem offiziellen Release überein und wurde nicht installiert. Dein Board wurde nicht verändert.',
  },
}

const lang = usePageLang()
const t = computed(() => TEXTS[lang.value.slice(0, 2)] ?? TEXTS.nl)

const status = ref('loading')
const manifests = ref({})
const beta = ref(false)
const betaLoading = ref(false)
const betaFailed = ref(false)
const supported = ref(true)
const secure = ref(true)

const port = ref(null)
const reading = ref(false)
const chip = ref('')
const chipFailed = ref(false)
const selected = ref('')
const dialogOpen = ref(false)

// Expected sha256 per download URL, for both channels. The URLs contain ?v=<version>, so
// stable and beta do not get in each other's way.
const hashes = new Map()
let stopGuard = () => {}
let manifestUrl = ''
let serial

const manifest = computed(() => manifests.value[beta.value ? 'beta' : 'stable'])
const builds = computed(() => manifest.value?.builds ?? [])
// The board for each chip. A chip that is not listed gets its chip name as label.
const boardName = (chipFamily) => ({ ESP32: 'Amber Control Module', ...t.value.boards })[chipFamily] ?? chipFamily
const choice = computed(() => builds.value.find((b) => b.chipFamily === selected.value))
const fits = computed(() => !chip.value || chip.value === selected.value)
const noFirmware = computed(() => chip.value && !builds.value.some((b) => b.chipFamily === chip.value))
const betaSame = computed(() => beta.value && manifest.value?.version === manifests.value.stable?.version)

const load = async (channel) => {
  const loaded = await loadManifest(MANIFESTS[channel])
  for (const [url, hash] of loaded.hashes) hashes.set(url, hash)
  manifests.value = { ...manifests.value, [channel]: loaded.manifest }
}

onMounted(async () => {
  try {
    // ESP Web Tools also supports WebUSB for Chrome on Android; reuse its choice.
    serial = await import('esp-web-tools/dist/util/serial.js')
    supported.value = serial.isSerialSupported()
    secure.value = window.isSecureContext
    // ESP Web Tools does not verify the firmware itself: we do that while it downloads.
    stopGuard = guardDownloads(hashes, t.value.hashError)
    await load('stable')
    status.value = 'ready'
  } catch (e) {
    console.error(e)
    status.value = 'error'
  }
})

onBeforeUnmount(() => {
  stopGuard()
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
})

// Only fetch the beta when someone ticks the box: that saves a request to GitHub.
const toggleBeta = async () => {
  betaFailed.value = false
  if (!beta.value || manifests.value.beta) return
  betaLoading.value = true
  try {
    await load('beta')
  } catch (e) {
    console.error(e)
    betaFailed.value = true
    beta.value = false
  } finally {
    betaLoading.value = false
  }
}

// Asks the browser for the port and reads the chip. The board briefly enters download mode
// for this and then restarts; nothing is written.
const connect = async () => {
  let picked
  try {
    picked = await serial.requestSerialPort()
  } catch {
    return // no port chosen
  }
  if (!picked) return
  port.value = picked
  chip.value = ''
  chipFailed.value = false
  reading.value = true
  const { ESPLoader, Transport } = await import('esptool-js')
  const transport = new Transport(picked)
  const loader = new ESPLoader({ transport, baudrate: 115200 })
  try {
    await loader.main()
    chip.value = loader.chip.CHIP_NAME
    if (builds.value.some((b) => b.chipFamily === chip.value)) selected.value = chip.value
  } catch (e) {
    console.error(e)
    chipFailed.value = true
  } finally {
    // Same reset as ESP Web Tools does after flashing.
    try {
      await transport.setRTS(true)
      await new Promise((r) => setTimeout(r, 100))
      await loader.after()
    } catch {}
    await transport.disconnect().catch(() => {})
    reading.value = false
  }
}

// Opens the ESP Web Tools dialog with only the chosen firmware, on the port that was
// already chosen: the browser does not ask again.
const install = async () => {
  await import('esp-web-tools/dist/install-dialog.js')
  if (manifestUrl) URL.revokeObjectURL(manifestUrl)
  const own = { ...manifest.value, builds: [choice.value] }
  manifestUrl = URL.createObjectURL(new Blob([JSON.stringify(own)], { type: 'application/json' }))
  const current = port.value
  try {
    await current.open({ baudRate: 115200, bufferSize: 8192 })
  } catch (e) {
    console.error(e)
    alert(t.value.portGone)
    port.value = null
    return
  }
  const el = document.createElement('ewt-install-dialog')
  el.port = current
  el.manifestPath = manifestUrl
  el.addEventListener('closed', () => {
    current.close().catch(() => {})
    dialogOpen.value = false
  }, { once: true })
  dialogOpen.value = true
  document.body.appendChild(el)
}
</script>

<template>
  <div class="firmware-installer">
    <template v-if="status === 'ready'">
      <p v-if="!secure">{{ t.notSecure }}</p>
      <p v-else-if="!supported">{{ t.unsupported }}</p>

      <template v-else>
        <template v-if="!port">
          <button type="button" @click="connect">{{ t.connect }}</button>
        </template>

        <p v-else-if="reading">{{ t.reading }}</p>

        <template v-else>
          <p v-if="noFirmware" class="note">{{ t.found }} <strong>{{ chip }}</strong>. {{ t.noFirmware }}</p>
          <p v-else-if="chip">{{ t.found }} <strong>{{ chip }}</strong>. {{ t.chosen }}</p>
          <p v-else-if="chipFailed" class="note">{{ t.chipError }}</p>

          <label class="choice">
            {{ t.firmwareFor }}
            <select v-model="selected">
              <option disabled value="">{{ t.chooseBoard }}</option>
              <option v-for="b in builds" :key="b.chipFamily" :value="b.chipFamily">
                {{ boardName(b.chipFamily) }} ({{ b.chipFamily }}){{ b.chipFamily === chip ? ` – ${t.recommended}` : '' }}
              </option>
            </select>
          </label>

          <p v-if="selected && !fits" class="note">{{ t.mismatch(selected, chip) }}</p>
        </template>

        <label class="checkbox">
          <input v-model="beta" type="checkbox" :disabled="betaLoading || dialogOpen" @change="toggleBeta" />
          {{ t.beta }}
        </label>
        <p v-if="betaLoading" class="small">{{ t.betaLoading }}</p>
        <p v-else-if="betaFailed" class="note">{{ t.betaError }}</p>
        <p v-else-if="betaSame" class="small">{{ t.betaSame }}</p>
        <p v-else-if="beta" class="note">{{ t.betaWarning }}</p>
        <p class="small">{{ t.version }} OpenAmber {{ manifest.version }}</p>

        <div v-if="port && !reading" class="buttons">
          <button type="button" :disabled="!choice || !fits || dialogOpen || betaLoading" @click="install">
            {{ t.install(manifest.version) }}
          </button>
          <button type="button" class="secondary" :disabled="dialogOpen" @click="connect">{{ t.other }}</button>
        </div>
      </template>
    </template>
    <p v-else-if="status === 'error'">{{ t.loadError }}</p>
    <p v-else>{{ t.loading }}</p>
  </div>
</template>

<style scoped>
/* Theme colours, so the installer also works in dark mode. */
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

.small {
  font-size: 0.9em;
  color: var(--vp-c-text-mute);
}

.note {
  color: var(--vp-c-yellow-text, #b45309);
}

label {
  display: block;
}

.choice {
  margin: 1rem 0;
}

.checkbox {
  margin: 1rem 0 0.25rem;
  cursor: pointer;
}

.checkbox input {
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

.buttons {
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

button.secondary {
  color: var(--vp-c-accent);
  background: transparent;
  border-color: var(--vp-c-accent);
}

button.secondary:hover:not(:disabled) {
  background: var(--vp-c-accent-soft);
}
</style>
