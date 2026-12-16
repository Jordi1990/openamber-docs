---
title: Heizkurve Zone 2
---

# Heizkurve Zone 2

Am Display: **Einstellungen › Heizen › Heizkurve Zone 2**

![Einstellungen › Heizen › Heizkurve Zone 2](/images/instellingen/de/heating_stooklijn_z2.jpg)

Hast du einen zweiten Heizkreis (Zone 2), hat dieser eine eigene Heizkurve. Am Display steht sie unter **Heizen > Heizkurve Zone 2**; die Tabelle oben gilt für **Heizkurve Zone 1**.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 bis 45 °C (Schritt 1) | 30 °C | `Stooklijn zone 2 @ -10°C` | Gewünschte Vorlauftemperatur für Zone 2 bei -10 °C außen oder darunter. |
| **0°C** | 15 bis 45 °C (Schritt 1) | 28 °C | `Stooklijn zone 2 @ 0°C` | Gewünschte Vorlauftemperatur für Zone 2 bei 0 °C. |
| **+5°C** | 15 bis 45 °C (Schritt 1) | 26 °C | `Stooklijn zone 2 @ +5°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +5 °C. |
| **+10°C** | 15 bis 45 °C (Schritt 1) | 24 °C | `Stooklijn zone 2 @ +10°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +10 °C. |
| **+15°C** | 15 bis 45 °C (Schritt 1) | 22 °C | `Stooklijn zone 2 @ +15°C` | Gewünschte Vorlauftemperatur für Zone 2 bei +15 °C. |

So nutzt OpenAmber die beiden Heizkurven:

- Hat nur Zone 1 oder nur Zone 2 eine Wärmeanforderung, heizt die Wärmepumpe nach der Kurve dieser Zone.
- Haben beide Zonen Bedarf, heizt die Wärmepumpe nach der **höheren** der beiden. Eine Zone mit [Mischer](../einstellungen-allgemein/mischer.html) mischt dann auf ihre eigene Kurve herunter.
- Mit **Mischer Zone 2 vorhanden** eingeschaltet regelt der Mischer von Zone 2 immer auf die Kurve von Zone 2.

Auch für Zone 2 gilt die [maximale Vorlauftemperatur](./schutz.html) als harte Grenze.
