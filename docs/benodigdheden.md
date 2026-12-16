---
title: Benodigdheden
---

# Benodigdheden

Op deze pagina staat wat je moet aanschaffen voordat je begint. Eerst het board, dan wat je verder nodig hebt, en tot slot de optionele uitbreidingen.

## 1. Kies je board

**Aanbevolen: Waveshare ESP32-S3 Touch LCD 5 inch (1024x600)**. Dit board komt met een beugel op de plek van het originele scherm, krijgt zijn voeding uit dezelfde 24 V als de oude controller en heeft RS485 aan boord.

| Board | Wanneer kiezen | Firmwarevariant | Detailpagina | Impressie |
| --- | --- | --- | --- | --- |
| Waveshare ESP32-S3 Touch LCD 5 inch (aanbevolen) | Complete vervanging van het originele scherm, met touchscreen. Alleen de **1024x600**-variant (ESP32-S3-Touch-LCD-5-1024X600) werkt; het oudere 800x480-model niet. | `openamber-esp32s3` | [Waveshare 5 inch](./waveshare-5-inch.html) | <img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 inch bracket front" width="180"> |
| Waveshare ESP32-P4 WIFI6 Touch LCD 7 inch | Groter 7-inch touchscreen met bedraad ethernet (W5500). Er is nog geen beugel en geen aparte montagehandleiding voor dit board. | `openamber-esp32p4` | - | - |
| Amber Control Module (Electropaultje / leejoow) | Als je deze module al hebt, of geen scherm wilt en alles via Home Assistant doet. | `openamber-esp32` | [Amber Control Module](./leejoow.html) | <img src="/images/itho-module-install.png" alt="Amber Control Module installatie" width="180"> |

Meer over de boards staat op [Hardware](./hardware.html).

## 2. Verder nodig

Voor de Waveshare 5 inch:

- **Beugel**: twee 3D-geprinte delen. De STL-bestanden staan op [GitHub](https://github.com/Jordi1990/openamber/tree/main/docs). Kun je niet zelf printen, dan kun je de beugel bestellen bij [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/).
- **De 4 originele schermklemmen** van de Amber (die haal je van het oude scherm af).
- Optioneel: 4x M2.5x10 mm schroeven.

Voor elk board:

- Een **USB-C-kabel** en een computer met Chrome of Edge, om de firmware de eerste keer te flashen.
- Klein gereedschap (schroevendraaier) om de regelmodule te openen en de draden om te zetten.

Een netwerk (WiFi, of ethernet bij het P4-board) is niet nodig voor de regeling zelf, maar wel voor updates, Home Assistant en de klok.

## 3. Optioneel

| Uitbreiding | Waarvoor | Meer informatie |
| :-- | :-- | :-- |
| **Home Assistant** | Historie, grafieken en automatiseringen. Niet nodig voor de basiswerking, wel sterk aanbevolen. | [Integratie met Home Assistant](./home-assistant.html) |
| **Bluetooth-sensor buiten** (temperatuur en vochtigheid) | Geeft de [OpenAmber-defrost](./defrost.html) de buitenluchtvochtigheid, zodat die kan uitrekenen hoeveel ijs er groeit. Werkt met sensoren die ATC-, BTHome- of SwitchBot-berichten uitzenden. Heb je al een buitensensor in Home Assistant, dan kun je die ook gebruiken. Beide kan alleen op de schermboards, niet op de Amber Control Module. | [Defrost](./defrost.html#vochtigheidssensor-toevoegen) |
| **Bluetooth-sensor binnen** | Ruimtetemperatuur voor de interne thermostaat, als het display niet in de woonkamer hangt. Ook hier kan een sensor uit Home Assistant (alleen op de schermboards). | [Thermostaat](./configuratie-thermostaat/algemeen.html#ruimtetemperatuur-bron-ble-sensoren-of-home-assistant) |
| **Flowsensor** | Nauwkeurig debiet, thermisch vermogen en COP. Zonder flowsensor kan de flowkalibratie een pompcurve maken. | [Debietbron kiezen](./configuratie-algemeen/opties.html#debietbron-kiezen) |
| **Energiemanagementsysteem** (EEBUS) | Laat bijvoorbeeld evcc de warmtepomp laten bufferen bij zonne-overschot of afremmen. | [Energiebeheer](./configuratie-smartgrid.html) |

## Volgende stap

Alles binnen? Ga verder met [Installatie](./installatie.html).
