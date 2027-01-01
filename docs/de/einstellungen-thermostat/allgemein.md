---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Thermostat › Allgemein**

![Einstellungen › Thermostat › Allgemein](/images/instellingen/de/thermostat_setpoints.jpg)

## Allgemein

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostatquelle** | Intern / Extern | Extern | `Thermostaat keuze` | Welcher Thermostat die Heiz- und Kühlanforderung führt. Wähle `Intern`, wenn der OpenAmber-Touchscreen als Raumthermostat im Wohnzimmer hängt. Wähle `Extern`, wenn ein vorhandener Raumthermostat (potenzialfreier Kontakt) oder Home Assistant die Wärmeanforderung sendet. |
| **Standard-Sollwert Heizen** | 10,0 bis 30,0 °C (Schritt 0,1) | 20,5 °C | – (nur am Display) | Gewünschte Raumtemperatur zum Heizen nach einem Neustart oder beim Zurücksetzen auf die Standardwerte. |
| **Standard-Sollwert Kühlen** | 18,0 bis 30,0 °C (Schritt 0,1) | 24,0 °C | – (nur am Display) | Gewünschte Raumtemperatur zum Kühlen nach einem Neustart. |

## Quelle Raumtemperatur (BLE-Sensoren oder Home Assistant)

Auf Display-Builds kann OpenAmber Bluetooth-LE-Temperatur- und Feuchtesensoren nutzen (ATC-, BTHome- und SwitchBot-Aussendungen). Koppel Sensoren unter **[Verbindung › Bluetooth](../einstellungen-verbindung/bluetooth.html)** (Bluetooth einschalten und Sensoren mit Suchen finden); danach erscheinen sie als Quelle für die Raumtemperatur.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Ein / Aus | Aus | `Bluetooth` | Schaltet den Bluetooth-Empfänger unter [Verbindung › Bluetooth](../einstellungen-verbindung/bluetooth.html) ein. Kopplung und gefundene Sensoren verwaltest du auf derselben Seite. |
| **Quelle Raumtemperatur** | Tr / BLE 1 / BLE 2 / BLE 3 / Extern | Tr | `Ruimtetemperatuur bron` | Welcher Sensor die Raumtemperatur für den internen Thermostat liefert: der verdrahtete Tr-Fühler des Displays, einer der drei gekoppelten BLE-Sensoren oder `Extern`: ein Wert, den Home Assistant liefert (siehe unten). |
| **Raumtemperatur extern** | -40 bis 80 °C (Schritt 0,1) | leer | `Ruimtetemperatuur extern` | Der Wert für die Quelle `Extern`. Fülle ihn aus Home Assistant mit einer Automatisierung. Wird nicht gespeichert: Nach einem Neustart ist er leer, bis Home Assistant einen neuen Wert sendet. |
| **Raumfeuchte extern** | 0 bis 100 % (Schritt 1) | leer | `Luchtvochtigheid ruimte extern` | Die Luftfeuchtigkeit bei der Quelle `Extern`, nötig für den [Taupunktschutz beim Kühlen](../einstellungen-kuehlen/taupunkt.html). Wird wie die Temperatur nicht gespeichert. |
| **BLE-Sensor-MAC** | MAC-Adresse | leer | – (nur am Display) | Die MAC-Adresse des Sensors in Kopplungsplatz 1 bis 3. Sensoren, die länger als das Timeout nichts gesendet haben, werden als unzuverlässig markiert. |

### Raumtemperatur aus Home Assistant

Hast du bereits einen Temperatursensor in Home Assistant (zum Beispiel einen Zigbee-Sensor), kannst du ihn als Raumtemperatur nutzen. Stelle **Quelle Raumtemperatur** auf `Extern` und sende den Wert bei jeder Änderung mit einer Automatisierung an OpenAmber:

```yaml
automation:
  - alias: "OpenAmber: Raumtemperatur weitergeben"
    trigger:
      - platform: state
        entity_id: sensor.wohnzimmer_temperatur
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.wohnzimmer_temperatur') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_ruimtetemperatuur_extern
        data:
          value: "{{ states('sensor.wohnzimmer_temperatur') | float }}"
```

Ersetze `sensor.wohnzimmer_temperatur` durch deinen eigenen Sensor. Nach einem Neustart von OpenAmber ist der Wert leer, bis sich der Sensor wieder ändert; ohne Wert regelt der interne Thermostat nicht.

### Luftfeuchtigkeit aus Home Assistant

Für den [Taupunktschutz beim Kühlen](../einstellungen-kuehlen/taupunkt.html) sendest du bei der Quelle `Extern` auch die Luftfeuchtigkeit desselben Raums, bei jeder Änderung und alle paar Minuten. OpenAmber prüft nicht, wie alt der Wert ist: Fällt dein Sensor aus, gilt der letzte Wert weiter.

```yaml
automation:
  - alias: "OpenAmber: Raumfeuchte weitergeben"
    trigger:
      - platform: state
        entity_id: sensor.wohnzimmer_luftfeuchtigkeit
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.wohnzimmer_luftfeuchtigkeit') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_ruimte_extern
        data:
          value: "{{ states('sensor.wohnzimmer_luftfeuchtigkeit') | float }}"
```
