---
title: Mengventielen
---

# Mengventielen

Op het display: **Instellingen › Algemeen › Mengventielen**

<div class="screen-grid">

![Instellingen › Algemeen › Mengventielen](/images/instellingen/nl/general_mengventielen.jpg)
![Instellingen › Algemeen › Mengventielen › Mengventiel zone 1](/images/instellingen/nl/general_mengventielen_z1.jpg)
![Instellingen › Algemeen › Mengventielen › Mengventiel zone 2](/images/instellingen/nl/general_mengventielen_z2.jpg)

</div>

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Mengventiel zone 1 aanwezig** | Aan / Uit | Uit | `Mengventiel zone 1 aanwezig` | Geeft aan of een gemengde afgiftegroep (Zone 1) met motorgestuurd mengventiel aanwezig is. Activeert de automatische klepsturing en bijbehorende regellogica. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `Mengventiel zone 1 minimum positie` | Minimale openingsstand van mengventiel zone 1. Voorkomt dat het ventiel volledig dichtloopt en zorgt voor een gegarandeerde minimale doorstroming. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `Mengventiel zone 1 maximum positie` | Maximale toelaatbare openingsstand van mengventiel zone 1. |
| **Mengventiel zone 2 aanwezig** | Aan / Uit | Uit | `Mengventiel zone 2 aanwezig` | Geeft aan of een tweede gemengde afgiftegroep (Zone 2) aanwezig is. Activeert mengventielsturing voor zone 2. |
| **Minimum positie** | 0 t/m 100% (stap 1) | 0% | `Mengventiel zone 2 minimum positie` | Minimale openingsstand van mengventiel zone 2. |
| **Maximum positie** | 0 t/m 100% (stap 1) | 100% | `Mengventiel zone 2 maximum positie` | Maximale toelaatbare openingsstand van mengventiel zone 2. |

De PID-regelaars van de mengventielen stel je in bij [Geavanceerd > PID-regeling](../configuratie-geavanceerd/pid-regeling.html#mengventielen-zone-1-en-2).
