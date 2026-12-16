---
title: Abtauen (Defrost)
---

# Abtauen (Defrost)

Beim Heizen unter etwa 7 °C Außentemperatur kann sich Eis auf dem Verdampfer der Außeneinheit bilden. Dann muss die Außeneinheit gelegentlich abtauen: Sie kehrt den Kältekreis kurz um und entnimmt dem Heizungswasser Wärme, um das Eis zu schmelzen. Ein Abtauzyklus kostet Energie und Komfort; du willst ihn also erst, wenn wirklich Eis da ist, aber auch nicht zu spät.

OpenAmber hat dafür einen eigenen Abtau-Algorithmus. Er entscheidet selbst, wann die Außeneinheit abtaut, statt der festen Logik der Außeneinheit.

::: tip Verfügbarkeit
Das OpenAmber-Abtauen ist in der **Beta**-Firmware enthalten, über den [Beta-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 fehlt es noch; dort taut immer die Außeneinheit selbst ab.
:::

## Wer entscheidet: Außeneinheit oder OpenAmber

Mit der Einstellung **Abtausteuerung** (Einstellungen > Erweitert > Abtauen > Allgemein) wählst du, wer den Abtauzeitpunkt bestimmt:

| Abtausteuerung | Was passiert |
| :-- | :-- |
| **Außeneinheit** (Standard) | Die Außeneinheit taut selbst ab, wie mit dem Original-Regler. OpenAmber führt nur Statistiken. |
| **OpenAmber** | OpenAmber bestimmt den Zeitpunkt und fordert die Außeneinheit dann zum Abtauen auf. |

Du kannst jederzeit wechseln, auch aus Home Assistant. Ein bereits laufender Abtauzyklus wird zuerst beendet.

## So funktioniert das OpenAmber-Abtauen

OpenAmber taut nur im Heizbetrieb bei laufendem Kompressor ab, bei einer Außentemperatur bis 7 °C. Ein Abtauzyklus kann auf zwei Arten starten.

### Ohne Feuchtesensor: das adaptive Intervall

Nach einer bestimmten Kompressorlaufzeit (dem Intervall) startet ein Abtauzyklus, sobald der Verdampfer (Tp) 10 Minuten unter −2 °C war. Das Intervall passt sich an die Dauer des vorigen, von OpenAmber selbst gestarteten Abtauzyklus an:

| Dauer des vorigen Abtauens | Nächstes Intervall |
| :-- | :-- |
| bis 3 Minuten (wenig Eis) | 20 Minuten länger, bis höchstens 120 Minuten |
| 3 bis 4,5 Minuten | bleibt gleich |
| länger als 4,5 Minuten (viel Eis) | zurück auf das minimale Intervall |

Das Intervall beginnt beim **minimalen Intervall** (standardmäßig 35 Minuten). So taut die Wärmepumpe bei feuchtem Wetter öfter ab als bei trockenem, und das Intervall wächst, solange jedes Mal wenig Eis da war.

### Mit Feuchtesensor: der Eiszähler

Mit einem Außenfeuchtesensor kann OpenAmber berechnen, wie viel Eis wächst. Je feuchter die Außenluft und je kälter der Verdampfer, desto schneller wächst das Eis. OpenAmber summiert diesen Eiszuwachs über die Kompressorlaufzeit: der **Eiszähler** (in Pa·h). Erreicht der Eiszähler die **Schwelle** (standardmäßig 90 Pa·h), startet ein Abtauzyklus, aber nicht vor Ablauf des minimalen Intervalls.

- Der Eiszähler zählt nur, wenn der Verdampfer (Tp) unter der **Tp-Grenze** liegt (standardmäßig −1 °C). Knapp unter 0 °C läuft Kondensat noch als Wasser ab, statt zu gefrieren.
- Bleibt der Verdampfer 10 Minuten über +1 °C, ist das Eis geschmolzen, und der Eiszähler geht auf 0 zurück. So zählt ein milder Tag nicht als Eiszuwachs.
- Die Schwelle passt sich an. War der Verdampfer beim Abtauen noch sauber (kurzes Abtauen), steigt die Schwelle; war viel Eis da, sinkt sie. So korrigiert OpenAmber einen Sensor, der zu hoch misst, etwa einen nassen Sensor, der bei 99 % hängt. Der Sensor **Defrost drempel ijsteller actueel** zeigt die aktuell gültige Schwelle.
- Mit gültiger Feuchte ist das Intervall nur noch eine Notgrenze nach 4 Stunden Laufzeit, falls der Sensor einen falschen Wert liefert.
- Fällt ein Bluetooth-Sensor aus, nutzt OpenAmber den letzten gültigen Wert noch 6 Stunden. Danach fällt die Regelung auf das adaptive Intervall zurück.

### Schutzfunktionen

- Nach einem Abtauzyklus wartet OpenAmber immer mindestens 30 Minuten Kompressorlaufzeit, bevor es einen neuen anfordert. Das ist auch die Grenze der Außeneinheit selbst.
- Startet die Außeneinheit nicht innerhalb von 120 Sekunden nach der Anforderung einen Abtauzyklus, stoppt die Regelung mit der Störung **TO10 - Zeitüberschreitung Abtaustart**. Siehe [Probleme & FAQ](./fehlerbehebung.html#fehlercodes-von-openamber).
- In der Kachel **Status** kannst du einen Abtauzyklus von Hand erzwingen. Das geht nur im Heizbetrieb bei laufendem Kompressor und außerhalb der Wartezeit von 30 Minuten.

## Feuchtesensor hinzufügen

Ein Feuchtesensor ist optional. Ohne Sensor arbeitet das OpenAmber-Abtauen mit dem adaptiven Intervall; mit Sensor taut es gezielter ab. Die Quelle wählst du unter **Quelle Außenfeuchte** in der Kachel **Allgemein** von Abtauen. Das geht nur auf den Bildschirm-Boards (Waveshare), nicht auf dem Amber Control Module.

### Bluetooth-Sensor

1. Schalte Bluetooth unter [Einstellungen › Verbindung › Bluetooth](./einstellungen-verbindung/bluetooth.html) ein und koppel den Sensor. OpenAmber unterstützt Sensoren, die ATC- (Xiaomi mit ATC-Firmware), BTHome- oder SwitchBot-Nachrichten senden. Es gibt drei Kopplungsplätze, die du mit einem eventuellen Raumsensor teilst.
2. Wähle den Sensor unter **Quelle Außenfeuchte** (oder in Home Assistant mit der Auswahl *Luchtvochtigheid buiten bron*).

### Sensor aus Home Assistant

1. Wähle `Extern` unter **Quelle Außenfeuchte**.
2. Sende in Home Assistant den Wert deines Sensors mit einer Automatisierung an die Zahl *Luchtvochtigheid buiten extern* von OpenAmber. Lass ihn bei jeder Änderung des Sensors senden und zusätzlich alle paar Minuten: OpenAmber behält den Wert nicht über einen Neustart.

```yaml
automation:
  - alias: "OpenAmber: Außenfeuchte weitergeben"
    trigger:
      - platform: state
        entity_id: sensor.aussen_luftfeuchte
      - platform: time_pattern
        minutes: "/5"
    condition:
      - condition: template
        value_template: "{{ states('sensor.aussen_luftfeuchte') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_luchtvochtigheid_buiten_extern
        data:
          value: "{{ states('sensor.aussen_luftfeuchte') | float }}"
```

Ersetze `sensor.aussen_luftfeuchte` durch deinen eigenen Sensor und prüfe die Entity-ID von OpenAmber in Home Assistant.

### Wo hängst du den Sensor auf?

- In der Luft, die die Außeneinheit ansaugt, nicht in der Ausblasluft: Die ist abgekühlt und liegt immer nahe 100 %.
- Geschützt vor Regen und Sonne, in etwa 1,5 m Höhe auf der Schattenseite, am besten in einem Strahlungsschutz oder unter einem Dachüberstand.
- Nicht flach auf einer offenen Fläche: Tau, Regen und Reif lassen ihn dann stundenlang 99–100 % messen.
- In Reichweite des Displays. Ein Metallgehäuse oder eine Wand dazwischen kann die Reichweite stark verringern.

## Einstellungen

Alle Abtaueinstellungen stehen in der Tabelle unter [Erweitert > Abtauen](./einstellungen-erweitert/abtauen.html). Einstellbar ist nur, was den Abtauzeitpunkt bestimmt: die Abtausteuerung, das minimale Intervall, die Schwelle des Eiszählers und die Tp-Grenze.

## Abtauen über den Warmwasserspeicher

Ist das Heizungswasser zu kalt zum guten Abtauen, kann OpenAmber die Wärme für das Abtauen aus dem Warmwasserspeicher holen. Das ist unabhängig davon, wer den Zeitpunkt bestimmt. Siehe [Abtauen über Warmwasserspeicher](./einstellungen-warmwasser/abtauen.html).
