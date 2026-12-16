---
title: Stooklijn Zone 2
---

# Stooklijn Zone 2

Op het display: **Instellingen › Verwarmen › Stooklijn Zone 2**

![Instellingen › Verwarmen › Stooklijn Zone 2](/images/instellingen/nl/heating_stooklijn_z2.jpg)

Heb je een tweede afgiftegroep (zone 2), dan heeft die een eigen stooklijn. Op het display staat die onder **Verwarmen > Stooklijn Zone 2**; de tabel hierboven geldt voor **Stooklijn Zone 1**.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 t/m 45 °C (stap 1) | 30 °C | `Stooklijn zone 2 @ -10°C` | Gewenste aanvoertemperatuur voor zone 2 bij -10 °C buitentemperatuur of lager. |
| **0°C** | 15 t/m 45 °C (stap 1) | 28 °C | `Stooklijn zone 2 @ 0°C` | Gewenste aanvoertemperatuur voor zone 2 bij 0 °C. |
| **+5°C** | 15 t/m 45 °C (stap 1) | 26 °C | `Stooklijn zone 2 @ +5°C` | Gewenste aanvoertemperatuur voor zone 2 bij +5 °C. |
| **+10°C** | 15 t/m 45 °C (stap 1) | 24 °C | `Stooklijn zone 2 @ +10°C` | Gewenste aanvoertemperatuur voor zone 2 bij +10 °C. |
| **+15°C** | 15 t/m 45 °C (stap 1) | 22 °C | `Stooklijn zone 2 @ +15°C` | Gewenste aanvoertemperatuur voor zone 2 bij +15 °C. |

Zo gebruikt OpenAmber de twee stooklijnen:

- Heeft alleen zone 1 of alleen zone 2 warmtevraag, dan stookt de warmtepomp op de stooklijn van die zone.
- Hebben beide zones vraag, dan stookt de warmtepomp op de **hoogste** van de twee. Een zone met een [mengventiel](../configuratie-algemeen/mengventielen.html) mengt dan terug naar haar eigen stooklijn.
- Met **Mengventiel zone 2 aanwezig** aan regelt het mengventiel van zone 2 altijd naar de stooklijn van zone 2.

Ook voor zone 2 geldt de [maximale aanvoertemperatuur](./beveiliging.html) als harde grens.
