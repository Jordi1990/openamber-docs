---
title: Wat is OpenAmber?
---

# Wat is OpenAmber?

OpenAmber is een vervangende regeling voor de Itho Daalderop Amber-warmtepomp. Het vervangt de originele WinCE-controller (het scherm in de regelmodule van de binnenunit) door een ESP32-board met firmware op basis van [ESPHome](https://esphome.io). De binnen- en buitenunit zelf blijven zoals ze zijn: OpenAmber praat via Modbus (RS485) met beide units en neemt alleen de regeling over.

![OpenAmber-homescherm](/images/home.jpg)

## Voor welke warmtepompen?

OpenAmber is gemaakt voor de **Itho Daalderop Amber 65, 95 en 120**. Ook de **HP-S**-warmtepompen worden ondersteund. De firmware herkent het model zelf via de buitenunit. Bij een HP-S-buitenunit laat OpenAmber de eigen frequentietabel van de unit staan (zie [Buitenunit optimalisaties](./configuratie-geavanceerd/compressor.html)).

## Wat levert het je op?

| Onderwerp | Wat OpenAmber doet |
| :-- | :-- |
| **Bediening** | Een vlot 5-inch touchscreen in de originele regelmodule, in het Nederlands, Duits of Engels. Of een board zonder scherm, als je alles via Home Assistant doet. |
| **Rendement en comfort** | De compressor moduleert met een PID-regelaar op de aanvoertemperatuur, en kan verder terugmoduleren (tot 20 Hz) dan de originele software. In het voor- en najaar draait de warmtepomp daardoor langer door in plaats van te pendelen. Zie [Vermogen en rendement](./vermogen-en-rendement.html). |
| **Verwarmen** | Weersafhankelijke stooklijn of een extern setpoint, twee zones met eigen stooklijn en optionele mengventielen, en een maximale aanvoertemperatuur per zone als beveiliging. |
| **Tapwater** | Weekschema (bijvoorbeeld laden op zonnestroom), vermogenscurve per buitentemperatuur en legionellapreventie. |
| **Koelen** | Koelen op een intern of extern setpoint, met een dauwpuntregeling vanuit Home Assistant. |
| **Ontdooien** | Een eigen defrost-algoritme dat beslist wanneer de buitenunit ontdooit. Met een optionele vochtigheidssensor buiten rekent het uit hoeveel ijs er op de verdamper groeit. Zie [Ontdooien (defrost)](./defrost.html). |
| **Energiemanagement** | SG Ready (via de contacten of software) en EEBUS, zodat een energiemanagementsysteem de warmtepomp kan laten bufferen bij zonne-overschot of goedkope stroom en hem kan afremmen als het net vol is. Zie [Energiebeheer](./configuratie-smartgrid.html). |
| **Home Assistant** | Alle instellingen en metingen zijn direct beschikbaar via de ESPHome-integratie. Je kunt alles volgen en automatiseren. Home Assistant is niet verplicht. |
| **Inzicht** | Debiet, thermisch vermogen en COP (met een flowsensor of een pompcurve uit de flowkalibratie), en optioneel anonieme statistieken op het [communitydashboard](https://openamber.nl/devices). |
| **Updates** | Nieuwe versies installeer je via het display. Je kiest zelf tussen het stabiele kanaal en het bètakanaal. |

## Wat blijft hetzelfde?

- De binnen- en buitenunit, de leidingen en de elektrische installatie.
- De eigen beveiligingen van de buitenunit. OpenAmber vraagt de buitenunit om te verwarmen, koelen of ontdooien; de buitenunit bewaakt zelf nog steeds druk, temperatuur en stroom.
- De originele controller heb je niet meer nodig. Bewaar hem wel: zet je de Modbus-draden terug, dan werkt de warmtepomp weer zoals vroeger.

## Stabiel en bèta

OpenAmber heeft een stabiele versie en een bètaversie. Nieuwe functies komen eerst in de bèta.

## Is het iets voor mij?

OpenAmber is een communityproject en geen product van Itho Daalderop. Je installeert het op eigen risico. Je moet de regelmodule van de binnenunit kunnen openen en een paar draden kunnen omzetten (24 V voeding en de Modbus-draden A en B). Verder heb je een computer nodig om de firmware de eerste keer op het board te zetten.

De broncode staat op [GitHub](https://github.com/Jordi1990/openamber) onder de GNU GPL v3-licentie. Vragen, fouten en ideeën zijn welkom, zie [Bijdragen & Support](./contributing.html).

## Volgende stap

Ga naar [Aan de slag](./aan-de-slag.html) voor het stappenplan, of direct naar [Benodigdheden](./benodigdheden.html) om te zien wat je moet aanschaffen.
