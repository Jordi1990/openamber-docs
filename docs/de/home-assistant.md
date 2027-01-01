---
title: Home-Assistant-Integration
---

# Integration mit Home Assistant

Diese Seite behandelt die fortgeschrittene Steuerung von OpenAmber aus Home Assistant.

Ziele:

1. Eine zuverlässige Verbindung und eine sichere Basis.
2. Dynamische Regelung für Heizen und Kühlen, etwa eine eigene Heizkurve, Nachtabsenkung und Wärme puffern.
3. Intelligente Energiesteuerung nach dynamischen Tarifen ohne physische SG-Relais.

## Grundlagen

::: tip Entity-IDs in den Beispielen
Die Beispiele nutzen die Entity-IDs, die Home Assistant mit dem Standard-Gerätenamen *OpenAmber* anlegt, etwa `select.openamber_verwarmingsmodus`. Hat dein Gerät einen anderen Namen, passe die IDs an. Du findest sie in Home Assistant bei der Entität.
:::

::: tip Entitätsnamen und Optionen sind niederländisch
Die Entitäten von OpenAmber haben in Home Assistant niederländische Namen, egal welche Displaysprache eingestellt ist. Auch die Optionen von Auswahl-Entitäten sind niederländisch, zum Beispiel `Extern setpoint` bei *Verwarmingsmodus* und `Boost` oder `Blokkeren` bei *SG-Ready modus*. Verwende sie genau so in deinen Automatisierungen.
:::

Wichtige Entitätstypen von OpenAmber:

1. Schalter: `switch.*`
2. Zahlenwerte: `number.*`
3. Auswahlen: `select.*`
4. Uhrzeiten (Zeitplan): `datetime.*`

### Wichtige Voraussetzungen

Prüfe für fortgeschrittene Automatisierungen:

1. *Verwarmingsmodus* (Heizmodus) steht auf dem richtigen Modus.
2. *Koelmodus* (Kühlmodus) steht auf dem richtigen Modus.
3. Die Thermostatquelle (*Thermostaat keuze*) passt zu deiner Strategie.

Beispiel:

1. Willst du *Handmatig setpoint Cv-aanvoertemperatuur* zum Heizen dynamisch steuern: Stelle *Verwarmingsmodus* auf `Extern setpoint`.
2. Willst du einen externen Kühlsollwert über *Handmatig setpoint Cv-aanvoertemperatuur* steuern: Stelle *Koelmodus* auf `Extern setpoint`.

### Vorlauftemperatur steuern: externer Sollwert oder Heizkurven-Verschiebung

Zum Heizen kannst du die Vorlauftemperatur auf zwei Arten aus Home Assistant steuern:

| | Externer Sollwert | Heizkurven-Verschiebung |
| :-- | :-- | :-- |
| **Was du steuerst** | Die vollständige Vorlauftemperatur von Zone 1, über *Handmatig setpoint Cv-aanvoertemperatuur*. | Eine Korrektur in °C zusätzlich zur Heizkurve des Displays, über *Stooklijn verschuiving zone 1* und *Stooklijn verschuiving zone 2*. |
| **Verwarmingsmodus** | `Extern setpoint` | `Stooklijn` |
| **Geeignet für** | Eine eigene Heizkurve oder Regelung in Home Assistant. | Nachtabsenkung oder Wärme puffern bei günstigem Strom oder Solarüberschuss. |
| **Beispiel** | Beispiel 1 | Beispiele 2 und 3 |

::: tip Die Heizkurven-Verschiebung ist keine Einstellung
*Stooklijn verschuiving zone 1* und *Stooklijn verschuiving zone 2* gibt es nicht am Display. Sie sind dafür gedacht, aus Home Assistant geschrieben zu werden, und werden nicht gespeichert: Nach einem Neustart von OpenAmber stehen sie wieder auf 0. Lass deine Automatisierung den Wert deshalb neu schreiben, sobald OpenAmber wieder erreichbar ist, wie in den Beispielen unten.
:::

