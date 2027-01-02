---
title: Firmware flashen
---

# Firmware flashen

Beim ersten Mal bringst du die Firmware per USB auf das Board. Danach laufen Updates über das Display oder per WLAN.

## Erste Installation per USB

Du brauchst einen Computer mit Chrome, Edge oder Firefox (Version 151 oder neuer) und ein USB-C-Kabel, das auch Daten überträgt (manche Ladekabel tun das nicht).

1. Verbinde das Board mit dem USB-C-Kabel mit deinem Computer.
2. Klicke auf **Board verbinden**:

   <FirmwareInstaller />

3. Der Browser fragt, welches Gerät du verwenden willst. Wähle das Board, meist etwas mit **USB** im Namen, und klicke auf **Verbinden**.
4. Die Seite liest, welcher Chip auf dem Board sitzt, und wählt im Auswahlmenü die passende Firmware. Prüfe, ob das richtige Board gewählt ist; wenn nicht, wähle selbst ein anderes.
5. Klicke auf **OpenAmber installieren**. Ein Fenster öffnet sich: Klicke darin auf **Install OpenAmber** und bestätige mit **Install**.
6. Warte, bis die Installation fertig ist, und lass das Kabel so lange stecken. Das Fenster prüft danach noch kurz, ob das Board nach dem WLAN fragen kann; das kann bis zu 10 Sekunden dauern.
7. Fragt das Fenster nach deinem WLAN, wähle es unter **Network**, gib das **Password** ein und klicke auf **Connect**. Nach **Device connected to the network!** ist das Board online. Du hast dann drei Tasten:
   - **Visit Device** öffnet die Weboberfläche des Boards unter seiner IP-Adresse.
   - **Add to Home Assistant** fügt das Board zu Home Assistant hinzu.
   - **Logs & Console** zeigt, was das Board tut, praktisch wenn etwas nicht funktioniert.

   Fragt das Fenster nicht nach dem WLAN oder klickst du auf **Skip**, richte das WLAN [am Display oder über das Netzwerk OpenAmber](./erster-start.html#wlan-einrichten) ein.

Die WLAN-Daten gehen über das Kabel zum Board und nicht über das Internet.

Die Installation nimmt die neueste stabile Version. Willst du eine neuere Version testen, setze den Haken bei **Beta statt der stabilen Version installieren**. Eine Beta kann noch Fehler enthalten. Stelle danach am Display den [**Update-Kanal**](#updates-und-update-kanal) auf **Beta**, damit dir auch die nächsten Betas angeboten werden. Steht der Kanal auf **Stabil**, bietet das Display **Stabile installieren** an, um zum neuesten stabilen Release zurückzukehren.

::: warning Läuft OpenAmber schon?
Die Installation löscht das ganze Board, auch deine Einstellungen. Nutze für eine neue Version [das Update über das Display](#updates-und-update-kanal).
:::

::: warning Nur für diese Boards
Nutze die Installation nur für das Waveshare ESP32-S3 Touch LCD 5 Zoll, das Waveshare ESP32-P4 Touch LCD 7 Zoll und das Amber Control Module. Die Seite erkennt den Chip, nicht den Boardtyp: Sitzt derselbe Chip auf einem anderen Board, funktioniert die vorgeschlagene Firmware dort nicht.
:::

Tipps:

- Wähle ein 2,4-GHz-Netz; 5 GHz funktioniert nicht.
- Verbindet sich das Board nicht? Prüfe oder ändere das Netzwerk [am Display oder über das Netzwerk OpenAmber](./erster-start.html#wlan-einrichten).
- Steht dein Board nicht in der Liste? Probiere zuerst ein anderes Kabel oder einen anderen USB-Port. Hilft das nicht, halte **BOOT** gedrückt, drücke kurz **RESET** und lass **BOOT** wieder los.
- Bleibt der Bildschirm nach der Installation schwarz, drücke **RESET** oder zieh kurz das Kabel ab.
- Installiere am besten, bevor du das Board ins Regelmodul einbaust.

## Manuell flashen

Funktioniert die Installation nicht, kannst du die Datei auch selbst herunterladen und flashen.

1. Lade das neueste Release von [GitHub Releases](https://github.com/Jordi1990/openamber/releases) herunter. Wähle die `*.factory.bin`-Datei für dein Board:

   | Board | Datei |
   | :-- | :-- |
   | Waveshare ESP32-S3 Touch LCD 5 Zoll | `openamber-esp32s3.factory.bin` |
   | Waveshare ESP32-P4 Touch LCD 7 Zoll | `openamber-esp32p4.factory.bin` |
   | Amber Control Module | `openamber-esp32.factory.bin` |

2. Verbinde das Board mit einem USB-C-Kabel mit deinem Computer.
3. Öffne [ESPHome Web](https://web.esphome.io) in Chrome, Edge oder Firefox (Version 151 oder neuer), klicke auf **Connect** und wähle den seriellen Port des Boards.
4. Wähle **Install**, wähle die `factory.bin`-Datei und warte, bis das Flashen fertig ist.
5. Das Board startet danach mit OpenAmber.

Eine `*.ota.bin` ist nur für ein Update eines Boards, auf dem OpenAmber schon läuft. Auf einem leeren Board nimmst du immer die `factory.bin`-Datei.

## Selbst bauen mit ESPHome

Willst du die Firmware anpassen, zum Beispiel um eigene Sensoren hinzuzufügen, kannst du die Dateien aus dem Ordner `src` des [OpenAmber-Repositorys](https://github.com/Jordi1990/openamber) in deinen ESPHome-Konfigurationsordner legen und die Firmware selbst mit ESPHome Builder bauen und flashen. Nimm die YAML-Datei deines Boards als Grundlage (zum Beispiel `openamber-waveshare-display.yaml`).

## Updates und Update-Kanal

Läuft OpenAmber bereits, aktualisierst du über das Display: Tippe in der Navigationsleiste auf **System** und dann auf **Nach Updates suchen**. Gibt es eine neue Version, kannst du die Release-Infos lesen und das Update mit **Update installieren** installieren. Das Board startet danach von selbst neu.

Mit dem **Update-Kanal** wählst du, welche Versionen dir angeboten werden:

| Einstellung | Optionen | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Update-Kanal** | Stabil / Beta | Stabil | `Updatekanaal` | `Stabil` bietet nur finale Releases an. `Beta` bietet neue Versionen früher an, mit mehr Fehlerrisiko; sobald das finale Release da ist, bekommst du es auch im Beta-Kanal. Stellst du eine Beta zurück auf `Stabil`, bietet das Display **Stabile installieren** an, um zum neuesten stabilen Release zurückzukehren. |

Neue Funktionen kommen zuerst in eine Beta und erst später in ein stabiles Release.

Nächster Schritt: [Hardware anschließen](./hardware-anschliessen.html).
