---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Verwarmen › Algemeen**

![Instellingen › Verwarmen › Algemeen](/images/instellingen/nl/heating_algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmingsmodus** | Stooklijn / Extern setpoint | Stooklijn | `Verwarmingsmodus` | Bepaalt hoe de doeltemperatuur voor de cv-aanvoer berekend wordt. Bij `Stooklijn` regelt OpenAmber weersafhankelijk aan de hand van de buitentemperatuur. Bij `Extern setpoint` regelt het systeem op een vaste temperatuur of een via Home Assistant berekend setpoint. |
| **Extern setpoint (°C)** | 15 t/m 45 °C (stap 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Gewenste cv-aanvoertemperatuur wanneer verwarmingsmodus op *Extern setpoint* staat. Kan dynamisch door Home Assistant-automatiseringen worden aangepast (bijv. op basis van een slimme thermostaat of energieprijzen). |

Het maximale compressorvermogen stel je in met de [vermogenscurve](./vermogenscurve.html).
