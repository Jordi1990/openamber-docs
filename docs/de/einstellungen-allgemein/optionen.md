---
title: Optionen
---

# Optionen

Am Display: **Einstellungen › Allgemein › Optionen**

![Einstellungen › Allgemein › Optionen](/images/instellingen/de/general_hardware.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Durchflussquelle** | Keine / Externer Durchflusssensor (GPIO) / Pumpenkennlinie (Durchflusskalibrierung) / Pumpen-Rückmeldung | Keine | `Debietbron` | Woher OpenAmber den Durchfluss bezieht. Damit berechnet es den aktuellen Durchfluss (l/min), die abgegebene Wärmeleistung (kW) und den Echtzeit-COP. Siehe [Durchflussquelle wählen](./optionen.html#durchflussquelle-wahlen) unten. Ersetzt den alten Schalter *Flow sensor aanwezig*: War er eingeschaltet, setzt die Firmware die Quelle beim ersten Start einmalig auf `Externer Durchflusssensor (GPIO)`. |
| **Kalibrierung externer Durchflusssensor** | 1 bis 1000 p/l (Schritt 1) | 476 p/l | `Flow sensor calibration` | Nur für die Quelle `Externer Durchflusssensor (GPIO)`: Impulse pro Liter des eingebauten Durchflussmessers. Der Standardwert von 476 p/l gehört zu den Grundfos-VFS- und Sika-Vortex-Sensoren. Für die YF-Sensoren steht der Wert in der Tabelle [Impulse pro Liter von YF-Durchflusssensoren](./optionen.html#impulse-pro-liter-von-yf-durchflusssensoren); bei anderen Typen siehe Datenblatt. Anschluss: siehe [Durchflusssensor anschließen](../waveshare-5-zoll.html#durchflusssensor-anschliessen-optional). |
| **Leistungsquelle** | Geschätzt / *gekoppelter Energiezähler* / Extern | Geschätzt | `Vermogensbron` | Woher der Stromverbrauch (**Stroomverbruik**) kommt, den OpenAmber für COP, Energiezähler, Analytics und EEBUS verwendet. Siehe [Leistungsquelle wählen](./optionen.html#leistungsquelle-wahlen) unten. |
| **Kanal Energiezähler** | Summe / L1 / Kanal 1 / L2 / Kanal 2 / L3 / Kanal 3 | Summe | `Energiemeter kanaal` | Nur sichtbar mit einem gekoppelten [Energiezähler](../einstellungen-verbindung/energiezaehler.html). Welcher Wert des Zählers die Wärmepumpe ist. `Summe` addiert alle Phasen oder Kanäle. Wähle eine Phase oder einen Kanal, wenn der Zähler auch andere Stromkreise misst. |

## Durchflussquelle wählen


| Quelle | Was du brauchst | Wie es funktioniert |
| :-- | :-- | :-- |
| **Keine** | Nichts | Es werden kein Durchfluss, keine Wärmeleistung und kein COP berechnet. |
| **Externer Durchflusssensor (GPIO)** | Ein Durchflusssensor mit Impulsausgang am Durchflusssensoreingang der Platine | OpenAmber zählt die Impulse und rechnet sie mit *Kalibrierung externer Durchflusssensor* in Liter pro Minute um. Das ist die genaueste Quelle. |
| **Pumpenkennlinie (Durchflusskalibrierung)** | Einmal eine erfolgreiche [Durchflusskalibrierung](../wartung.html#durchflusskalibrierung) | Bei der Kalibrierung misst OpenAmber den Durchfluss bei fünf Pumpenstufen (100, 85, 70, 55 und 40 %). Danach leitet es den Durchfluss aus der aktuellen Pumpen-PWM ab. Solange keine Kalibrierung gelungen ist, verhält sich diese Quelle wie `Keine`. |
| **Pumpen-Rückmeldung** | Keine zusätzliche Hardware | Eine Schätzung anhand der PWM-Rückmeldung von Pumpe P0. Experimentell und grob; nutze diese Quelle nur, wenn du keinen Durchflusssensor hast und keine Kalibrierung durchführen willst. |

Der Durchfluss der gewählten Quelle steht im Sensor **Durchfluss** (*Debiet*). Bei ausgeschalteter Pumpe melden die pumpenbasierten Quellen 0 l/min.

## Leistungsquelle wählen

| Quelle | Was du brauchst | Wie es funktioniert |
| :-- | :-- | :-- |
| **Geschätzt** | Nichts | OpenAmber schätzt den Verbrauch aus Spannung und Strom der Außeneinheit, plus Pumpe, Heizstab, Kurbelwannenheizung und Bodenwannenheizung. Gut genug für einen Eindruck; unter anderem fehlt der Verbrauch der Inneneinheit selbst. |
| ***Gekoppelter Energiezähler*** | Ein Shelly- oder HomeWizard-Zähler im Stromkreis der Wärmepumpe, gekoppelt unter [Verbindung › Energiezähler](../einstellungen-verbindung/energiezaehler.html) | Der Zähler wird alle 5 Sekunden ausgelesen. Die Liste zeigt ihn mit seinem Namen. Ohne gekoppelten Zähler fehlt diese Auswahl. |
| **Extern** | Ein Zähler in Home Assistant und eine Automation | Der Wert der Number `Stroomverbruik extern`, gefüllt aus Home Assistant. Siehe [Leistung aus Home Assistant](./optionen.html#leistung-aus-home-assistant). |

Bekommt OpenAmber von der gewählten Quelle keinen Wert (der Zähler antwortet seit einer Minute nicht, oder Home Assistant hat nach einem Neustart noch nichts gesendet), verwendet es die Schätzung, bis wieder ein Wert da ist.

In Home Assistant folgt der Sensor `Stroomverbruik` der gewählten Quelle. Die Schätzung steht immer im Sensor `Stroomverbruik geschat`.

### Leistung aus Home Assistant

Hast du einen Zähler, den nur Home Assistant kennt (zum Beispiel über eine andere Integration), stelle **Leistungsquelle** auf `Extern` und sende die Leistung in Watt mit einer Automation an OpenAmber:

```yaml
automation:
  - alias: "OpenAmber: Leistung der Wärmepumpe weitergeben"
    trigger:
      - platform: state
        entity_id: sensor.waermepumpe_leistung
      - platform: homeassistant
        event: start
    condition:
      - condition: template
        value_template: "{{ states('sensor.waermepumpe_leistung') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stroomverbruik_extern
        data:
          value: "{{ states('sensor.waermepumpe_leistung') | float | abs | round(0) }}"
```

Ersetze `sensor.waermepumpe_leistung` durch deinen eigenen Sensor, in W. Liefert dein Sensor kW, multipliziere mit 1000. Nach einem Neustart von OpenAmber wird die Schätzung verwendet, bis sich der Sensor wieder ändert.

## Impulse pro Liter von YF-Durchflusssensoren

Nutzt du einen Durchflusssensor der YF-Serie, trage unter **Kalibrierung externer Durchflusssensor** den Wert für die Rohrgröße deines Sensors ein. Wähle einen Sensor, dessen Messbereich zum Durchfluss deiner Anlage passt.

| Rohrgröße | Typ | Impulse pro Liter | Impulsformel (F in Hz, Q in l/min) | Messbereich |
| :-- | :-- | --: | :-- | :-- |
| 2" (DN50) | YF-DN50-S | 12 | F = 0,2 × Q | 10–200 l/min |
| 1 1/2" (DN40) | YF-DN40-S | 27 | F = 0,45 × Q | 5–150 l/min |
| 1 1/4" (DN32) | YF-DN32-S | 108 | F = 1,8 × Q | 3–60 l/min |
| 1" (DN25) | YF-B10-S | 595 | F = 10 × Q − 5 | 2–50 l/min |
| 3/4" (DN20) | YF-B5 / YF-B5-S | 897 | F = 15 × Q − 3 | 1–30 l/min |
| 1/2" (DN15) | YF-B1 / YF-B1-S | 1077 | F = 18 × Q − 3 | 1–25 l/min |

Laut Hersteller ist der Sensor im Messbereich je nach Typ auf 3 bis 5 % genau. Die Impulse pro Liter ergeben sich aus der Impulsformel: `F × 60 / Q`.

::: tip Kleine Sensoren messen bei geringem Durchfluss zu wenig
Die Sensoren 1", 3/4" und 1/2" sind nicht ganz linear: Ihre Impulsformel hat einen Abzugsterm (−3 oder −5 Hz). OpenAmber rechnet mit festen Impulsen pro Liter und misst daher bei geringem Durchfluss zu wenig. Laut Tabelle im Datenblatt des YF-B5-S (3/4") liefert dieser Sensor bei 2 l/min 27 Hz. Das sind 810 statt 897 Impulse pro Liter, also etwa 10 % zu wenig. Bei 10 l/min liefert er 149 Hz (894 Impulse pro Liter), die Abweichung ist vernachlässigbar. Die Sensoren 2", 1 1/2" und 1 1/4" sind linear, dort spielt das keine Rolle.
:::

**Weitere Daten aus den Produktangaben:**

- **Versorgung:** 3,5–24 V DC (YF-DN32-S: 5–24 V DC), höchstens 15 mA. Die 5 V von `DI_COM` reichen also aus.
- **Anschluss:** rot = Versorgung (IN), gelb = Impulsausgang (OUT), schwarz = GND. Wie du den Sensor an den Waveshare anschließt, einschließlich des 4,7-kΩ-Widerstands, steht unter [Durchflusssensor anschließen](../waveshare-5-zoll.html#durchflusssensor-anschliessen-optional).
