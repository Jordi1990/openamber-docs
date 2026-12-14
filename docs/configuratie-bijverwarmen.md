---
title: Bijverwarmen
---

# Bijverwarmen

De instellingen voor bijverwarmen beheren het inschakelen van een elektrische of externe bijverwarming (backupverwarming) wanneer de warmtepomp bij lage buitentemperaturen of tijdens ontdooicycli extra capaciteit nodig heeft.

::: tip Home Assistant synchronisatie
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## Categorie: Algemeen

![Algemeen](/images/instellingen-bijverwarmen-algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Backup element** | Intern verwarmingselement / Externe backup verwarming | Intern verwarmingselement | `select.backup_heating_mode` | Keuze tussen het ingebouwde elektrische element van de Amber of een extern aangestuurde backupverwarming (bijv. een cv-ketel in een hybride installatie). |

::: info Bedrading back-uprelais (huidige software)
Het interne element schakelt OpenAmber via holding register **1109**, het CV-signaal (klem 1, Com/CV) voor een externe backup via register **1110**. Register **1108** is niet meer in gebruik: oudere software-versies stuurden daar het CV-signaal op; het wordt nu alleen bij het opstarten uitgeschakeld. In de onderhoudsmodus kunnen de relais handmatig worden geschakeld via de (standaard uitgeschakelde) schakelaars "Backup verwarmingselement (Onderhoud)" en "CV Hybride backup relais (Onderhoud)".
:::
| **Boosttemperatuur bij ontdooien** | -15 t/m 15 °C (stap 1) | -3 °C | `number.defrost_backup_heater_boost_temperature_sensor` | Buitentemperatuurdrempel waaronder de backupverwarming direct na een ontdooicyclus mag inschakelen om de afkoeling van het cv-systeem snel te compenseren. |

---

## Categorie: Verwarmen

![Verwarmen](/images/instellingen-bijverwarmen-verwarmen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Backup °min drempel** | 0 t/m 600 °C·min (stap 5) | 40 °C·min | `number.backup_heater_degmin_threshold` | Graadminutendrempel voor het inschakelen van de backupverwarming tijdens cv-bedrijf. Zodra het cumulatieve tekort tussen setpoint en actuele watertemperatuur deze drempel overschrijdt, schakelt de backup in. Een hogere waarde bespaart stroom; een lagere waarde geeft sneller comfort. |
| **Stop delta backup element** | 0.0 t/m 10.0 °C (stap 0.1) | 2.0 °C | `number.backup_heater_stop_delta` | Temperatuur marge waarop het backupelement weer uitschakelt: zowel de gemeten als de op het opwarmtempo voorspelde aanvoertemperatuur moet `setpoint + delta` halen. Op 0.0 schakelt het element uit zodra het setpoint (voorspeld) wordt bereikt. Een grotere marge geeft meer warmtebuffer en minder schakelcycli, maar verbruikt meer elektriciteit. Beschikbaar vanaf 1.0.0-beta.1 ([bètakanaal](./installatie/firmware-flashen.html#updaten-en-updatekanaal)). |
| **Backup element blokkeren boven buitentemperatuur** | -10 t/m 30 °C (stap 1) | 30 °C | `number.backup_heater_outside_block_temperature` | Boven deze buitentemperatuur (gemiddelde Ta over het laatste uur) schakelen de graadminuten het backupelement niet in tijdens verwarmen. Zo voorkom je dat het element bij zacht weer bijspringt, bijvoorbeeld na een nachtverlaging. De standaard (30 °C, het maximum) blokkeert in de praktijk nooit; er verandert dus pas iets als je hem verlaagt. Is er geen geldig gemiddelde, dan wordt niet geblokkeerd. |

---

## Categorie: Tapwater

![Tapwater](/images/instellingen-bijverwarmen-tapwater.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Min. verwarmsnelheid** | 0.00 t/m 5.00 °C/min (stap 0.01) | 0.12 °C/min | `number.dhw_backup_min_avg_rate` | Minimale gemiddelde stijging van de boilertemperatuur per minuut. Als de opwarming trager verloopt dan deze waarde (bijv. bij zware vorst), mag de backupverwarming bijspringen. |
| **Backupvertraging** | 0 t/m 60 min (stap 1) | 5 min | `number.dhw_backup_min_avg_rate_delay_minutes` | Wachttijd waarin de verwarmsnelheid continu onder de minimale drempel moet blijven voordat de backup daadwerkelijk wordt geactiveerd. Voorkomt vroegtijdig inschakelen. |