So funktioniert die Verschiebung:

1. Bereich -10 bis +10 °C in Schritten von 0,5 °C. Negativ ist kälter, positiv ist wärmer.
2. Die Verschiebung kommt zur Heizkurve dieser Zone hinzu. Das Ergebnis bleibt innerhalb von 15–45 °C, und die [maximale Vorlauftemperatur](./einstellungen-heizen/schutz.html) bleibt die harte Grenze.
3. Steht *Verwarmingsmodus* auf `Extern setpoint`, wirkt die Verschiebung für Zone 1 nicht. Rechne die Korrektur dann in deine eigene Berechnung ein. Zone 2 folgt immer ihrer Heizkurve, dort wirkt die Verschiebung also immer.
4. Die Verschiebung ändert nur die Wassertemperatur. Ob Wärmebedarf besteht, entscheidet weiterhin das Thermostat.

## Beispiel 1: Dynamische Heizkurve über den externen Sollwert

Ziel:

1. Anhand der Außentemperatur einen dynamischen Vorlaufsollwert bestimmen.
2. Diesen Sollwert in *Handmatig setpoint Cv-aanvoertemperatuur* schreiben.

Erforderliche OpenAmber-Einstellung:

1. *Verwarmingsmodus* = `Extern setpoint`.

### Eingabehelfer

Lege einen Helfer für die minimale und maximale Vorlauftemperatur an:

```yaml
input_number:
  oa_min_vorlauf:
    name: OA minimaler Vorlauf
    min: 20
    max: 45
    step: 1
    unit_of_measurement: "degC"
    initial: 25
  oa_max_vorlauf:
    name: OA maximaler Vorlauf
    min: 20
    max: 55
    step: 1
    unit_of_measurement: "degC"
    initial: 40
```

### Template-Sensor für einen dynamischen Sollwert

Passe den Außentemperatursensor an deine Anlage an.

```yaml
template:
  - sensor:
      - name: oa_dynamischer_heiz_sollwert
        unit_of_measurement: "degC"
        state: >-
          {% set ta = states('sensor.aussentemperatur') | float(10) %}
          {% set t_min = states('input_number.oa_min_vorlauf') | float(25) %}
          {% set t_max = states('input_number.oa_max_vorlauf') | float(40) %}
          {% set raw = t_max - ((ta + 10) * (t_max - t_min) / 25) %}
          {% set clipped = [t_max, [raw, t_min] | max] | min %}
          {{ clipped | round(0) }}
```

### Automatisierung zu OpenAmber

```yaml
automation:
  - id: oa_dynamische_heizkurve_zu_manual_setpoint
    alias: OpenAmber dynamische Heizkurve zu manuellem Sollwert
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_dynamischer_heiz_sollwert
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_verwarmingsmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_dynamischer_heiz_sollwert') | float(30) }}"
```

## Beispiel 2: Nachtabsenkung mit der Heizkurven-Verschiebung

Ziel:

1. Nachts die Heizkurve um ein paar Grad absenken.
2. Morgens rechtzeitig zurück auf 0, damit das Haus warm ist, wenn du aufstehst.

Erforderliche OpenAmber-Einstellung:

1. *Verwarmingsmodus* = `Stooklijn`.

```yaml
automation:
  - id: oa_nachtabsenkung
    alias: OpenAmber Nachtabsenkung
    mode: restart
    trigger:
      - platform: time
        at:
          - "22:00:00"
          - "05:00:00"
      - platform: homeassistant
        event: start
      # OpenAmber wurde neu gestartet, die Verschiebung steht wieder auf 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      nacht: "{{ now() >= today_at('22:00') or now() < today_at('05:00') }}"
    action:
      - service: number.set_value
        target:
          entity_id:
            - number.openamber_stooklijn_verschuiving_zone_1
            # Nur wenn du eine Zone 2 hast
            - number.openamber_stooklijn_verschuiving_zone_2
        data:
          value: "{{ -3 if nacht else 0 }}"
```

