---
title: Hardware
---

# Hardware

OpenAmber läuft auf jedem ESP32-Board mit RS485-Anschluss. Für drei Boards gibt es fertige Firmware.

| Board | Bildschirm | Netzwerk | Firmware-Variante | Details |
| --- | --- | --- | --- | --- |
| Waveshare ESP32-S3 Touch LCD 5 Zoll (empfohlen) | 5 Zoll, 1024x600 (MIPI-RGB). Das ältere 800x480-Modell funktioniert nicht. | WLAN, Bluetooth | `openamber-esp32s3` | [Waveshare 5 Zoll](./waveshare-5-zoll.html) |
| Waveshare ESP32-P4 WIFI6 Touch LCD 7 Zoll | 7 Zoll, 1024x600 (MIPI-DSI) | Kabelgebundenes Ethernet (W5500); WLAN und Bluetooth über einen ESP32-C6-Coprozessor (ESP-Hosted), inklusive Bluetooth-Sensoren | `openamber-esp32p4` | - |
| Amber Control Module (Electropaultje / leejoow) | Keiner | WLAN | `openamber-esp32` | [Amber Control Module](./amber-control-module.html) |

Was du neben dem Board brauchst, steht unter [Was du brauchst](./was-du-brauchst.html). Das Anschließen steht auf der Detailseite deines Boards und unter [Hardware anschließen](./installation/hardware-anschliessen.html).
