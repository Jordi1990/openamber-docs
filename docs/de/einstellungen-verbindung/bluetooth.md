---
title: Bluetooth
---

# Bluetooth

Am Display: **Einstellungen › Verbindung › Bluetooth**

![Einstellungen › Verbindung › Bluetooth](/images/instellingen/de/wifi_bluetooth.jpg)

Auf den Bildschirm-Boards kann OpenAmber Temperatur- und Feuchtesensoren über Bluetooth LE auslesen: SwitchBot-Sensoren, BTHome-Sensoren und Xiaomi-Sensoren mit ATC-Firmware. Du kannst bis zu drei Sensoren koppeln. Einen gekoppelten Sensor kannst du danach verwenden als:

- **Raumtemperatur** für das interne Thermostat, siehe [Thermostat › Allgemein](../einstellungen-thermostat/allgemein.html#quelle-raumtemperatur-ble-sensoren-oder-home-assistant);
- **Außenluftfeuchte** für das OpenAmber-Abtauen, siehe [Erweitert › Abtauen](../einstellungen-erweitert/abtauen.html#openamber-abtauen).

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Ein / Aus | Aus | `Bluetooth` | Schaltet den Bluetooth-Empfänger ein. Erst dann erscheinen die Listen mit gekoppelten und gefundenen Sensoren. |
| **Gekoppelte Sensoren** | – | – | `SwitchBot MAC Adres` bis `SwitchBot MAC Adres 3` | Die Sensoren in den drei Koppelplätzen (BLE 1 bis 3) mit ihrem letzten Messwert. Mit **Entkoppeln** gibst du einen Platz wieder frei. Home Assistant zeigt pro Platz die MAC-Adresse. |
| **Gefundene Sensoren** | – | – | – | Tippe auf **Suchen**, um Sensoren in der Nähe zu finden. Tippe bei einem gefundenen Sensor auf **Koppeln**, um ihn in einen freien Platz zu legen. |

::: tip Sensor fällt aus
Hat der gewählte Raumfühler 10 Minuten keinen Messwert gesendet, erscheint der Fehler **B01 - Kein Messwert vom BLE-Raumfühler**. Prüfe dann Batterie und Reichweite des Sensors.
:::
