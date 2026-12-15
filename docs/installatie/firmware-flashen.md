---
title: Firmware flashen
---

# Firmware flashen

De eerste keer zet je de firmware via USB op het board. Daarna gaan updates via het display of via WiFi.

## Eerste keer flashen via USB

1. Download de nieuwste release van [GitHub Releases](https://github.com/Jordi1990/openamber/releases). Kies het `*.factory.bin`-bestand dat bij je board hoort:

   | Board | Bestand |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 inch | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 inch | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Sluit het board met een USB-C-kabel aan op je computer.
3. Open [ESPHome Web](https://web.esphome.io) in Chrome of Edge, klik op **Connect** en kies de seriële poort van het board.
4. Kies **Install**, selecteer het `factory.bin`-bestand en wacht tot het flashen klaar is.
5. Het board start daarna op met OpenAmber.

Tips:

- Flash bij voorkeur voordat je het board in de regelmodule monteert.
- Een `*.ota.bin` is alleen voor een update van een board waar OpenAmber al op draait. Op een leeg board gebruik je altijd het `factory.bin`-bestand.

## Zelf bouwen met ESPHome

Wil je de firmware aanpassen, bijvoorbeeld om eigen sensoren toe te voegen, dan kun je de bestanden uit de map `src` van de [OpenAmber-repository](https://github.com/Jordi1990/openamber) in je ESPHome-configuratiemap zetten en de firmware zelf bouwen en flashen met ESPHome Builder. Gebruik als basis het YAML-bestand van je board (bijvoorbeeld `openamber-waveshare-display.yaml`).

## Updaten en updatekanaal

Draait OpenAmber al, dan update je via het display: tik in de navigatiebalk op **Systeem** en dan op **Controleer updates**. Is er een nieuwe versie, dan kun je de release-info lezen en de update installeren met **Update installeren**. Het board herstart daarna vanzelf.

Met het **Updatekanaal** kies je welke versies je aangeboden krijgt:

| Instelling | Opties | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Updatekanaal** | Stabiel / Beta | Stabiel | `select.firmware_update_channel` | `Stabiel` biedt alleen definitieve releases aan. `Beta` biedt nieuwe versies eerder aan, met meer kans op fouten; zodra de definitieve release uit is, krijg je die op het bètakanaal ook. Zet je een bètaversie terug op `Stabiel`, dan biedt het display **Stabiel installeren** aan om terug te gaan naar de laatste stabiele release. |

Nieuwe functies komen eerst in een bètaversie en pas later in een stabiele release. Staat er in deze documentatie bij een functie dat die in de bètaversie zit, dan heb je het bètakanaal nodig om die te gebruiken.

Volgende stap: [Hardware aansluiten](./hardware-aansluiten.html).
