---
title: Messquellen
---

# Messquellen

Am Display: **Einstellungen › Allgemein › Messquellen**

![Einstellungen › Allgemein › Messquellen](/images/instellingen/de/general_meetbronnen.jpg)

Unter Messquellen wählst du, woher OpenAmber den Stromverbrauch der Wärmepumpe bezieht. Damit berechnet es COP, Energiezähler, Analytics und EEBUS. Einen Energiezähler koppelst du unter [Verbindung › Energiezähler](../einstellungen-verbindung/energiezaehler.html).

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Leistungsquelle** | Geschätzt / *gekoppelter Energiezähler* / Extern | Geschätzt | `Vermogensbron` | Woher der Stromverbrauch (**Stroomverbruik**) kommt, den OpenAmber für COP, Energiezähler, Analytics und EEBUS verwendet. Siehe [Leistungsquelle wählen](#leistungsquelle-wahlen) unten. |
| **Kanal Energiezähler** | Summe / L1 / Kanal 1 / L2 / Kanal 2 / L3 / Kanal 3 | Summe | `Energiemeter kanaal` | Am Display nur sichtbar, wenn ein gekoppelter [Energiezähler](../einstellungen-verbindung/energiezaehler.html) die Leistungsquelle ist. Welcher Wert des Zählers die Wärmepumpe ist. `Summe` addiert alle Phasen oder Kanäle. Wähle eine Phase oder einen Kanal, wenn der Zähler auch andere Stromkreise misst. |
| **Stromverbrauch jetzt** | – | – | `Stroomverbruik` | Die aktuelle Leistung der gewählten Quelle. So siehst du sofort, was eine andere Quelle oder ein anderer Kanal bewirkt. Darunter steht, woher der Wert kommt, auch wenn OpenAmber die Schätzung verwendet, weil die Quelle keinen aktuellen Wert hat. |

## Leistungsquelle wählen

| Quelle | Was du brauchst | Wie es funktioniert |
| :-- | :-- | :-- |
| **Geschätzt** | Nichts | OpenAmber schätzt den Verbrauch aus Spannung und Strom der Außeneinheit, plus Pumpe, Heizstab, Kurbelwannenheizung und Bodenwannenheizung. Gut genug für einen Eindruck; unter anderem fehlt der Verbrauch der Inneneinheit selbst. |
| ***Gekoppelter Energiezähler*** | Ein Shelly- oder HomeWizard-Zähler im Stromkreis der Wärmepumpe, gekoppelt unter [Verbindung › Energiezähler](../einstellungen-verbindung/energiezaehler.html) | Der Zähler wird alle 5 Sekunden ausgelesen. Die Liste zeigt ihn mit seinem Namen. Ohne gekoppelten Zähler fehlt diese Auswahl. |
| **Extern** | Ein Zähler in Home Assistant und eine Automation | Der Wert der Number `Stroomverbruik extern`, gefüllt aus Home Assistant. Siehe [Leistung aus Home Assistant](#leistung-aus-home-assistant). |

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