Tipps:

1. Eine Fußbodenheizung reagiert träge. Stelle die Verschiebung deshalb ein bis zwei Stunden vor dem Aufstehen zurück auf 0.
2. Halte die Absenkung moderat, zum Beispiel 2 bis 4 °C Vorlauftemperatur. Was das Haus nachts abkühlt, muss morgens mit einer höheren Vorlauftemperatur aufgeholt werden, und das kostet Effizienz. In einem gut gedämmten Haus mit Fußbodenheizung bringt eine Nachtabsenkung mit einer Wärmepumpe oft wenig.

## Beispiel 3: Wärme puffern mit der Heizkurven-Verschiebung

Ziel:

1. Bei günstigem Strom oder Solarüberschuss etwas wärmer heizen, damit Fußboden und Haus Wärme speichern.
2. Bei teurem Strom etwas niedriger heizen und die gespeicherte Wärme nutzen.

Erforderliche OpenAmber-Einstellung:

1. *Verwarmingsmodus* = `Stooklijn`.

Passe den Preissensor und den Leistungssensor (in W, negativ bei Einspeisung) an deine Anlage an.

```yaml
automation:
  - id: oa_waerme_puffern
    alias: OpenAmber Wärme puffern
    mode: restart
    trigger:
      - platform: state
        entity_id: sensor.strompreis_aktuell
      - platform: time_pattern
        minutes: "/15"
      # OpenAmber wurde neu gestartet, die Verschiebung steht wieder auf 0
      - platform: state
        entity_id: number.openamber_stooklijn_verschuiving_zone_1
        from: unavailable
    variables:
      preis: "{{ states('sensor.strompreis_aktuell') | float(0.25) }}"
      netzleistung: "{{ states('sensor.netzleistung') | float(0) }}"
      shift: >-
        {% if preis <= 0.10 or netzleistung < -1500 %}
          3
        {% elif preis >= 0.35 %}
          -2
        {% else %}
          0
        {% endif %}
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_stooklijn_verschuiving_zone_1
        data:
          value: "{{ shift | float }}"
```

Tipps:

1. Puffern funktioniert nur, solange Wärmebedarf besteht. Nutzt du ein externes Ein/Aus-Thermostat, erhöhe in den günstigen Stunden auch den Raumsollwert um ein halbes bis ganzes Grad.
2. Eine höhere Vorlauftemperatur ergibt einen niedrigeren COP. Puffern lohnt sich also nur bei einem deutlichen Preisunterschied oder kostenlosem Solarstrom.
3. Nutzt du *Verwarmingsmodus* `Extern setpoint` (Beispiel 1), rechne die Korrektur in deinen Template-Sensor ein, statt die Verschiebung zu schreiben.

## Beispiel 4: Kühlen nach Taupunkt

::: tip In OpenAmber eingebaut
OpenAmber kann das selbst, siehe [Kühlen › Taupunkt](./einstellungen-kuehlen/taupunkt.html). Nutze dieses Beispiel nur, wenn du den Sollwert selbst in Home Assistant berechnen willst.
:::

Ziel:

1. Das Kondensationsrisiko begrenzen.
2. Den Kühlsollwert anhand von Taupunkt + Sicherheitsabstand anpassen.

Erforderliche OpenAmber-Einstellung:

1. *Koelmodus* = `Extern setpoint`.

### Benötigte Sensoren

1. Raumtemperatur.
2. Relative Luftfeuchte.

### Taupunkt-Template

