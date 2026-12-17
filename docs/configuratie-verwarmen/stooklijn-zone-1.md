---
title: Stooklijn Zone 1
---

# Stooklijn Zone 1

Op het display: **Instellingen › Verwarmen › Stooklijn Zone 1**

![Instellingen › Verwarmen › Stooklijn Zone 1](/images/instellingen/nl/heating_stooklijn.jpg)

De stooklijn definieert de gewenste wateraanvoertemperatuur bij vijf specifieke buitentemperaturen. Tussen deze punten interpoleert OpenAmber vloeiend.

::: tip Stooklijn inregelen
Verlaag de stooklijn geleidelijk bij zacht weer (+10 °C / +15 °C) als het binnen te warm wordt. Verhoog bij koud weer (-10 °C / 0 °C) als de woning niet op temperatuur komt. Wacht na elke aanpassing minimaal 24 tot 48 uur wegens de traagheid van vloerverwarming.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 t/m 45 °C (stap 1) | 35 °C | `Stooklijn Tc @ -10°C` | Gewenste cv-aanvoertemperatuur bij een buitentemperatuur van -10 °C of lager. |
| **0°C** | 15 t/m 45 °C (stap 1) | 30 °C | `Stooklijn Tc @ 0°C` | Gewenste cv-aanvoertemperatuur bij 0 °C buitentemperatuur. |
| **+5°C** | 15 t/m 45 °C (stap 1) | 28 °C | `Stooklijn Tc @ +5°C` | Gewenste cv-aanvoertemperatuur bij +5 °C buitentemperatuur. |
| **+10°C** | 15 t/m 45 °C (stap 1) | 27 °C | `Stooklijn @ +10°C` | Gewenste cv-aanvoertemperatuur bij +10 °C buitentemperatuur. |
| **+15°C** | 15 t/m 45 °C (stap 1) | 25 °C | `Stooklijn @ +15°C` | Gewenste cv-aanvoertemperatuur bij +15 °C buitentemperatuur. |

::: tip Tijdelijk hoger of lager stoken
Voor nachtverlaging of warmte bufferen verschuif je de stooklijn tijdelijk vanuit Home Assistant. Dat is geen instelling op het display; zie [Integratie met Home Assistant](../home-assistant.html#aanvoertemperatuur-sturen-extern-setpoint-of-stooklijnverschuiving).
:::
