---
title: Optionen
---

# Optionen

Am Display: **Einstellungen › Allgemein › Optionen**

![Einstellungen › Allgemein › Optionen](/images/instellingen/de/general_hardware.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Durchflussquelle** | Keine / Externer Durchflusssensor (GPIO) / Pumpenkennlinie (Durchflusskalibrierung) / Pumpen-Rückmeldung / Extern | Keine | `Debietbron` | Woher OpenAmber den Durchfluss bezieht. Damit berechnet es den aktuellen Durchfluss (l/min), die abgegebene Wärmeleistung (kW) und den Echtzeit-COP. Siehe [Durchflussquelle wählen](./optionen.html#durchflussquelle-wahlen) unten. Ersetzt den alten Schalter *Flow sensor aanwezig*: War er eingeschaltet, setzt die Firmware die Quelle beim ersten Start einmalig auf `Externer Durchflusssensor (GPIO)`. |
| **Kalibrierung externer Durchflusssensor** | 1 bis 1000 p/l (Schritt 1) | 476 p/l | `Flow sensor calibration` | Nur für die Quelle `Externer Durchflusssensor (GPIO)`: Impulse pro Liter des eingebauten Durchflussmessers. Der Standardwert von 476 p/l gehört zu den Grundfos-VFS- und Sika-Vortex-Sensoren. Für die YF-Sensoren steht der Wert in der Tabelle [Impulse pro Liter von YF-Durchflusssensoren](./optionen.html#impulse-pro-liter-von-yf-durchflusssensoren); bei anderen Typen siehe Datenblatt. Anschluss: siehe [Durchflusssensor anschließen](../waveshare-5-zoll.html#durchflusssensor-anschliessen-optional). |
| **Quelle thermische Leistung** | Intern (Tui-Tuo) / Extern | Intern (Tui-Tuo) | `Thermisch vermogen bron` | Wie OpenAmber die thermische Leistung bestimmt. `Intern (Tui-Tuo)` berechnet sie aus dem Durchfluss der **Durchflussquelle** und Tuo − Tui. `Extern` nutzt den Wert, den Home Assistant in *Thermisch vermogen extern* schreibt, mit Rückfall auf die interne Berechnung, solange kein Wert da ist. Siehe [Durchfluss und thermische Leistung aus Home Assistant](./optionen.html#durchfluss-und-thermische-leistung-aus-home-assistant). |
| *(nur Home Assistant)* | 0 bis 200 l/min | leer | `Debiet extern` | Durchfluss für die **Durchflussquelle** `Extern`. Wird nicht über einen Neustart gespeichert. |
| *(nur Home Assistant)* | −30000 bis 30000 W | leer | `Thermisch vermogen extern` | Thermische Leistung für **Quelle thermische Leistung** `Extern`: positiv beim Heizen und bei Warmwasser, negativ beim Kühlen und Abtauen. Wird nicht über einen Neustart gespeichert. |

## Durchflussquelle wählen


| Quelle | Was du brauchst | Wie es funktioniert |
| :-- | :-- | :-- |
| **Keine** | Nichts | Es werden kein Durchfluss, keine Wärmeleistung und kein COP berechnet. |
| **Externer Durchflusssensor (GPIO)** | Ein Durchflusssensor mit Impulsausgang am Durchflusssensoreingang der Platine | OpenAmber zählt die Impulse und rechnet sie mit *Kalibrierung externer Durchflusssensor* in Liter pro Minute um. Das ist die genaueste Quelle. |
| **Pumpenkennlinie (Durchflusskalibrierung)** | Einmal eine erfolgreiche [Durchflusskalibrierung](../wartung.html#durchflusskalibrierung) | Bei der Kalibrierung misst OpenAmber den Durchfluss bei fünf Pumpenstufen (100, 85, 70, 55 und 40 %). Danach leitet es den Durchfluss aus der aktuellen Pumpen-PWM ab. Solange keine Kalibrierung gelungen ist, verhält sich diese Quelle wie `Keine`. |
| **Pumpen-Rückmeldung** | Keine zusätzliche Hardware | Eine Schätzung anhand der PWM-Rückmeldung von Pumpe P0. Experimentell und grob; nutze diese Quelle nur, wenn du keinen Durchflusssensor hast und keine Kalibrierung durchführen willst. |
| **Extern** | Ein Durchflussmesser in Home Assistant | Home Assistant sendet den Durchfluss an die Zahl *Debiet extern*. Siehe [Durchfluss und thermische Leistung aus Home Assistant](./optionen.html#durchfluss-und-thermische-leistung-aus-home-assistant). |

Der Durchfluss der gewählten Quelle steht im Sensor **Durchfluss** (*Debiet*). Bei ausgeschalteter Pumpe melden die pumpenbasierten Quellen 0 l/min.

## Durchfluss und thermische Leistung aus Home Assistant

Hast du schon einen Durchflussmesser oder Wärmemengenzähler in Home Assistant (zum Beispiel über Modbus, M-Bus oder eine Wärmezähler-Integration), kann OpenAmber dessen Wert statt eines eigenen Sensors verwenden.

**Durchfluss:** Wähle `Extern` bei **Durchflussquelle** und sende den Durchfluss in l/min an die Zahl *Debiet extern*. OpenAmber berechnet damit die thermische Leistung (Durchfluss × Tuo − Tui) und den COP. Solange Home Assistant keinen Wert gesendet hat, ist der Durchfluss unbekannt und die Zeile am Display zeigt *Noch kein Wert aus Home Assistant*.

**Thermische Leistung:** Wähle `Extern` bei **Quelle thermische Leistung** und sende die Leistung in W an die Zahl *Thermisch vermogen extern*: positiv beim Heizen und bei Warmwasser, negativ beim Kühlen und Abtauen. OpenAmber nutzt diesen Wert dann direkt für die thermische Leistung, den COP und die Wärmezähler; eine Durchflussquelle ist dafür nicht nötig. Hat Home Assistant (noch) keinen Wert gesendet, zum Beispiel direkt nach einem Neustart, fällt OpenAmber auf die interne Berechnung aus dem Durchfluss der **Durchflussquelle** und Tuo − Tui zurück. Das Display zeigt dann *Kein Wert aus HA: Tui-Tuo wird verwendet*.

OpenAmber speichert beide Werte nicht über einen Neustart. Lass deine Automatisierung sie deshalb bei jeder Änderung senden und zusätzlich alle paar Minuten.

```yaml
automation:
  - alias: "OpenAmber: Durchfluss senden"
    trigger:
      - platform: state
        entity_id: sensor.waermezaehler_durchfluss
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.waermezaehler_durchfluss') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_debiet_extern
        data:
          value: "{{ states('sensor.waermezaehler_durchfluss') | float * 1000 / 60 }}"
```

Dieses Beispiel rechnet einen Durchfluss in m³/h in l/min um (× 1000 / 60). Für die thermische Leistung nutzt du dasselbe Muster mit `number.openamber_thermisch_vermogen_extern`; liefert dein Zähler kW, multipliziere mit 1000. Ersetze die Sensoren durch deine eigenen und prüfe die Entity-IDs von OpenAmber in Home Assistant.

::: tip Entitätsnamen sind niederländisch
Die Entitäten in Home Assistant haben niederländische Namen. Die Quelle wählst du auch aus Home Assistant mit den Auswahl-Entitäten *Debietbron* (Option `Extern`) und *Thermisch vermogen bron* (Optionen `Intern (Tui-Tuo)` und `Extern`). Das Ergebnis steht in den Sensoren *Debiet* und *Thermisch vermogen*.
:::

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
