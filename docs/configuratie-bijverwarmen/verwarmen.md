---
title: Verwarmen
---

# Verwarmen

Op het display: **Instellingen › Bijverwarmen › Verwarmen**

![Instellingen › Bijverwarmen › Verwarmen](/images/instellingen/nl/bijverwarmen_verwarmen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Backup °min drempel** | 0 t/m 600 °C·min (stap 5) | 40 °C·min | `Backup element graadminuten` | Graadminutendrempel voor het inschakelen van de backupverwarming tijdens cv-bedrijf. Zodra het cumulatieve tekort tussen setpoint en actuele watertemperatuur deze drempel overschrijdt, schakelt de backup in. Een hogere waarde bespaart stroom; een lagere waarde geeft sneller comfort. |
| **Stop delta backup element** | 0.0 t/m 10.0 °C (stap 0.1) | 2.0 °C | `Backup element stop delta` | Temperatuurmarge waarop het backupelement weer uitschakelt: zowel de gemeten als de op het opwarmtempo voorspelde aanvoertemperatuur moet `setpoint + delta` halen. Op 0.0 schakelt het element uit zodra het setpoint (voorspeld) wordt bereikt. Een grotere marge geeft meer warmtebuffer en minder schakelcycli, maar verbruikt meer elektriciteit. Beschikbaar in de bètaversie ([bètakanaal](../installatie/firmware-flashen.html#updaten-en-updatekanaal)). |
| **Backup element blokkeren boven buitentemperatuur** | -10 t/m 30 °C (stap 1) | 30 °C | `Backup element blokkeren boven buitentemperatuur` | Boven deze buitentemperatuur (gemiddelde Ta over het laatste uur) schakelen de graadminuten het backupelement niet in tijdens verwarmen. Zo voorkom je dat het element bij zacht weer bijspringt, bijvoorbeeld na een nachtverlaging. De standaard (30 °C, het maximum) blokkeert in de praktijk nooit; er verandert dus pas iets als je hem verlaagt. Is er geen geldig gemiddelde, dan wordt niet geblokkeerd. |
