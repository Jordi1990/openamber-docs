---
title: Firmware flashen
---

# Firmware flashen

Je hebt verschillende manieren om de OpenAmber-firmware op het board te zetten:

1. **Release build flashen via web flasher of ESPHome-Flasher**: snelste route voor de meeste gebruikers. Gebruik de juiste firmwarevariant (`openamber-esp32s3`, `openamber-esp32p4` of `openamber-esp32`). Op een blanco board flash je het `*.factory.bin` bestand; een `*.ota.bin` is alleen voor een upgrade van een bestaande installatie.
2. **Lokaal flashen via USB**: sluit het board met een USB-C kabel aan op je computer en flash de release build via ESPHome-Flasher of een vergelijkbare tool.
3. **Custom build via ESPHome**: download de configuratie en bouw zelf een aangepaste firmware, bijvoorbeeld om eigen sensoren toe te voegen.
4. **OTA-update**: alleen relevant als OpenAmber al draait op het board en je wilt upgraden naar een nieuwere release. Zie [Updaten en updatekanaal](#updaten-en-updatekanaal).

Tips bij de eerste flash:

1. Flash bij voorkeur voordat je het board mechanisch in de regelmodule monteert.
2. Controleer na flashen via de seriele monitor of het board zonder fouten opstart.
3. Sluit daarna kort aan op WiFi via de captive portal (Improv of ESPHome web-portal) zodat het board bereikbaar is op je netwerk.

## Updaten en updatekanaal

Draait OpenAmber al, dan update je via het display: tik in de navigatiebalk op **Systeem** en dan op **Controleer updates**. Is er een nieuwe versie, dan kun je de release-info lezen en de update installeren met **Update installeren**. Het board herstart daarna vanzelf.

Met het **Updatekanaal** kies je welke versies je aangeboden krijgt:

| Instelling | Opties | Standaard | Home Assistant entiteit | Beschrijving |
| :-- | :-- | :-- | :-- | :-- |
| **Updatekanaal** | Stabiel / Beta | Stabiel | `select.firmware_update_channel` | `Stabiel` biedt alleen definitieve releases aan. `Beta` biedt nieuwe versies eerder aan, met meer kans op fouten; zodra de definitieve release uit is, krijg je die op het bètakanaal ook. Zet je een bètaversie terug op `Stabiel`, dan biedt het display **Stabiel installeren** aan om terug te gaan naar de laatste stabiele release. |

Nieuwe functies komen eerst in een bètaversie (`1.0.0-beta.x`) en pas later in een stabiele release. Staat er in deze documentatie bij een functie "vanaf 1.0.0-beta", dan heb je het bètakanaal nodig om die te gebruiken.

Volgende stap: [Hardware aansluiten](./hardware-aansluiten.html).
