---
title: Schema
---

# Schema

Op het display: **Instellingen › Tapwater › Schema**

![Instellingen › Tapwater › Schema](/images/instellingen/nl/dhw_schema.jpg)

Met het weekschema kun je tapwaterverwarming beperken tot specifieke tijden en dagen, bijvoorbeeld om maximaal te profiteren van eigen zonnepanelen of goedkope dalurentarieven.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Tapwater schema** | Aan / Uit | Uit | `Tapwater schema actief` | Schakelt de schemabewaking in. Indien uitgeschakeld mag de boiler op elk moment van de dag laden zodra de temperatuur onder `setpoint - herstart delta` daalt. |
| **Ma t/m Zo** | Aan / Uit | Uit (per dag) | `Tapwater schema Maandag` t/m `Tapwater schema Zondag` | Bepaalt op welke dagen de boiler binnen het tijdvenster mag laden. Op een dag die uit staat, laadt de boiler helemaal niet zolang het schema aan staat. **Let op:** alle dagen staan standaard uit. Zet dus eerst de dagen aan voordat je het schema inschakelt, anders wordt er geen tapwater meer gemaakt. |
| **Starttijd** | 00:00 t/m 23:30 (stap 30 min) | 10:00 | `Tapwater starttijd` | Begintijd van het toegestane laadvenster (bijv. 10:00 uur wanneer zonnepanelen beginnen te leveren). |
| **Eindtijd** | 00:00 t/m 23:30 (stap 30 min) | 17:00 | `Tapwater eindtijd` | Eindtijd van het laadvenster. Ook vensters die over middernacht lopen worden volledig ondersteund (bijv. 22:00 tot 06:00). |
