---
title: Firmware flashen
---

# Firmware flashen

Beim ersten Mal bringst du die Firmware per USB auf das Board. Danach laufen Updates über das Display oder per WLAN.

## Erstes Flashen per USB

1. Lade das neueste Release von [GitHub Releases](https://github.com/Jordi1990/openamber/releases) herunter. Wähle die `*.factory.bin`-Datei für dein Board:

   | Board | Datei |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 Zoll | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 Zoll | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Verbinde das Board mit einem USB-C-Kabel mit deinem Computer.
3. Öffne [ESPHome Web](https://web.esphome.io) in Chrome oder Edge, klicke auf **Connect** und wähle den seriellen Port des Boards.
4. Wähle **Install**, wähle die `factory.bin`-Datei und warte, bis das Flashen fertig ist.
5. Das Board startet danach mit OpenAmber.

Tipps:

- Flashe am besten, bevor du das Board ins Regelmodul einbaust.
- Eine `*.ota.bin` ist nur für ein Update eines Boards, auf dem OpenAmber schon läuft. Auf einem leeren Board nimmst du immer die `factory.bin`-Datei.

## Selbst bauen mit ESPHome

Willst du die Firmware anpassen, zum Beispiel um eigene Sensoren hinzuzufügen, kannst du die Dateien aus dem Ordner `src` des [OpenAmber-Repositorys](https://github.com/Jordi1990/openamber) in deinen ESPHome-Konfigurationsordner legen und die Firmware selbst mit ESPHome Builder bauen und flashen. Nimm die YAML-Datei deines Boards als Grundlage (zum Beispiel `openamber-waveshare-display.yaml`).

## Updates und Update-Kanal

Läuft OpenAmber bereits, aktualisierst du über das Display: Tippe in der Navigationsleiste auf **System** und dann auf **Nach Updates suchen**. Gibt es eine neue Version, kannst du die Release-Infos lesen und das Update mit **Update installieren** installieren. Das Board startet danach von selbst neu.

Mit dem **Update-Kanal** wählst du, welche Versionen dir angeboten werden:

| Einstellung | Optionen | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Update-Kanal** | Stabil / Beta | Stabil | `Updatekanaal` | `Stabil` bietet nur finale Releases an. `Beta` bietet neue Versionen früher an, mit mehr Fehlerrisiko; sobald das finale Release da ist, bekommst du es auch im Beta-Kanal. Stellst du eine Beta zurück auf `Stabil`, bietet das Display **Stabile installieren** an, um zum neuesten stabilen Release zurückzukehren. |

Neue Funktionen kommen zuerst in eine Beta und erst später in ein stabiles Release. Steht in dieser Dokumentation, dass eine Funktion in der Beta ist, brauchst du den Beta-Kanal, um sie zu nutzen.

Nächster Schritt: [Hardware anschließen](./hardware-anschliessen.html).
