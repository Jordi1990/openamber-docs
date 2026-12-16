---
title: EEBUS
---

# EEBUS

Op het display: **Instellingen › Energiebeheer › EEBUS**

![Instellingen › Energiebeheer › EEBUS](/images/instellingen/nl/energie_eebus.jpg)

Met EEBUS praat OpenAmber rechtstreeks met een energiemanagementsysteem (CEM) op je netwerk, zonder bedrading en zonder Home Assistant.

::: tip Ondersteund: evcc
OpenAmber werkt met [evcc](https://evcc.io) als energiemanager. evcc kan de warmtepomp laten bufferen bij zonne-overschot en het verbruik begrenzen.
:::

OpenAmber doet mee met deze EEBUS-functies:

| Functie | Wat het doet |
| :-- | :-- |
| **MPC** (meting stroomverbruik) | OpenAmber meldt het actuele vermogen en het energieverbruik aan de CEM. |
| **MDT** (meting tapwatertemperatuur) | OpenAmber meldt de boilertemperatuur. |
| **OHPCF** (flexibel compressorgebruik) | De CEM kan bij zonne-overschot om extra verbruik vragen. OpenAmber zet dan de stand **Boost**. |
| **LPC** (vermogensbegrenzing, §14a EnWG) | De CEM of netbeheerder kan het verbruik terugschroeven. OpenAmber zet dan de stand **Blokkeren**. Een tussenliggende vermogenslimiet wordt nog niet ondersteund. |

Valt de verbinding met de CEM weg, dan heft OpenAmber een blokkade na 2 uur vanzelf op.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **EEBUS inschakelen** | Aan / Uit | Uit | `EEBUS ingeschakeld` | Zet EEBUS aan. OpenAmber maakt zich dan via mDNS (`_ship._tcp`) bekend op je netwerk, zodat de CEM hem kan vinden. |

## Koppelen met een energiemanager

1. Zet **EEBUS inschakelen** aan.
2. Op het tegel **EEBUS** staat de **SKI** (Subject Key Identifier) van OpenAmber. Die staat ook in Home Assistant als sensor *EEBUS SKI*.
3. Voeg OpenAmber toe in je energiemanager en vul daar deze SKI in. Hoe dat precies gaat, staat in de handleiding van je energiemanager.
4. Is de koppeling gelukt, dan toont het display bij **Verbinding met EMS** de verbonden energiemanager. Met **Verbreek verbinding** maak je de koppeling weer los.

In Home Assistant zie je de status via de sensoren *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* en *EEBUS Vermogenslimiet*.
