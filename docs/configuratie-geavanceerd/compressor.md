---
title: Compressor
---

# Compressor

Op het display: **Instellingen › Geavanceerd › Compressor**

![Instellingen › Geavanceerd › Compressor](/images/instellingen/nl/advanced_compressor.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Compressor hysterese** | 0.1 t/m 2.0 °C (stap 0.1) | 1.0 °C | `Compressor hysterese` | Zolang de regeltemperatuur binnen deze afstand van het setpoint blijft, wordt de huidige compressorstand vastgehouden. Voorkomt dat de PID-uitgang binnen de deadband de compressor tussen twee aangrenzende vermogensstanden laat schakelen. |
| **Buitenunit optimalisaties** | Aan / Uit | Aan | `Buitenunit optimalisaties` | Schrijft bij het starten de OpenAmber-frequentietabel naar het RAM van de buitenunit (stand 1 t/m 10: verwarmen 20/28/36/43/55/63/72/79/85/90 Hz, koelen 20/26/30/36/43/48/55/69/74/82 Hz) en schakelt de eigen begrenzing van de unit per buitentemperatuur uit; OpenAmber past die begrenzing dan zelf toe. De lagere frequenties in de lage standen geven meer regelruimte bij licht belaste systemen. Wat dat betekent voor het minimumvermogen per model staat bij [Vermogen en rendement](../vermogen-en-rendement.html). Wordt overgeslagen bij HPS-buitenunits. |

::: tip Standaard frequentietabel
Staat **Buitenunit optimalisaties** uit, dan blijft de standaard frequentietabel van de buitenunit actief; de Hz-waarden per vermogensstand hangen dan af van de firmware van de buitenunit. De vermogensstanden begrenzen altijd alleen het maximum; de PID regelt daarbinnen.
:::