```yaml
template:
  - sensor:
      - name: oa_taupunkt
        unit_of_measurement: "degC"
        state: >-
          {% set t = states('sensor.raum_temperatur') | float(23) %}
          {% set rh = states('sensor.raum_luftfeuchte') | float(55) %}
          {% set a = 17.27 %}
          {% set b = 237.7 %}
          {% set alpha = ((a * t) / (b + t)) + (rh / 100) | log %}
          {{ ((b * alpha) / (a - alpha)) | round(1) }}
      - name: oa_kuehl_sollwert_taupunktsicher
        unit_of_measurement: "degC"
        state: >-
          {% set dp = states('sensor.oa_taupunkt') | float(15) %}
          {% set marge = 2.0 %}
          {% set target = dp + marge %}
          {% set min_allowed = 16 %}
          {% set max_allowed = 24 %}
          {{ [max_allowed, [target, min_allowed] | max] | min | round(1) }}
```

### Automatisierung zum externen Kühlsollwert

```yaml
automation:
  - id: oa_taupunkt_kuehlung_zu_manual_setpoint
    alias: OpenAmber taupunktgeführtes Kühlen
    mode: restart
    trigger:
      - platform: state
        entity_id:
          - sensor.oa_kuehl_sollwert_taupunktsicher
      - platform: time_pattern
        minutes: "/10"
    condition:
      - condition: state
        entity_id: select.openamber_koelmodus
        state: Extern setpoint
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_handmatig_setpoint_cv_aanvoertemperatuur
        data:
          value: "{{ states('sensor.oa_kuehl_sollwert_taupunktsicher') | float(19) }}"
```

## Beispiel 5: Dynamische Tarife mit SG-Modus (ohne Relais)

Ziel:

1. Keine physischen SG-Ready-Eingänge nutzen.
2. Trotzdem über *SG-Ready modus* auf günstige und teure Stunden reagieren.

SG-Modi in OpenAmber (Optionsnamen in Home Assistant):

1. `Normaal` (normal)
2. `Blokkeren` (Sperre)
3. `Boost`
4. `Max boost`

### Eingabehelfer für Preisschwellen

```yaml
input_number:
  oa_preis_guenstig:
    name: OA Preis günstig
    min: -1
    max: 1
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.10
  oa_preis_teuer:
    name: OA Preis teuer
    min: -1
    max: 2
    step: 0.01
    unit_of_measurement: "EUR/kWh"
    initial: 0.35
```

### Automatisierung nach dynamischem Preis

Ersetze die Preis-Entität durch die deines Energieversorgers bzw. deiner Integration.

```yaml
automation:
  - id: oa_sg_modus_nach_dynamischem_preis
    alias: OpenAmber SG-Modus nach dynamischem Preis
    mode: single
    trigger:
      - platform: state
        entity_id: sensor.strompreis_aktuell
      - platform: time_pattern
        minutes: "/15"
    variables:
      preis: "{{ states('sensor.strompreis_aktuell') | float(0.25) }}"
      guenstig: "{{ states('input_number.oa_preis_guenstig') | float(0.10) }}"
      teuer: "{{ states('input_number.oa_preis_teuer') | float(0.35) }}"
    action:
      - choose:
          - conditions:
              - condition: template
                value_template: "{{ preis <= guenstig }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Boost
          - conditions:
              - condition: template
                value_template: "{{ preis >= teuer }}"
            sequence:
              - service: select.select_option
                target:
                  entity_id: select.openamber_sg_ready_modus
                data:
                  option: Blokkeren
        default:
          - service: select.select_option
            target:
              entity_id: select.openamber_sg_ready_modus
            data:
              option: Normaal
```

## Debuggen und sicher testen

Empfohlene Testreihenfolge:

1. Zuerst nur Werte in Template-Sensoren protokollieren.
2. Dann Automatisierungen mit geringer Wirkung aktivieren (kleine Schritte).
3. Erst danach stärkere Boosts oder Sperren verwenden.

Praktische Prüfungen:

1. Prüfe, ob der richtige Modus aktiv ist, bevor du Sollwerte schreibst.
2. Nutze einen zeitbasierten Trigger als Sicherheitsnetz für verpasste Zustandsereignisse.
3. Begrenze die Aktualisierungsrate, um unruhiges Verhalten zu vermeiden.
