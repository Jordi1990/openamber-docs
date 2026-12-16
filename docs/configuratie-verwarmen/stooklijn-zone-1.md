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
| **Stooklijn verschuiving zone 1** | -10.0 t/m +10.0 °C (stap 0.5) | 0.0 °C | `Stooklijn verschuiving zone 1` | Tijdelijke op- of neerwaartse bijstelling van het setpoint voor zone 1, bovenop de waarde uit de stooklijn of het handmatige setpoint; het resultaat blijft beperkt tot 15–45 °C. |
| **Stooklijn verschuiving zone 2** | -10.0 t/m +10.0 °C (stap 0.5) | 0.0 °C | `Stooklijn verschuiving zone 2` | Dezelfde bijstelling voor zone 2. |
