---
title: Start/stop
---

# Start/stop

Op het display: **Instellingen › Verwarmen › Start/stop**

![Instellingen › Verwarmen › Start/stop](/images/instellingen/nl/heating_start_stop.jpg)

De start- en stopdelta bepalen de hysterese rond het actieve stooklijn- of handmatige setpoint. Deze waarden zijn cruciaal om pendelgedrag te voorkomen.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Start delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 3.0 °C | `Compressor start delta` | Aantal graden dat de watertemperatuur onder het berekende setpoint moet dalen voordat de compressor mag inschakelen. Een kleinere waarde start sneller; een grotere waarde zorgt voor langere rustpauzes en minder starts. |
| **Stop delta (°C)** | 0.1 t/m 10.0 °C (stap 0.1) | 5.0 °C | `Compressor stop delta` | Aantal graden dat de watertemperatuur boven het setpoint mag oplopen voordat de compressor stopt. Voorkomt vroegtijdige afschakeling tijdens opwarmen. Te laag veroorzaakt korte cycli; te hoog kan leiden tot oververhitting. |
