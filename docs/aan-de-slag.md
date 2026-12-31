---
title: Aan de slag
next: /benodigdheden.md
---

# Aan de slag met OpenAmber

Deze pagina is het stappenplan van nul tot een werkende warmtepomp met OpenAmber. Volg de stappen in deze volgorde. Weet je nog niet precies wat OpenAmber is, lees dan eerst [Wat is OpenAmber?](./wat-is-openamber.html).

## Stap 1: Aanschaffen

Kies je board en verzamel de onderdelen. Voor de meeste mensen is dat de **Waveshare ESP32-S3 Touch LCD 5 inch (1024x600)** met een 3D-geprinte beugel, zodat het scherm op de plek van het originele scherm komt.

Zie [Benodigdheden](./benodigdheden.html) voor de boodschappenlijst, de keuze tussen de boards en de optionele sensoren.

## Stap 2: Installeren

1. [Firmware flashen](./installatie/firmware-flashen.html): zet de OpenAmber-firmware op het board, het liefst voordat je het inbouwt.
2. [Hardware aansluiten](./installatie/hardware-aansluiten.html): verplaats de 24 V-voeding en de Modbus-draden van de originele controller naar het nieuwe board.
3. [Eerste opstart en netwerk](./installatie/eerste-opstart.html): verbind met WiFi en koppel eventueel Home Assistant.
4. [Basiscontrole](./installatie/basiscontrole.html): controleer dat de communicatie met de warmtepomp werkt en de sensoren kloppen.

## Stap 3: Basisinstellingen

Stel daarna in wat elke installatie nodig heeft:

1. [Verwarmen](./installatie/verwarmen.html): thermostaat, stooklijn en start-/stopdelta.
2. [Tapwater](./installatie/tapwater.html): alleen als je een boilervat hebt.
3. [Koelen](./installatie/koelen.html): optioneel.
4. [Energiebeheer](./installatie/smartgrid.html): optioneel, voor SG Ready, EEBUS of dynamische tarieven.

## Stap 4: Na een week

Kijk na ongeveer een week met de [controlelijst na de eerste week](./installatie/controle-na-eerste-week.html) of comfort, aantal starts en tapwater kloppen, en stel bij waar nodig.

## Verder verdiepen

- [Configuratie](./configuratie.html): alle instellingen per tabblad op het display, met standaardwaarden en advies.
- [Ontdooien (defrost)](./defrost.html): hoe de OpenAmber-defrost werkt en wanneer een vochtigheidssensor helpt.
- [Integratie met Home Assistant](./home-assistant.html): voorbeelden voor een dynamische stooklijn, nachtverlaging, warmte bufferen, koelen op dauwpunt en dynamische tarieven.
- [Problemen & FAQ](./troubleshooting.html): foutcodes en veelvoorkomende problemen.
