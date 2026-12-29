---
title: Vermogenscurve
---

# Vermogenscurve

Op het display: **Instellingen › Tapwater › Vermogenscurve**

![Instellingen › Tapwater › Vermogenscurve](/images/instellingen/nl/dhw_vermogenscurve.jpg)

Bij lage buitentemperaturen duurt het opwarmen van tapwater langer. Met de vermogenscurve voor tapwater geef je per buitentemperatuur de maximale compressorfrequentie op: rustig en zuinig opwarmen als het zacht is, meer vermogen bij vorst. Ze werkt hetzelfde als de [vermogenscurve voor verwarmen](../configuratie-verwarmen/vermogenscurve.html): vijf punten, rechte lijnen ertussen, 1 °C hysterese. Tik op een punt om het aan te passen.

De curve vervangt *Basisvermogen*, *Wintervermogen* en de *Wintertemperatuurdrempel*. Bij de eerste start na de update zet OpenAmber je oude instellingen om: het wintervermogen tot en met de drempel, het basisvermogen vanaf 1 °C boven de drempel. Met de standaardwaarden is dat 72 Hz tot en met 5 °C en 43 Hz vanaf 6 °C (de schermafbeelding).

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Buitentemperatuur** (punt 1 t/m 5) | -25 t/m 50 °C (stap 1) | -10 / 0 / 5 / 6 / 15 °C | `Vermogenscurve tapwater punt 1 buitentemperatuur` t/m `punt 5` | Buitentemperatuur van het punt. |
| **Max frequentie** (punt 1 t/m 5) | 20 t/m 90 Hz (stap 1) | 72 / 72 / 72 / 43 / 43 Hz | `Vermogenscurve tapwater punt 1 max frequentie` t/m `punt 5` | Hoogste compressorfrequentie bij die buitentemperatuur. |

[Stille modus](../configuratie-algemeen/stille-modus.html) begrenst tapwater daarnaast nog steeds. Ook voor tapwater geldt de [vaste grens](../configuratie-verwarmen/vermogenscurve.html#vaste-grens) per buitentemperatuur (de oranje lijn).
