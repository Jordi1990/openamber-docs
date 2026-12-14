---
title: Verwarmen
---

# Verwarmen

De verwarmingsinstellingen bepalen hoe de warmtepomp reageert op de warmtevraag in huis. Je kunt kiezen tussen een weersafhankelijke stooklijn of een vast/extern setpoint, het maximale compressorvermogen begrenzen en de start/stop-temperatuurdrempels finetunen om pendelen te minimaliseren.

::: tip Synchronisatie met Home Assistant
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## Categorie: Algemeen

![Verwarmen algemeen](/images/instellingen-verwarmen-algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmingsmodus** | Stooklijn / Extern setpoint | Stooklijn | `select.heat_mode_select` | Bepaalt hoe de doeltemperatuur voor de cv-aanvoer berekend wordt. Bij `Stooklijn` regelt OpenAmber weersafhankelijk aan de hand van de buitentemperatuur. Bij `Extern setpoint` regelt het systeem op een vaste temperatuur of een via Home Assistant berekend setpoint. |
| **Extern setpoint (°C)** | 15 t/m 45 °C (stap 1) | 30 °C | `number.manual_setpoint` | Gewenste cv-aanvoertemperatuur wanneer verwarmingsmodus op *Extern setpoint* staat. Kan dynamisch door Home Assistant-automatiseringen worden aangepast (bijv. op basis van een slimme thermostaat of energieprijzen). |
| **Verwarmen vermogen** | Beperkt / Zeer laag / Laag / Gemiddeld / Verhoogd / Hoog / Maximaal | Maximaal | `select.heat_compressor_mode` | Begrenzing van het maximale compressorvermogen tijdens verwarmingsbedrijf. Een lagere stand verlaagt de maximale compressorfrequentie, waardoor de warmtepomp stiller draait, een hogere COP behoudt en minder snel gaat pendelen in het tussenseizoen. |

---

## Categorie: Stooklijn

De stooklijn definieert de gewenste wateraanvoertemperatuur bij vijf specifieke buitentemperaturen. Tussen deze punten interpoleert OpenAmber vloeiend.

::: tip Stooklijn inregelen
Verlaag de stooklijn geleidelijk bij zacht weer (+10 °C / +15 °C) als het binnen te warm wordt. Verhoog bij koud weer (-10 °C / 0 °C) als de woning niet op temperatuur komt. Wacht na elke aanpassing minimaal 24 tot 48 uur wegens de traagheid van vloerverwarming.
:::

![Verwarmen stooklijn](/images/instellingen-verwarmen-stooklijn.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 t/m 45 °C (stap 1) | 35 °C | `number.heat_curve_m10` | Gewenste cv-aanvoertemperatuur bij een buitentemperatuur van -10 °C of lager. |
| **0°C** | 15 t/m 45 °C (stap 1) | 30 °C | `number.heat_curve_0` | Gewenste cv-aanvoertemperatuur bij 0 °C buitentemperatuur. |
| **+5°C** | 15 t/m 45 °C (stap 1) | 28 °C | `number.heat_curve_p5` | Gewenste cv-aanvoertemperatuur bij +5 °C buitentemperatuur. |
| **+10°C** | 15 t/m 45 °C (stap 1) | 27 °C | `number.heat_curve_p10` | Gewenste cv-aanvoertemperatuur bij +10 °C buitentemperatuur. |
| **+15°C** | 15 t/m 45 °C (stap 1) | 25 °C | `number.heat_curve_p15` | Gewenste cv-aanvoertemperatuur bij +15 °C buitentemperatuur. |
| **Stooklijn verschuiving zone 1** | -10.0 t/m +10.0 °C (stap 0.5) | 0.0 °C | `number.heat_curve_shift` | Tijdelijke op- of neerwaartse bijstelling van het setpoint voor zone 1, bovenop de waarde uit de stooklijn of het handmatige setpoint; het resultaat blijft beperkt tot 15–45 °C. |
| **Stooklijn verschuiving zone 2** | -10.0 t/m +10.0 °C (stap 0.5) | 0.0 °C | `number.heat_curve_z2_shift` | Dezelfde bijstelling voor zone 2. |

### Stooklijn zone 2

Heb je een tweede afgiftegroep (zone 2), dan heeft die een eigen stooklijn. Op het display staat die onder **Verwarmen > Stooklijn Zone 2**; de tabel hierboven geldt voor **Stooklijn Zone 1**.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **-10°C** | 15 t/m 45 °C (stap 1) | 30 °C | `number.heat_curve_z2_m10` | Gewenste aanvoertemperatuur voor zone 2 bij -10 °C buitentemperatuur of lager. |
| **0°C** | 15 t/m 45 °C (stap 1) | 28 °C | `number.heat_curve_z2_0` | Gewenste aanvoertemperatuur voor zone 2 bij 0 °C. |
| **+5°C** | 15 t/m 45 °C (stap 1) | 26 °C | `number.heat_curve_z2_p5` | Gewenste aanvoertemperatuur voor zone 2 bij +5 °C. |
| **+10°C** | 15 t/m 45 °C (stap 1) | 24 °C | `number.heat_curve_z2_p10` | Gewenste aanvoertemperatuur voor zone 2 bij +10 °C. |
| **+15°C** | 15 t/m 45 °C (stap 1) | 22 °C | `number.heat_curve_z2_p15` | Gewenste aanvoertemperatuur voor zone 2 bij +15 °C. |

Zo gebruikt OpenAmber de twee stooklijnen:

- Heeft alleen zone 1 of alleen zone 2 warmtevraag, dan stookt de warmtepomp op de stooklijn van die zone.
- Hebben beide zones vraag, dan stookt de warmtepomp op de **hoogste** van de twee. Een zone met een [mengventiel](./configuratie-algemeen.html#categorie-mengventielen) mengt dan terug naar haar eigen stooklijn.
- Met **Mengventiel zone 2 aanwezig** aan regelt het mengventiel van zone 2 altijd naar de stooklijn van zone 2.

Ook voor zone 2 geldt de [maximale aanvoertemperatuur](#categorie-beveiliging) als harde grens.

---

## Categorie: Start/Stop

De start- en stopdelta bepalen de hysterese rond het actieve stooklijn- of handmatige setpoint. Deze waarden zijn cruciaal om pendelgedrag te voorkomen.

![Verwarmen start/stop](/images/instellingen-verwarmen-startstop.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Start delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 3.0 °C | `number.compressor_start_delta_heating` | Aantal graden dat de watertemperatuur onder het berekende setpoint moet dalen voordat de compressor mag inschakelen. Een kleinere waarde start sneller; een grotere waarde zorgt voor langere rustpauzes en minder starts. |
| **Stop delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 5.0 °C | `number.compressor_stop_delta_heating` | Aantal graden dat de watertemperatuur boven het setpoint mag oplopen voordat de compressor stopt. Voorkomt vroegtijdige afschakeling tijdens opwarmen. Te laag veroorzaakt korte cycli; te hoog kan leiden tot oververhitting. |

---

## Categorie: Beveiliging

::: tip Beschikbaarheid
De limieten voor de maximale aanvoertemperatuur en de stooklijnverschuiving zitten in de **bètaversie** van de firmware, via het [bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal). In de stabiele release 0.9.3 zitten ze nog niet.
:::

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Maximale aanvoertemperatuur zone 1** | 30 t/m 75 °C (stap 1) | 50 °C | `number.max_supply_temperature_zone1` | Veiligheidslimiet voor de watertemperatuur in zone 1. Blijft de aanvoertemperatuur (met mengventiel: Tv1) tijdens verwarmen boven deze limiet, dan stopt OpenAmber en verschijnt de foutmelding "Aanvoertemperatuur zone te hoog". Vervangt de eerdere 3-wegklep-controle via temperatuur. |
| **Maximale aanvoertemperatuur zone 2** | 30 t/m 75 °C (stap 1) | 50 °C | `number.max_supply_temperature_zone2` | Dezelfde limiet voor zone 2. |

---

## Categorie: Noodbedrijf

![Noodbedrijf](/images/instellingen-verwarmen-noodbedrijf.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Noodbedrijf** | Aan / Uit | Uit | `switch.emergency_mode_enabled` | Schakelt de compressor van de buitenunit volledig uit en laat alle verwarming uitsluitend over aan het elektrische backupelement. Alleen bedoeld bij storingen, onderhoudswerkzaamheden of het testen van het hulpelement. **Let op:** hoog stroomverbruik! |
