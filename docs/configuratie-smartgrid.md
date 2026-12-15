---
title: Energiebeheer (SG Ready en EEBUS)
---

# Energiebeheer: SG Ready en EEBUS

OpenAmber kan meedoen met slimme energie-aansturing. Bij een overschot aan zonnestroom of goedkope stroom kan de warmtepomp een hogere doeltemperatuur aanhouden en zo warmte opslaan in de vloer en het boilervat. Als het stroomnet vol is of de stroom duur, kan hij juist worden afgeremd of geblokkeerd. Daarmee is je warmtepomp klaar voor dynamische tarieven, thuisbatterijen en energiemanagementsystemen.

Er zijn drie manieren om dat aan te sturen. Ze komen allemaal uit op dezelfde vier SG Ready-standen:

| Aansturing | Hoe | Voor wie |
| :-- | :-- | :-- |
| **SG Ready-contacten** | Twee potentiaalvrije contacten (SGA en SGB) op de binnenunit, bijvoorbeeld van een omvormer of energiemanager | Als je apparatuur een SG Ready-uitgang heeft |
| **Home Assistant** | De select `SG-Ready modus`, bijvoorbeeld vanuit een automatisering op dynamische tarieven | Als je zelf automatiseert, zonder extra bedrading. Zie [voorbeeld 3](./home-assistant.html#voorbeeld-3-dynamische-tarieven-met-sg-modus-zonder-relais) |
| **EEBUS** | Een energiemanagementsysteem (CEM), zoals evcc, praat via het netwerk met OpenAmber | Als je een EEBUS-energiemanager hebt |

Op het display staan deze instellingen onder **Instellingen > Energiebeheer**, met de subtabbladen **SG Ready** en **EEBUS**.

::: tip Synchronisatie met Home Assistant
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

## De vier standen

| Stand | Contacten (SGA / SGB) | Wat OpenAmber doet |
| :-- | :-- | :-- |
| **Normaal** | open / open | Normale regeling. |
| **Blokkeren** | dicht / open | Geen verwarmen, koelen of tapwater met de compressor. Vorstbeveiliging blijft werken. |
| **Boost** | open / dicht | De doeltemperatuur voor verwarmen en tapwater gaat omhoog met de ingestelde boost. |
| **Max boost** | dicht / dicht | Als Boost, en daarnaast mag het backupelement bijspringen om de verhoogde doeltemperatuur te halen. |

Een stand is actief als de contacten óf de select hem vragen.

## Categorie: SG Ready

![SmartGrid](/images/instellingen-smartgrid.jpg)

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Verwarmingsboost (°C)** | 0 t/m 10 °C (stap 1) | 5 °C | `number.sg_ready_heating_boost_temperature_number` | Extra verhoging van de cv-aanvoertemperatuur bovenop het stooklijn- of handmatige setpoint bij Boost en Max boost. Hiermee wordt de vloer als warmtebuffer opgeladen. Beperk de boost om oververhitting in huis te voorkomen. |
| **Tapwater boost (°C)** | 0 t/m 25 °C (stap 1) | 5 °C | `number.sg_ready_dhw_boost_temperature_number` | Extra verhoging van de boilertemperatuur bovenop het normale tapwatersetpoint bij Boost en Max boost. Zo laadt de boiler door met goedkope stroom en is er later op de dag geen dure stroom nodig. |
| **SG-Ready modus** | Normaal / Blokkeren / Boost / Max boost | Normaal | `select.sg_ready_mode_select` | Kiest de stand vanuit software, naast de contacten. Niet op het touchscreen: je zet hem via Home Assistant, de webinterface of EEBUS. Wordt niet bewaard: na een herstart staat hij weer op `Normaal`. |

---

## Categorie: EEBUS

Met EEBUS praat OpenAmber rechtstreeks met een energiemanagementsysteem (CEM) op je netwerk, zonder bedrading en zonder Home Assistant. OpenAmber doet mee met deze EEBUS-functies:

| Functie | Wat het doet |
| :-- | :-- |
| **MPC** (meting stroomverbruik) | OpenAmber meldt het actuele vermogen en het energieverbruik aan de CEM. |
| **MDT** (meting tapwatertemperatuur) | OpenAmber meldt de boilertemperatuur. |
| **OHPCF** (flexibel compressorgebruik) | De CEM kan bij zonne-overschot om extra verbruik vragen. OpenAmber zet dan de stand **Boost**. |
| **LPC** (vermogensbegrenzing, §14a EnWG) | De CEM of netbeheerder kan het verbruik terugschroeven. OpenAmber zet dan de stand **Blokkeren**. Een tussenliggende vermogenslimiet wordt nog niet ondersteund. |

Valt de verbinding met de CEM weg, dan heft OpenAmber een blokkade na 2 uur vanzelf op.

| Instelling | Opties / Bereik | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **EEBUS inschakelen** | Aan / Uit | Uit | `switch.eebus_enabled_switch` | Zet EEBUS aan. OpenAmber maakt zich dan via mDNS (`_ship._tcp`) bekend op je netwerk, zodat de CEM hem kan vinden. |

### Koppelen met een energiemanager

1. Zet **EEBUS inschakelen** aan.
2. Op het subtabblad **EEBUS** staat de **SKI** (Subject Key Identifier) van OpenAmber. Die staat ook in Home Assistant als sensor *EEBUS SKI*.
3. Voeg OpenAmber toe in je energiemanager en vul daar deze SKI in. Hoe dat precies gaat, staat in de handleiding van je energiemanager.
4. Is de koppeling gelukt, dan toont het display bij **Verbinding met EMS** de verbonden energiemanager. Met **Verbreek verbinding** maak je de koppeling weer los.

In Home Assistant zie je de status via de sensoren *EEBUS Status*, *EEBUS Verbonden*, *EEBUS EMS*, *EEBUS Laatste actie* en *EEBUS Vermogenslimiet*.
