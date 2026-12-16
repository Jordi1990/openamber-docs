---
title: Erster Start und Netzwerkverbindung
---

# Erster Start und Netzwerkverbindung

Nach dem Einschalten startet OpenAmber und beginnt, mit der Innen- und Außeneinheit zu sprechen.

## WLAN einrichten

Auf einem Board mit Bildschirm wählst du das Netzwerk auf dem Display: **Einstellungen > Verbindung > WLAN**, tippe auf **Suchen**, wähle dein Netzwerk und gib das Passwort ein.

Ohne Bildschirm, oder wenn es einfacher ist: Verbinde dein Handy oder deinen Laptop mit dem WLAN **OpenAmber** (Passwort `openamber`). Es öffnet sich eine Seite, auf der du dein eigenes WLAN wählst; sonst gehe zu `http://192.168.4.1`.

Das P4-Board mit 7-Zoll-Bildschirm kann auch per Netzwerkkabel (Ethernet) verbunden werden.

## Prüfen

1. Prüfe, dass das Board mit deinem Netzwerk verbunden ist. Auf dem Display siehst du die IP-Adresse unter **Verbindung > WLAN**.
2. Füge das Gerät optional in Home Assistant hinzu. Meist findet Home Assistant es von selbst über die ESPHome-Integration; sonst fügst du es mit der IP-Adresse hinzu.
3. Prüfe, dass Innen- und Außeneinheit online sind und die Temperaturen plausibel sind. Auf dem Display siehst du das auf dem Startbildschirm, in Home Assistant an den Entitäten.
4. Schau in die Logs (ESPHome oder die Weboberfläche unter der IP-Adresse des Boards), ob die Modbus-Kommunikation ohne Fehler ankommt.

Mach erst weiter, wenn das stimmt: Ohne stabile Verbindung zur Wärmepumpe hat weiteres Einstellen keinen Sinn.

Nächster Schritt: [Grundprüfung](./grundpruefung.html).
