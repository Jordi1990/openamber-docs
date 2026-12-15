---
title: Thermostat
---

# Thermostat

Die Thermostateinstellungen konfigurieren die Raumtemperaturregelung. OpenAmber kann als eigenständiger Thermostat arbeiten (mit dem eingebauten Raumtemperaturfühler des Touchscreens) oder von einem externen Thermostat bzw. einem Hausautomationssystem gesteuert werden.

::: tip Synchronisation mit Home Assistant
Die meisten Einstellungen unten lassen sich am Touchscreen und in Home Assistant ändern. Die Standard-Sollwerte, Totbänder, Nachläufe und die BLE-Kopplungsplätze gibt es nur am Display. Änderungen wirken sofort und werden gespeichert.
:::

## Kategorie: Allgemein

![Thermostat allgemein](/images/instellingen-thermostaat-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Thermostatquelle** | Intern / Extern | Extern | `Thermostaat keuze` | Welcher Thermostat die Heiz- und Kühlanforderung führt. Wähle `Intern`, wenn der OpenAmber-Touchscreen als Raumthermostat im Wohnzimmer hängt. Wähle `Extern`, wenn ein vorhandener Raumthermostat (potenzialfreier Kontakt) oder Home Assistant die Wärmeanforderung sendet. |
| **Standard-Sollwert Heizen** | 10,0 bis 30,0 °C (Schritt 0,1) | 20,5 °C | – (nur am Display) | Gewünschte Raumtemperatur zum Heizen nach einem Neustart oder beim Zurücksetzen auf die Standardwerte. |
| **Standard-Sollwert Kühlen** | 18,0 bis 30,0 °C (Schritt 0,1) | 24,0 °C | – (nur am Display) | Gewünschte Raumtemperatur zum Kühlen nach einem Neustart. |

---

## Kategorie: Externer Thermostat

Steht **Thermostatquelle** auf `Extern`, kommt die Heiz- oder Kühlanforderung von außerhalb OpenAmber: von einem verdrahteten Raumthermostat an den Eingängen der Inneneinheit oder von Home Assistant über die Schalter unten. Eine Anforderung vom Kontakt *oder* vom Schalter genügt.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Ausschaltverzögerung (externes Signal)** | 0 bis 60 min (Schritt 5) | 0 min | `Uitschakelvertraging externe thermostaat` | Verzögerung, bevor die Heiz-/Kühlanforderung eines verdrahteten Thermostats nach Wegfall des Signals zurückgesetzt wird. Verhindert Schaltspiele bei einem Thermostat, der den Kontakt kurz öffnet. Steht im Unterreiter **Externer Thermostat**. |
| **Externe Wärmeanforderung** | Ein / Aus | Aus | `Externe warmtevraag` | Wärmeanforderung aus Home Assistant oder einer anderen externen Regelung, für Zone 1. Nur in Home Assistant, nicht am Display. Behält ihren Zustand nach einem Neustart. |
| **Externe Wärmeanforderung Zone 2** | Ein / Aus | Aus | `Externe warmtevraag Zone 2` | Dasselbe für Zone 2. |
| **Externe Kühlanforderung** | Ein / Aus | Aus | `Externe koudevraag` | Kühlanforderung aus Home Assistant. Gekühlt wird nur, wenn [Kühlen erlaubt](./einstellungen-kuehlen.html#kategorie-allgemein) eingeschaltet ist. |

---

## Kategorie: Heizen

Diese Parameter bestimmen Hysterese und Schaltgrenzen des internen Thermostats beim Heizen.

![Thermostat Heizen](/images/instellingen-thermostaat-verwarmen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Totband Heizen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,3 °C | – (nur am Display) | Um wie viel die Raumtemperatur unter den Sollwert fallen muss, bevor die Heizanforderung startet (Einschalttemperatur = `Sollwert - Totband`). |
| **Nachlauf Heizen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,2 °C | – (nur am Display) | Um wie viel die Raumtemperatur über den Sollwert steigen darf, bevor die Heizanforderung endet (Ausschalttemperatur = `Sollwert + Nachlauf`). Verhindert, dass die Heizung beim Erreichen des Sollwerts sofort stoppt und kurz danach wieder startet. |

---

## Kategorie: Kühlen

Diese Parameter bestimmen Hysterese und Schaltgrenzen des internen Thermostats beim Kühlen.

![Thermostat Kühlen](/images/instellingen-thermostaat-koelen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Totband Kühlen** | 0,1 bis 5,0 °C (Schritt 0,1) | 0,5 °C | – (nur am Display) | Um wie viel die Raumtemperatur über den Kühlsollwert steigen muss, bevor die Kühlanforderung startet (Einschalttemperatur = `Sollwert + Totband`). |
| **Nachlauf Kühlen** | 0,1 bis 10,0 °C (Schritt 0,1) | 3,0 °C | – (nur am Display) | Um wie viel die Raumtemperatur unter den Kühlsollwert fallen darf, bevor die Kühlung endet (Ausschalttemperatur = `Sollwert - Nachlauf`). |

---

## Kategorie: Quelle Raumtemperatur (BLE-Sensoren oder Home Assistant)

Auf Display-Builds kann OpenAmber Bluetooth-LE-Temperatur- und Feuchtesensoren nutzen (ATC-, BTHome- und SwitchBot-Aussendungen). Koppel Sensoren unter **Verbindung > Bluetooth** (Bluetooth einschalten und Sensoren mit Suchen finden); danach erscheinen sie als Quelle für die Raumtemperatur.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Bluetooth** | Ein / Aus | Aus | `Bluetooth` | Schaltet den Bluetooth-Empfänger unter Verbindung > Bluetooth ein. Kopplung und gefundene Sensoren verwaltest du auf derselben Seite. |
| **Quelle Raumtemperatur** | Tr / BLE 1 / BLE 2 / BLE 3 / Extern | Tr | `Ruimtetemperatuur bron` | Welcher Sensor die Raumtemperatur für den internen Thermostat liefert: der verdrahtete Tr-Fühler des Displays, einer der drei gekoppelten BLE-Sensoren oder `Extern`: ein Wert, den Home Assistant liefert (siehe unten). `Extern` gibt es in der Beta. |
| **Raumtemperatur extern** | -40 bis 80 °C (Schritt 0,1) | leer | `Ruimtetemperatuur extern` | Der Wert für die Quelle `Extern`. Fülle ihn aus Home Assistant mit einer Automatisierung. Wird nicht gespeichert: Nach einem Neustart ist er leer, bis Home Assistant einen neuen Wert sendet. |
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

---

## Kategorie: Funkthermostat (ESP-NOW)

Neben dem verdrahteten Anschluss kann OpenAmber per ESP-NOW drahtlos mit einem OpenAmber-Thermostat kommunizieren: Temperaturen, Sollwerte und Modus werden geteilt, und Sollwert- und Modusbefehle des Thermostats werden ausgeführt. Der Verkehr ist verschlüsselt und nutzt Rolling Codes gegen Wiederholung (Replay).

::: warning Standardmäßig in Home Assistant deaktiviert
Die Entitäten unten sind in Home Assistant standardmäßig deaktiviert (`disabled_by_default`). Aktiviere sie unter **Einstellungen → Entitäten** (deaktivierte Entitäten anzeigen) oder nutze den Schalter am Display unter **Thermostat > Externer Thermostat**.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Funkthermostat** | Ein / Aus | Aus | `Draadloze thermostaat` | Schaltet die ESP-NOW-Thermostatverbindung ein (Unterreiter Externer Thermostat). Beim ersten Einschalten erzeugt OpenAmber einen 6-stelligen Kopplungscode, den du am Thermostat eingibst. Funktioniert nur, wenn **Thermostatquelle** auf `Intern` steht. |
| **Kopplungscode** | - | - | `Thermostaat koppelcode` | Der erzeugte Kopplungscode, sichtbar unter dem Schalter am Display und als Textsensor. |
| **Neuer Kopplungscode** | Taste | - | `Thermostaat nieuwe koppelcode` | Erzeugt einen neuen Kopplungscode; der Thermostat muss danach neu gekoppelt werden. |
