<!--
  TabelGrafiek: tekent een lijngrafiek uit de Markdown-tabel die tussen de tags staat.

  Gebruik in Markdown (laat lege regels rond de tabel staan):

    <TabelGrafiek titel="..." ylabel="P (kW)" xlabel="Buitentemperatuur (°C)"
                  kleuren="1,1,2" streep="2,3" vlak="1-2,2-3">

    | T (°C) | Reeks A | Reeks B |
    | --: | --: | --: |
    | -10 | 3,3 | 1,3 |

    </TabelGrafiek>

  De eerste kolom is de x-as, elke volgende kolom is een lijn met de kolomkop als naam.
  kleuren: per lijn een kleurslot (1 = blauw, 2 = oranje, 3 = aqua).
  streep:  lijnnummers (vanaf 1) die gestippeld worden getekend.
  vlak:    paren lijnen waartussen een licht vlak wordt gekleurd; de kleur is die van de tweede lijn.
  De tabel zelf staat uitklapbaar onder de grafiek.
-->
<script setup>
import { computed, onMounted, ref } from 'vue'
import { usePageLang } from 'vuepress/client'

const props = defineProps({
  titel: { type: String, default: '' },
  xlabel: { type: String, default: '' },
  ylabel: { type: String, default: '' },
  kleuren: { type: String, default: '' },
  streep: { type: String, default: '' },
  vlak: { type: String, default: '' },
})

const lang = usePageLang()
const tabelTekst = computed(() =>
  lang.value.startsWith('en') ? 'Show the values as a table'
    : lang.value.startsWith('de') ? 'Werte als Tabelle anzeigen'
      : 'Toon de waarden als tabel',
)

const bron = ref(null)
const data = ref(null)
const hover = ref(null)

const W = 720
const H = 340
const M = { top: 16, right: 20, bottom: 46, left: 58 }
const pw = W - M.left - M.right
const ph = H - M.top - M.bottom

const getal = (s) => {
  const t = s.replace(/\s/g, '').replace('−', '-').replace(',', '.')
  return t === '' || t === '-' ? null : Number(t)
}

onMounted(() => {
  const table = bron.value && bron.value.querySelector('table')
  if (!table) return
  const koppen = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim())
  const rijen = [...table.querySelectorAll('tbody tr')].map((tr) =>
    [...tr.querySelectorAll('td')].map((td) => td.textContent.trim()),
  )
  data.value = {
    x: rijen.map((r) => getal(r[0])),
    xTekst: rijen.map((r) => r[0]),
    reeksen: koppen.slice(1).map((naam, i) => ({
      naam,
      y: rijen.map((r) => getal(r[i + 1] ?? '')),
      tekst: rijen.map((r) => r[i + 1] ?? ''),
    })),
  }
})

const lijst = (s) => s.split(',').map((v) => v.trim()).filter(Boolean)

const schaal = computed(() => {
  if (!data.value) return null
  const xs = data.value.x
  const xmin = Math.min(...xs)
  const xmax = Math.max(...xs)
  const alleY = data.value.reeksen.flatMap((r) => r.y).filter((v) => v !== null)
  const ruw = Math.max(...alleY)
  const stap = [0.5, 1, 2, 2.5, 5, 10].find((s) => ruw / s <= 7) || 10
  const ymax = Math.ceil((ruw * 1.04) / stap) * stap
  const yTicks = []
  for (let v = 0; v <= ymax + 1e-9; v += stap) yTicks.push(Math.round(v * 100) / 100)
  const sx = (x) => M.left + ((x - xmin) / (xmax - xmin)) * pw
  const sy = (y) => M.top + ph - (y / ymax) * ph
  const xStap = xs.length > 1 ? xs[1] - xs[0] : 1
  const xTicks = xs.filter((x, i) => i === xs.length - 1 || (x - xmin) % (xStap * (xs.length > 13 ? 2 : 1)) === 0)
  return { sx, sy, yTicks, xTicks, ymax }
})

