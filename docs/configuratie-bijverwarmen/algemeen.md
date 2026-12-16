---
title: Algemeen
---

# Algemeen

Op het display: **Instellingen › Bijverwarmen › Algemeen**

![Instellingen › Bijverwarmen › Algemeen](/images/instellingen/nl/bijverwarmen_algemeen.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Backup element** | Intern verwarmingselement / Externe backup verwarming | Intern verwarmingselement | `Backup verwarmingsmodus` | Keuze tussen het ingebouwde elektrische element van de Amber of een extern aangestuurde backupverwarming (bijv. een cv-ketel in een hybride installatie). |
| **Boosttemperatuur bij ontdooien** | -15 t/m 15 °C (stap 1) | -3 °C | `Defrost boost buitentemperatuur` | Buitentemperatuurdrempel waaronder de backupverwarming direct na een ontdooicyclus mag inschakelen om de afkoeling van het cv-systeem snel te compenseren. |

::: info Bedrading backuprelais (huidige software)
Het interne element schakelt OpenAmber via holding register **1109**, het CV-signaal (klem 1, Com/CV) voor een externe backup via register **1110**. Register **1108** is niet meer in gebruik: oudere softwareversies stuurden daar het CV-signaal op; het wordt nu alleen bij het opstarten uitgeschakeld. In de onderhoudsmodus kunnen de relais handmatig worden geschakeld via de (standaard uitgeschakelde) schakelaars "Backup verwarmingselement (Onderhoud)" en "CV Hybride backup relais (Onderhoud)".
:::
