---
title: Waveshare ESP32-S3 Touch LCD 5''
---

# Waveshare ESP32-S3 Touch LCD 5'' installatie en mods

Deze handleiding beschrijft de aansluiting, mechanische montage en uitbreidingen voor de Waveshare ESP32-S3 Touch LCD 5'' in de regelmodule van de Itho Daalderop Amber.

## Overzicht

- Productpagina: [Waveshare ESP32-S3 Touch LCD 5'' 1024X600 Wiki](https://www.waveshare.com/wiki/ESP32-S3-Touch-LCD-5-1024X600)
- Gebruiksscenario: aanbevolen oplossing met geïntegreerd touchscreen
- Firmwarevariant: `openamber-esp32s3`

::: warning Alleen de 1024x600-variant
De firmware gebruikt het MIPI-RGB-paneelmodel `WAVESHARE-5-1024X600` en werkt alleen op de ESP32-S3-Touch-LCD-5 met **1024x600**-scherm (productpagina hierboven). Het oudere ESP32-S3-Touch-LCD-5-model met 800x480-paneel wordt niet ondersteund.
:::

## Benodigdheden

- Waveshare ESP32-S3 Touch LCD 5'' 1024X600
- 3D-geprinte bracketdelen:
  - [OpenAmber Screen Bracket Part 1 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part1-v2.0.stl)
  - [OpenAmber Screen Bracket Part 2 v2.0 (STL)](https://github.com/Jordi1990/openamber/blob/main/docs/OpenAmber_Screen_Bracket_Part2-v2.0.stl)
- 4x originele Amber-schermklemmen (tighteners)
- Optioneel: 4x M2.5x10 mm schroeven
- Optioneel: flowsensor (bijv. YF-DN50-S) en een weerstand van 4,7 kΩ, zie [Flowsensor aansluiten](#flowsensor-aansluiten-optioneel)

Tip: de STL-modellen zijn ontworpen voor printen zonder support en geoptimaliseerd voor 0.2 mm laaghoogte. Kun je niet zelf printen, dan kun je de beugel bestellen bij [Laser & Layers](https://www.laserandlayers.nl/product/openamber-waveshare-bracket/).

## Impressie

<img src="/images/Bracket-Assembly-Front.jpeg" alt="Waveshare 5 inch montage in de regelmodule" width="520">

## Waveshare aansluiten (RS485 en voeding)

De Waveshare-module vervangt het originele scherm en neemt de draden over die daar zaten: de 24V-voeding en de Modbus-lijn (RS485) uit het binnendeel van de warmtepomp. Alles wordt aangesloten op de groene 16-polige schroefklem aan de onderkant van het board. Een flowsensor kun je optioneel op dezelfde klem aansluiten.

::: warning Eerst spanningsloos
Schakel de warmtepomp spanningsloos voordat je draden losneemt of aansluit.
:::

### Overzicht bedrading

De tekening hieronder laat het board van de voorkant zien. Je ziet de draden uit het binnendeel (links onder), de flowsensor (rechts onder) en de backlight-mod (paarse draad).

![Bedrading Waveshare ESP32-S3 Touch LCD 5'' met voeding, Modbus en flowsensor YF-DN50-S](/images/Waveshare-bedrading-voeding-modbus-flowsensor.svg)

### Pinbezetting schroefklem

Pin 1 is de meest linkse klem (`VIN`) als je van voren naar het board kijkt. Lees ook de opdruk op de print boven de klem na.

![Pinbezetting schroefklem Waveshare ESP32-S3 Touch LCD 5''](/images/Waveshare-pinbezetting-schroefklem.svg)

| Pin | Opdruk | Aansluiten op | Nodig voor |
| --- | --- | --- | --- |
| 1 | `VIN` | +24V uit het binnendeel | Voeding (verplicht) |
| 2 | `GND` | GND uit het binnendeel | Voeding (verplicht) |
| 7 | `CAN_L` | Data van de flowsensor + 4,7 kΩ naar `DI_COM` | Flowsensor (optioneel) |
| 8 | `CAN_H` | Draad vanaf het PWM-soldeerpunt | [Backlight-mod](#optioneel-backlight-mod-via-pwm-soldeerpunt) (optioneel) |
| 9 | `485_B` | Modbus B uit het binnendeel | Communicatie (verplicht) |
| 10 | `485_A` | Modbus A uit het binnendeel | Communicatie (verplicht) |
| 13 | `DI_COM` | 5V van de flowsensor + 4,7 kΩ naar `CAN_L` | Flowsensor (optioneel) |
| 14 | `GND` | GND van de flowsensor | Flowsensor (optioneel) |

De overige klemmen (`VOUT`, `GND` op pin 4, `SDA`, `SCL`, `DO0`, `DO1`, `DI0`, `DI1`) blijven vrij.

### Voeding en Modbus (verplicht)

Het binnendeel heeft twee klemmenstroken: een voor de voeding (`+24V`, `GND`, `FG`) en een voor Modbus RS485 (`B`, `A`). Hier zat eerst het originele scherm op.

1. **Voeding:** sluit `+24V` aan op `VIN` (pin 1) en `GND` op `GND` (pin 2). De Waveshare kan rechtstreeks op 24V DC draaien, je hebt dus geen aparte voeding of omvormer nodig. Let goed op de polariteit voordat je inschakelt.
2. **Modbus:** sluit `A` aan op `485_A` (pin 10) en `B` op `485_B` (pin 9). Draai je A en B om, dan gaat er niets stuk, maar komt er geen communicatie tot stand.
3. **FG-draad (geel):** die gebruik je niet. Isoleer het uiteinde, bijvoorbeeld met een stukje krimpkous of een kabeleindhuls met dop, zodat het nergens contact mee kan maken.

De GND van de voeding is ook de referentie voor de RS485-lijn. Een aparte massadraad voor Modbus is niet nodig.

### Flowsensor aansluiten (optioneel)

Met een flowsensor meet OpenAmber het debiet. Daaruit berekent het ook het afgegeven thermisch vermogen en de actuele COP. In de tekening is een YF-DN50-S gebruikt, een hall-sensor met drie draden: rood (5V), zwart (GND) en geel (data/puls).

| Draad flowsensor | Klem | Pin |
| --- | --- | --- |
| Rood (5V) | `DI_COM` | 13 |
| Zwart (GND) | `GND` | 14 |
| Geel (data) | `CAN_L` | 7 |

Zet daarnaast een **weerstand van 4,7 kΩ tussen `CAN_L` (pin 7) en `DI_COM` (pin 13)**. De pootjes van de weerstand klem je samen met de sensordraden vast in dezelfde klemmen. Er is dus niets te solderen.

**Waarom die weerstand?** De datadraad van een hall-flowsensor geeft zelf geen spanning af. De sensor trekt de lijn bij elke puls alleen naar GND (open collector). Zonder pull-up-weerstand blijft de lijn tussen de pulsen "zweven" en telt de ingang geen betrouwbare pulsen. De 4,7 kΩ trekt de lijn naar de 5V terug zodra de sensor loslaat. Zo ontstaat een net blokgolfsignaal: één puls per hoeveelheid water die door de sensor stroomt.

Na het aansluiten zet je in de instellingen de **Debietbron** op `Externe flowsensor (GPIO)` (in de stabiele release 0.9.3: zet *Flow sensor aanwezig* aan). Stel daar ook bij **Kalibratie externe flowsensor** (in 0.9.3: *Flow sensor kalibratie*) het juiste aantal pulsen per liter in. De standaardwaarde van 476 p/l hoort bij een ander type sensor. Voor de YF-DN50-S uit de tekening is het **12 pulsen per liter**. Voor de andere YF-sensoren staan de waarden in de tabel [Pulsen per liter van YF-flowsensoren](./configuratie-algemeen/opties.html#pulsen-per-liter-van-yf-flowsensoren).

### Backlight-draad (optioneel)

De paarse draad in de tekening is de backlight-mod: een draadje van het PWM-soldeerpunt naar de achterzijde van de `CAN_H`-klem (pin 8). Daarmee kan de firmware de backlight echt uitschakelen. De stappen staan bij [Backlight-mod via PWM-soldeerpunt](#optioneel-backlight-mod-via-pwm-soldeerpunt) hieronder.

### Testen

Start op en controleer in de logs of de Modbus-communicatie werkt voordat je de module definitief dichtmaakt. Heb je een flowsensor aangesloten, kijk dan of het debiet oploopt zodra de circulatiepomp draait. Leid de bekabeling zo dat die niet tegen de ventilator of andere bewegende delen komt.

## Scherm installeren

Hieronder staat de mechanische montage van de Waveshare ESP32-S3 Touch LCD 5'' in de regelmodule van de Amber.

### Stap 1: Achterbeugel monteren

Verwijder eerst de beschermfolie van de 3M-tape op de Waveshare-module. Plaats daarna bracketdeel 2 op de achterkant van het scherm en lijn de uitsparing uit met de terminalconnector.

![Stap 1 montage](/images/Bracket-Assembly-Step1.jpeg)

### Stap 2: Voorste bracketdeel plaatsen

Lijn bracketdeel 1 vanaf de achterzijde uit met het scherm en de achterbeugel. Let op de uitsparingen voor USB-poort en schakelaar. Schuif deel 1 over de achterbeugel en druk dit op de vrijgekomen 3M-tape.

Het glas van het Waveshare-scherm moet netjes in dit deel vallen. Als dat niet goed past, hecht de bracket ook minder goed. Deze stap borgt de achterbeugel mechanisch.

![Stap 2 montage](/images/Bracket-Assembly-Step2.jpeg)

### Stap 3: Plaatsen in de regelmodule

Monteer de Waveshare-module met bracket in de regelmodule van de Amber. Gebruik de originele schermklemmen om de module vast te zetten. Niet te hard aandraaien, de beugel is 3D-geprint.

Optioneel kun je 4 schroeven toevoegen voor extra zekerheid, voor het geval de 3M-tape na lange tijd minder goed hecht.

![Stap 3 montage](/images/Bracket-Assembly-Step3.jpeg)

### Eindresultaat

![Eindresultaat bracket](/images/Bracket-Assembly-Front.jpeg)

## Checklist bekabeling

- +24V op `VIN` (pin 1) en GND op `GND` (pin 2), polariteit gecontroleerd
- Modbus A op `485_A` (pin 10) en B op `485_B` (pin 9), niet omgewisseld
- Gele FG-draad geïsoleerd
- Flowsensor (optioneel): 4,7 kΩ tussen `CAN_L` en `DI_COM`, pulsen per liter ingesteld
- Bracketdelen sluiten strak aan op de module
- Scherm en bekabeling zijn mechanisch geborgd
- Communicatie getest na opstart

## Mods

### Optioneel: backlight-mod via PWM-soldeerpunt

Zonder aanpassing kan de firmware de backlight van het scherm niet goed uitschakelen. Met deze mod gaat de backlight echt uit wanneer het scherm uitgaat.

Zo voer je de mod uit (de paarse draad in de [bedradingstekening](#overzicht-bedrading)):

1. Zoek op de print de opdruk **PWM GND**, net boven de linkerkant van de witte 40-polige schermconnector. Het ronde soldeerpunt links is PWM. Het punt rechts daarvan is GND, dat gebruik je niet.
2. Soldeer een dun draadje op het PWM-soldeerpunt.
3. Leid het draadje naar de schroefklem en soldeer het andere uiteinde aan de achterzijde van de `CAN_H`-klem (pin 8). Aan de voorkant van die klem komt verder niets.
4. Leg het draadje plat en zet het eventueel vast met een druppel lijm of een stukje kapton-tape, zodat het niet kan losscheuren bij het monteren van de bracket.

Deze functionaliteit wordt ondersteund in firmware vanaf release 0.1.2. Zonder de mod werkt de rest van OpenAmber gewoon.

![Backlight PWM mod](/images/Backlight-solder-mod-PWM.jpeg)
