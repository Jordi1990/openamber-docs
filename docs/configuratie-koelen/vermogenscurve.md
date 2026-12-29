---
title: Vermogenscurve
---

# Vermogenscurve

Op het display: **Instellingen › Koelen › Vermogenscurve**

![Instellingen › Koelen › Vermogenscurve](/images/instellingen/nl/cooling_vermogenscurve.jpg)

De vermogenscurve voor koelen begrenst de compressor per buitentemperatuur, bijvoorbeeld rustig koelen bij 22 °C en meer vermogen bij een hittegolf. Ze werkt hetzelfde als de [vermogenscurve voor verwarmen](../configuratie-verwarmen/vermogenscurve.html): vijf punten, rechte lijnen ertussen, 1 °C hysterese. Tik op een punt om het aan te passen.

De curve vervangt de oude instelling *Koelen vermogen*; bij de eerste start na de update krijgt de curve de frequentie van je oude keuze.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Buitentemperatuur** (punt 1 t/m 5) | -25 t/m 50 °C (stap 1) | 20 / 25 / 30 / 35 / 40 °C | `Vermogenscurve koelen punt 1 buitentemperatuur` t/m `punt 5` | Buitentemperatuur van het punt. |
| **Max frequentie** (punt 1 t/m 5) | 20 t/m 82 Hz (stap 1) | 55 Hz | `Vermogenscurve koelen punt 1 max frequentie` t/m `punt 5` | Hoogste compressorfrequentie bij die buitentemperatuur. |

Koelen gebruikt de koeltabel van de buitenunit: 20, 26, 30, 36, 43, 48, 55, 69, 74 en 82 Hz. De standaard van 55 Hz komt overeen met de oude stand *Maximaal* voor koelen (stand 7). Een te hoge grens kan snel onder het dauwpunt koelen en korte cycli geven; een te lage grens koelt traag.

## Vaste grens

Je kunt de compressor met de curve niet hoger laten draaien dan de vaste grens (de oranje lijn) per buitentemperatuur:

| Buitentemperatuur | Vaste grens |
| :-- | :-- |
| 0 tot 12 °C | 36 Hz |
| 12 tot 18 °C | 42 Hz |
| 18 tot 24 °C | 56 Hz |
| 24 tot 41 °C | 79 Hz |
| 41 tot 45 °C | 61 Hz |
| 45 tot 51 °C | 47 Hz |
| 51 tot 65 °C | 30 Hz |

Buiten dit bereik draait de compressor op de laagste stand. Rond elke overgang zit 1 tot 2 °C marge, zodat de grens niet heen en weer springt.