const reeksen = computed(() => {
  if (!data.value || !schaal.value) return []
  const kl = lijst(props.kleuren)
  const st = lijst(props.streep).map(Number)
  const { sx, sy } = schaal.value
  return data.value.reeksen.map((r, i) => {
    const punten = data.value.x.map((x, j) => [x, r.y[j]]).filter((p) => p[1] !== null)
    return {
      ...r,
      kleur: `var(--tg-${kl[i] || i + 1})`,
      streep: st.includes(i + 1),
      punten,
      pad: punten.map((p, j) => `${j ? 'L' : 'M'}${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join(''),
    }
  })
})

const vlakken = computed(() => {
  if (!reeksen.value.length) return []
  const { sx, sy } = schaal.value
  return lijst(props.vlak).map((paar) => {
    const [a, b] = paar.split('-').map((n) => reeksen.value[Number(n) - 1])
    if (!a || !b) return null
    const boven = a.punten.map((p) => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`)
    const onder = [...b.punten].reverse().map((p) => `${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`)
    return { d: `M${boven.join('L')}L${onder.join('L')}Z`, kleur: b.kleur }
  }).filter(Boolean)
})

const fmt = (v) => {
  const t = (Math.round(v * 100) / 100).toString()
  return lang.value.startsWith('en') ? t : t.replace('.', ',')
}

function beweeg(e) {
  if (!data.value) return
  const svg = e.currentTarget
  const pt = svg.createSVGPoint()
  pt.x = e.clientX
  pt.y = e.clientY
  const p = pt.matrixTransform(svg.getScreenCTM().inverse())
  const { sx } = schaal.value
  let best = 0
  data.value.x.forEach((x, i) => {
    if (Math.abs(sx(x) - p.x) < Math.abs(sx(data.value.x[best]) - p.x)) best = i
  })
  hover.value = best
}

const tooltip = computed(() => {
  if (hover.value === null || !data.value) return null
  const i = hover.value
  const { sx } = schaal.value
  const x = sx(data.value.x[i])
  const regels = reeksen.value.map((r) => ({ naam: r.naam, kleur: r.kleur, streep: r.streep, tekst: r.tekst[i] || '–' }))
  const breed = 300
  const links = x + 12 + breed > W ? x - 12 - breed : x + 12
  return { x, links, breed, kop: data.value.xTekst[i], regels }
})
</script>

<template>
  <figure class="tabelgrafiek">
    <figcaption v-if="titel" class="tg-titel">{{ titel }}</figcaption>
    <div v-if="reeksen.length" class="tg-legenda">
      <span v-for="r in reeksen" :key="r.naam" class="tg-legenda-item">
        <svg width="28" height="10" aria-hidden="true">
          <line x1="1" y1="5" x2="27" y2="5" :stroke="r.kleur" stroke-width="2.5" stroke-linecap="round"
                :stroke-dasharray="r.streep ? '5 4' : null" />
        </svg>
        {{ r.naam }}
      </span>
    </div>
    <svg v-if="schaal" class="tg-svg" :viewBox="`0 0 ${W} ${H}`" role="img"
         :aria-label="titel" @mousemove="beweeg" @mouseleave="hover = null">
      <g class="tg-raster">
        <line v-for="t in schaal.yTicks" :key="'g' + t" :x1="M.left" :x2="W - M.right"
              :y1="schaal.sy(t)" :y2="schaal.sy(t)" />
      </g>
      <g class="tg-as">
        <text v-for="t in schaal.yTicks" :key="'y' + t" :x="M.left - 8" :y="schaal.sy(t) + 4"
              text-anchor="end">{{ fmt(t) }}</text>
        <text v-for="t in schaal.xTicks" :key="'x' + t" :x="schaal.sx(t)" :y="H - M.bottom + 18"
              text-anchor="middle">{{ fmt(t) }}</text>
        <text :x="M.left + pw / 2" :y="H - 6" text-anchor="middle">{{ xlabel }}</text>
        <text :transform="`translate(14 ${M.top + ph / 2}) rotate(-90)`" text-anchor="middle">{{ ylabel }}</text>
      </g>
      <path v-for="(v, i) in vlakken" :key="'v' + i" :d="v.d" :fill="v.kleur" class="tg-vlak" />
      <path v-for="r in reeksen" :key="r.naam" :d="r.pad" fill="none" :stroke="r.kleur" stroke-width="2"
            stroke-linejoin="round" stroke-linecap="round" :stroke-dasharray="r.streep ? '6 5' : null" />
      <g v-if="tooltip">
        <line class="tg-kruis" :x1="tooltip.x" :x2="tooltip.x" :y1="M.top" :y2="M.top + ph" />
        <template v-for="r in reeksen" :key="'p' + r.naam">
          <circle v-if="r.y[hover] !== null" :cx="tooltip.x" :cy="schaal.sy(r.y[hover])" r="4.5"
                  :fill="r.kleur" class="tg-punt" />
        </template>
        <foreignObject :x="tooltip.links" :y="M.top" :width="tooltip.breed" height="140">
          <div class="tg-tooltip">
            <div class="tg-tooltip-kop">{{ xlabel ? xlabel.replace(/\s*\(.*\)/, '') : 'x' }}: {{ tooltip.kop }}</div>
            <div v-for="r in tooltip.regels" :key="'t' + r.naam" class="tg-tooltip-regel">
              <span class="tg-tooltip-naam">
                <svg width="16" height="8" aria-hidden="true">
                  <line x1="1" y1="4" x2="15" y2="4" :stroke="r.kleur" stroke-width="2.5"
                        :stroke-dasharray="r.streep ? '4 3' : null" />
                </svg>
                {{ r.naam }}
              </span>
              <span class="tg-tooltip-waarde">{{ r.tekst }}</span>
            </div>
          </div>
        </foreignObject>
      </g>
    </svg>
    <details class="tg-data">
      <summary>{{ tabelTekst }}</summary>
      <div ref="bron"><slot /></div>
    </details>
  </figure>
</template>

<style>
.tabelgrafiek {
  --tg-1: #257de0;
  --tg-2: #f47230;
  --tg-3: #00b894;
  margin: 1.5rem 0 2rem;
}
[data-theme='dark'] .tabelgrafiek {
  --tg-1: #338ced;
  --tg-2: #e76624;
  --tg-3: #00a888;
}
.tg-titel {
  font-weight: 600;
  margin-bottom: 0.4rem;
}
.tg-legenda {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1.2rem;
  font-size: 0.85rem;
  color: var(--vp-c-text-mute);
  margin-bottom: 0.3rem;
}
.tg-legenda-item {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.tg-svg {
  width: 100%;
  height: auto;
  display: block;
  overflow: visible;
}
.tg-raster line {
  stroke: var(--vp-c-divider);
  stroke-width: 1;
}
.tg-as text {
  fill: var(--vp-c-text-mute);
  font-size: 13px;
}
.tg-vlak {
  opacity: 0.14;
}
.tg-kruis {
  stroke: var(--vp-c-text-mute);
  stroke-width: 1;
  stroke-dasharray: 3 3;
}
.tg-punt {
  stroke: var(--vp-c-bg);
  stroke-width: 2;
}
.tg-tooltip {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  padding: 6px 8px;
  font-size: 12px;
  line-height: 1.5;
  color: var(--vp-c-text);
  box-shadow: 0 2px 8px var(--vp-c-shadow);
}
.tg-tooltip-kop {
  font-weight: 600;
  margin-bottom: 2px;
}
.tg-tooltip-regel {
  display: flex;
  justify-content: space-between;
  gap: 10px;
}
.tg-tooltip-naam {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--vp-c-text-mute);
}
.tg-tooltip-waarde {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}
.tg-data {
  margin-top: 0.4rem;
  font-size: 0.9rem;
}
.tg-data summary {
  cursor: pointer;
  color: var(--vp-c-text-mute);
}
</style>
