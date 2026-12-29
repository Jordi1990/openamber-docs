---
title: Vermogenscurve
---

# Vermogenscurve

Op het display: **Instellingen › Verwarmen › Vermogenscurve**

![Instellingen › Verwarmen › Vermogenscurve](/images/instellingen/nl/heating_vermogenscurve.jpg)

De vermogenscurve begrenst de compressor per buitentemperatuur. Je geeft vijf punten op, elk met een buitentemperatuur en een maximale compressorfrequentie (Hz). Zo laat je de warmtepomp bij vorst volle kracht draaien en op zachte dagen rustig, stil en met een hogere COP. Tussen twee punten loopt de grens recht van het ene punt naar het andere; onder het eerste en boven het laatste punt blijft de grens gelijk.

De curve vervangt de oude instelling *Verwarmen vermogen*. Bij de eerste start na de update vult OpenAmber de curve met de frequentie van je oude keuze (een vlakke lijn), zodat er niets verandert tot je de curve aanpast.

Bovenaan staat de grens die nu geldt bij de huidige buitentemperatuur: de laagste van je curve en de vaste grens (de oranje lijn, zie [Vaste grens](#vaste-grens)). Tik op een punt (P1 t/m P5) om het aan te passen:

![Instellingen › Verwarmen › Vermogenscurve › Curvepunt](/images/instellingen/nl/vermogenscurve_punt.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Buitentemperatuur** (punt 1 t/m 5) | -25 t/m 50 °C (stap 1) | -10 / 0 / 7 / 12 / 18 °C | `Vermogenscurve verwarmen punt 1 buitentemperatuur` t/m `punt 5` | Buitentemperatuur van het punt. De volgorde maakt niet uit: OpenAmber sorteert de punten op temperatuur. |
| **Max frequentie** (punt 1 t/m 5) | 20 t/m 90 Hz (stap 1) | 90 Hz | `Vermogenscurve verwarmen punt 1 max frequentie` t/m `punt 5` | Hoogste compressorfrequentie bij die buitentemperatuur. |

## Hoe de grens werkt

- **Van Hz naar compressorstand:** de compressor draait in 10 standen met vaste frequenties: 20, 28, 36, 43, 55, 63, 72, 79, 85 en 90 Hz (de tabel die OpenAmber naar de buitenunit schrijft). De grens wordt de hoogste stand die binnen de curve blijft. Een curve van 50 Hz geeft dus stand 4 (43 Hz).
- **PID-bereik:** de PID-regeling verdeelt haar vraag over stand 1 tot de grens. Bij een lage grens regelt de compressor dus nog steeds fijn.
- **Hysterese:** de curve volgt de buitentemperatuur pas na 1 °C verandering, zodat de grens niet heen en weer springt.
- **Andere grenzen gaan voor:** de [vaste grens](#vaste-grens) per buitentemperatuur, [stille modus](../configuratie-algemeen/stille-modus.html) en de persgasbegrenzer kunnen de compressor verder beperken.
- **Ontdooien en EEBUS:** het herstel na een ontdooiing en de vermogensschatting voor EEBUS gebruiken dezelfde grens.

::: tip Voorbeeld
Voor een goed geïsoleerd huis met vloerverwarming: -10 °C 90 Hz, 0 °C 79 Hz, 7 °C 63 Hz, 12 °C 43 Hz, 18 °C 36 Hz (de curve op de schermafbeelding). Bij 3,5 °C is de grens dan 71 Hz, dus stand 6 (63 Hz).
:::

Hz is geen kW: bij dezelfde frequentie neemt de compressor meer vermogen op naarmate de aanvoertemperatuur hoger is. Zie [Vermogen en rendement](../vermogen-en-rendement.html) voor het vermogen per model.

## Vaste grens

Je kunt de compressor met de curve niet hoger laten draaien dan de vaste grens per buitentemperatuur. Die grens is dezelfde als in de originele software en is niet instelbaar. Vul je een hogere waarde in, dan geldt de vaste grens. Tapwater gebruikt dezelfde tabel als verwarmen.

| Buitentemperatuur | Vaste grens |
| :-- | :-- |
| -25 tot 12 °C | 90 Hz |
| 12 tot 20 °C | 74 Hz |
| 20 tot 24 °C | 55 Hz |
| 24 tot 28 °C | 43 Hz |
| 28 tot 46 °C | 36 Hz |

Buiten dit bereik draait de compressor op de laagste stand. Rond elke overgang zit 1 tot 2 °C marge, zodat de grens niet heen en weer springt.
