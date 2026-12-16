---
title: Tapwater
---

# Tapwater

Op het display: **Instellingen › Bijverwarmen › Tapwater**

![Instellingen › Bijverwarmen › Tapwater](/images/instellingen/nl/bijverwarmen_tapwater.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Min. verwarmsnelheid** | 0.00 t/m 5.00 °C/min (stap 0.01) | 0.12 °C/min | `Tapwater backup heater min verwarmsnelheid` | Minimale gemiddelde stijging van de boilertemperatuur per minuut. Als de opwarming trager verloopt dan deze waarde (bijv. bij zware vorst), mag de backupverwarming bijspringen. |
| **Backupvertraging** | 0 t/m 60 min (stap 1) | 5 min | `Tapwater backup heater vertraging` | Wachttijd waarin de verwarmsnelheid continu onder de minimale drempel moet blijven voordat de backup daadwerkelijk wordt geactiveerd. Voorkomt vroegtijdig inschakelen. |
