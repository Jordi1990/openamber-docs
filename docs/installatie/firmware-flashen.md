---
title: Firmware flashen
---

# Firmware flashen

De eerste keer zet je de firmware via USB op het board. Daarna gaan updates via het display of via WiFi.

## Eerste keer installeren via USB

Je hebt een computer met Chrome, Edge of Firefox (versie 151 of nieuwer) nodig en een USB-C-kabel die ook data doorgeeft (sommige laadkabels doen dat niet).

1. Sluit het board met de USB-C-kabel aan op je computer.
2. Klik op de knop:

   <FirmwareInstaller />

3. De browser vraagt welk apparaat je wilt gebruiken. Kies het board, meestal iets met **USB** in de naam, en klik op **Verbinden**.
4. Klik op **Install OpenAmber** en bevestig met **Install**.
5. Wacht tot **Installation complete!** verschijnt en laat de kabel zolang zitten. Het board start daarna op met OpenAmber.
6. Stel WiFi in [op het display of via het netwerk OpenAmber](./eerste-opstart.html#wifi-instellen).

<!--
  WIFI VIA IMPROV: nog uit. Zet aan zodra er een release is met improv_serial (seriële logging aan).
  Aanzetten:
  1. Zet IMPROV op true in docs/.vuepress/components/firmwareManifest.js.
  2. Vervang stap 5 en 6 hierboven door de stappen hieronder, en zet de privacyzin eronder.
  3. Haal de tip "Kies een 2,4 GHz-netwerk" niet weg: die geldt ook voor Improv.

5. Wacht tot **Installation complete!** verschijnt en laat de kabel zolang zitten. Klik dan op **Next**.
6. Het venster vraagt om je WiFi-netwerk. Kies het bij **Network**, vul het **Password** in en klik op **Connect**. Met **Skip** sla je dit over en [stel je WiFi later in](./eerste-opstart.html#wifi-instellen).
7. Na **Device connected to the network!** is het board online. Je hebt dan drie knoppen:
   - **Visit Device** opent de webinterface van het board, op zijn IP-adres.
   - **Add to Home Assistant** voegt het board toe aan Home Assistant.
   - **Logs & Console** toont wat het board doet, handig als er iets niet werkt.

De WiFi-gegevens gaan via de kabel naar het board en niet via internet.
-->

De knop herkent zelf welke chip op je board zit en installeert de nieuwste stabiele versie.

::: warning Draait OpenAmber al?
De knop wist het hele board, ook je instellingen. Gebruik voor een nieuwe versie [de update via het display](#updaten-en-updatekanaal).
:::

::: warning Alleen voor deze boards
Gebruik de knop alleen voor de Waveshare ESP32-S3 Touch LCD 5 inch, de Waveshare ESP32-P4 Touch LCD 7 inch en de Amber Control Module. De knop controleert de chip, niet het type board: een ander board met dezelfde chip krijgt firmware die er niet op werkt.
:::

Tips:

- Kies een 2,4 GHz-netwerk; 5 GHz werkt niet.
- Maakt het board geen verbinding? Controleer of wijzig het netwerk [op het display of via het netwerk OpenAmber](./eerste-opstart.html#wifi-instellen).
- Staat je board niet in de lijst? Probeer eerst een andere kabel of USB-poort. Helpt dat niet, houd dan **BOOT** ingedrukt, druk kort op **RESET** en laat **BOOT** weer los.
- Blijft het scherm na de installatie zwart, druk dan op **RESET** of haal de kabel er even uit.
- Installeer bij voorkeur voordat je het board in de regelmodule monteert.

## Handmatig flashen

Werkt de knop niet, dan kun je het bestand ook zelf downloaden en flashen.

1. Download de nieuwste release van [GitHub Releases](https://github.com/Jordi1990/openamber/releases). Kies het `*.factory.bin`-bestand dat bij je board hoort:

   | Board | Bestand |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 inch | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 inch | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Sluit het board met een USB-C-kabel aan op je computer.
3. Open [ESPHome Web](https://web.esphome.io) in Chrome, Edge of Firefox (versie 151 of nieuwer), klik op **Connect** en kies de seriële poort van het board.
4. Kies **Install**, selecteer het `factory.bin`-bestand en wacht tot het flashen klaar is.
5. Het board start daarna op met OpenAmber.

Een `*.ota.bin` is alleen voor een update van een board waar OpenAmber al op draait. Op een leeg board gebruik je altijd het `factory.bin`-bestand.

## Zelf bouwen met ESPHome

Wil je de firmware aanpassen, bijvoorbeeld om eigen sensoren toe te voegen, dan kun je de bestanden uit de map `src` van de [OpenAmber-repository](https://github.com/Jordi1990/openamber) in je ESPHome-configuratiemap zetten en de firmware zelf bouwen en flashen met ESPHome Builder. Gebruik als basis het YAML-bestand van je board (bijvoorbeeld `openamber-waveshare-display.yaml`).

## Updaten en updatekanaal

Draait OpenAmber al, dan update je via het display: tik in de navigatiebalk op **Systeem** en dan op **Controleer updates**. Is er een nieuwe versie, dan kun je de release-info lezen en de update installeren met **Update installeren**. Het board herstart daarna vanzelf.

Met het **Updatekanaal** kies je welke versies je aangeboden krijgt:

| Instelling | Opties | Standaard | Home Assistant-entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Updatekanaal** | Stabiel / Beta | Stabiel | `Updatekanaal` | `Stabiel` biedt alleen definitieve releases aan. `Beta` biedt nieuwe versies eerder aan, met meer kans op fouten; zodra de definitieve release uit is, krijg je die op het bètakanaal ook. Zet je een bètaversie terug op `Stabiel`, dan biedt het display **Stabiel installeren** aan om terug te gaan naar de laatste stabiele release. |

Nieuwe functies komen eerst in een bètaversie en pas later in een stabiele release.

Volgende stap: [Hardware aansluiten](./hardware-aansluiten.html).
