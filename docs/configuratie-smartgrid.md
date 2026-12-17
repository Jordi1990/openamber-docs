---
title: Energiebeheer (SG Ready en EEBUS)
---

# Energiebeheer: SG Ready en EEBUS

OpenAmber kan meedoen met slimme energie-aansturing. Bij een overschot aan zonnestroom of goedkope stroom kan de warmtepomp een hogere doeltemperatuur aanhouden en zo warmte opslaan in de vloer en het boilervat. Als het stroomnet vol is of de stroom duur, kan hij juist worden afgeremd of geblokkeerd. Daarmee is je warmtepomp klaar voor dynamische tarieven, thuisbatterijen en energiemanagementsystemen.

Er zijn drie manieren om dat aan te sturen. Ze komen allemaal uit op dezelfde vier SG Ready-standen:

| Aansturing | Hoe | Voor wie |
| :-- | :-- | :-- |
| **SG Ready-contacten** | Twee potentiaalvrije contacten (SGA en SGB) op de binnenunit, bijvoorbeeld van een omvormer of energiemanager | Als je apparatuur een SG Ready-uitgang heeft |
| **Home Assistant** | De select `SG-Ready modus`, bijvoorbeeld vanuit een automatisering op dynamische tarieven | Als je zelf automatiseert, zonder extra bedrading. Zie [voorbeeld 5](./home-assistant.html#voorbeeld-5-dynamische-tarieven-met-sg-modus-zonder-relais) |
| **EEBUS** | Een energiemanagementsysteem (CEM), zoals [evcc](https://evcc.io) (ondersteund), praat via het netwerk met OpenAmber | Als je een EEBUS-energiemanager hebt |

Op het display staan deze instellingen onder **Instellingen > Energiebeheer**, met de tegels **SG Ready** en **EEBUS**.

::: tip Synchronisatie met Home Assistant
Alle onderstaande instellingen zijn via het touchscreen en via Home Assistant aanpasbaar. Wijzigingen worden direct doorgevoerd en opgeslagen.
:::

![Instellingen › Energiebeheer](/images/instellingen/nl/energie.jpg)

## Onderdelen

Tik op het display op een tegel om de instellingen te openen. Elke tegel heeft hieronder een eigen pagina:

- [SG-Ready](./configuratie-smartgrid/sg-ready.html)
- [EEBUS](./configuratie-smartgrid/eebus.html)

---

## De vier standen

| Stand | Contacten (SGA / SGB) | Wat OpenAmber doet |
| :-- | :-- | :-- |
| **Normaal** | open / open | Normale regeling. |
| **Blokkeren** | dicht / open | Geen verwarmen, koelen of tapwater met de compressor. Vorstbeveiliging blijft werken. |
| **Boost** | open / dicht | De doeltemperatuur voor verwarmen en tapwater gaat omhoog met de ingestelde boost. |
| **Max boost** | dicht / dicht | Als Boost, en daarnaast mag het backupelement bijspringen om de verhoogde doeltemperatuur te halen. |

Een stand is actief als de contacten óf de select hem vragen.
