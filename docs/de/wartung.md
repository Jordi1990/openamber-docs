---
title: Wartung
---

# Wartung: Stoppen, Wartungsmodus, Entlüften und Durchflusskalibrierung

Für Arbeiten an der Anlage hat OpenAmber einige zusammengehörige Funktionen: das kontrollierte Stoppen der Wärmepumpe, den Wartungsmodus und die Routinen, die nur im Wartungsmodus laufen (Entlüften und Durchflusskalibrierung).


Die Reihenfolge ist immer:

1. **Kontrolliert stoppen**: Die Wärmepumpe stoppt sauber und geht in Standby.
2. **Wartungsmodus ein**: nur im Standby möglich.
3. Routine ausführen oder manuell arbeiten.
4. **Wartungsmodus aus**: Die Wärmepumpe bleibt danach gestoppt.
5. **Fortsetzen**: Die Regelung startet wieder.

## Kontrolliert stoppen und fortsetzen

Tippe am Display in der Navigationsleiste auf **System**, dann auf die Kachel **Wärmepumpe stoppen** und bestätige mit **Erst stoppen**. OpenAmber stoppt dann den Kompressor mit dem normalen Nachlauf, wartet, bis alles stillsteht, und geht in Standby. Die Kachel wechselt danach zu **Wärmepumpe fortsetzen**.

| Funktion | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- |
| **Kontrolliert stoppen** | `Gecontroleerd stoppen` | Stoppt die Wärmepumpe sauber und versetzt sie in Standby. |
| **Fortsetzen nach kontrolliertem Stopp** | `Hervatten na gecontroleerd stoppen` | Startet die Regelung wieder. Funktioniert erst, wenn die Wärmepumpe ganz gestoppt ist, und nicht, solange der Wartungsmodus an ist: Schalte ihn zuerst aus. |

::: warning Kein Frostschutz während eines Stopps
Während eines kontrollierten Stopps läuft kein Frostschutz. Ein vergessener Stopp wird daher nach **30 Minuten** automatisch fortgesetzt, außer der Wartungsmodus ist an.
:::

## Wartungsmodus

Im Wartungsmodus regelt OpenAmber nichts mehr selbst. Du kannst dann Relais, Pumpen, das 3-Wege-Ventil und die Außeneinheit von Hand bedienen und die Routinen unten starten. Am Display schaltest du ihn unter **Service** (Navigationsleiste) **> Allgemein > Wartungsmodus** ein.

| Einstellung | Optionen | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Wartungsmodus** | Ein / Aus | Aus | `Onderhoudsmodus` | Geht nur an, wenn die Wärmepumpe kontrolliert gestoppt ist (Standby); sonst lehnt OpenAmber ab, und der Schalter springt zurück. Nach einem Neustart immer aus. In Home Assistant standardmäßig deaktiviert (`disabled_by_default`). |

Schaltest du den Wartungsmodus aus, bleibt die Wärmepumpe gestoppt. Setze sie danach mit **Wärmepumpe fortsetzen** oder *Hervatten na gecontroleerd stoppen* fort.

## Entlüften

Nach dem Füllen oder Nachfüllen der Anlage ist oft Luft im System. Die Entlüftungsroutine lässt die Umwälzpumpe abwechselnd mit hoher und niedriger Drehzahl laufen, damit sich die Luft löst und zu den Entlüftern wandert. Starte sie am Display unter **Service > Wartung > Entlüften**.

| Routine | Dauer | Was passiert |
| :-- | :-- | :-- |
| **Kurz** | ca. 10 min | Pro Kreis 3 Zyklen von 1 Minute bei 100 % und 30 Sekunden bei 30 % Pumpendrehzahl. |
| **Ausführlich** | ca. 31 min | Pro Kreis 5 Zyklen von 2 Minuten bei 100 % und 1 Minute bei 30 % Pumpendrehzahl. |

Zuerst wird der Heizkreis (Heizen/Kühlen) entlüftet. Ist ein Warmwasserspeicher vorhanden, stellt OpenAmber danach das 3-Wege-Ventil um und wiederholt die Zyklen für den Warmwasserkreis. Die Zonenpumpen P1 und P2 laufen nur im Heizkreis mit, damit kein heißes Warmwasser in die Fußbodenheizung gelangt.

| Funktion | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- |
| **Entlüften kurz** | `Ontluchting kort` | Startet oder stoppt die kurze Routine. Nur im Wartungsmodus. In Home Assistant standardmäßig deaktiviert. |
| **Entlüften ausführlich** | `Ontluchting uitgebreid` | Startet oder stoppt die ausführliche Routine. Nur im Wartungsmodus. In Home Assistant standardmäßig deaktiviert. |

## Durchflusskalibrierung

Auch ohne Durchflusssensor kann OpenAmber den Durchfluss bestimmen. Die Durchflusskalibrierung misst den Durchfluss bei mehreren Pumpenstufen und nutzt dabei den internen Heizstab als bekannte Wärmequelle. Das Ergebnis ist eine Pumpenkennlinie, die du danach als [Durchflussquelle](./einstellungen-allgemein/optionen.html#durchflussquelle-wahlen) wählen kannst (`Pumpenkennlinie (Durchflusskalibrierung)`).

Starte die Kalibrierung am Display unter **Service > Wartung > Durchflusskalibrierung > Starten**. Das Display zeigt die Restzeit und am Ende das **Letzte Ergebnis**. Wähle vorher, woher die [Leistung des Heizstabs](#leistung-des-heizstabs) kommt.

<div class="screen-grid">

![Durchflusskalibrierung mit manueller Leistung](/images/instellingen/de/service_flow_calibration.jpg)
![Durchflusskalibrierung mit einem Energiezähler](/images/instellingen/de/service_flow_calibration_meter.jpg)

</div>

So funktioniert es:

1. Der Kompressor bleibt aus. Die Pumpe läuft zuerst ein paar Minuten, um das Wasser zu mischen.
2. **Minimale Pumpenstufe:** OpenAmber erhöht die Pumpenstufe ab 40 % in Schritten von 5 %, bis der Strömungsschalter Durchfluss meldet (höchstens 70 %). Dieser Wert plus 5 % (mindestens 20 %) wird die neue **Minimale Pumpendrehzahl** von Pumpe P0 (*Pomp P0 PID minimum PWM*), damit die Pumpe nicht mehr ohne Durchfluss startet.
3. **Nur Pumpe:** Bei fünf Pumpenstufen (100, 85, 70, 55 und 40 %) misst OpenAmber die Temperaturdifferenz zwischen Tuo und Tui. Das ist die Abweichung der Fühler ohne Heizung.
4. **Mit Heizstab:** dieselben fünf Pumpenstufen mit eingeschaltetem Heizstab. Der Heizstab sitzt zwischen Tui und Tuo. Aus dem zusätzlichen Temperaturanstieg und der Leistung des Heizstabs ergibt sich der Durchfluss je Pumpenstufe.
5. Der Heizstab geht aus, und die Pumpe läuft noch kurz nach, um die Wärme abzuführen.

Rechne mit gut einer halben Stunde. Die Kalibrierung stoppt von selbst, wenn die Vorlauftemperatur Tuo über 55 °C steigt; bei zu kleiner Temperaturdifferenz (Durchfluss zu hoch zum Messen) wird die Pumpenstufe übersprungen. Scheitert oder stoppt die Kalibrierung, steht der Grund unter **Letztes Ergebnis**. Die Ergebnisse werden sofort gespeichert und bleiben nach einem Neustart erhalten.

::: tip Tipps für eine gute Messung
- Kalibriere, wenn die Anlage gut entlüftet ist.
- Sorge dafür, dass Fußbodenheizung oder Heizkörper offen sind, wie im Normalbetrieb. Der gemessene Durchfluss gilt für die Stellung der Ventile und Heizkreise während der Messung.
- Die Kalibrierung nutzt den internen Heizstab. Ohne funktionierenden Heizstab kann sie nicht messen.
:::

### Pumpenkennlinie am Display

Nach einer erfolgreichen Kalibrierung zeichnet das Display rechts auf dem Bildschirm, unter **Letztes Ergebnis**, die Pumpenkennlinie: den Durchfluss in L/min über der Pumpenstufe (PWM) von Pumpe P0. Über dem Diagramm stehen die gefundene minimale Pumpenstufe, die neue *Pomp P0 PID minimum PWM* und die Leistung des Heizstabs, mit der gerechnet wurde. Das Diagramm ist auch auf den Screenshots oben zu sehen.

- **Punkte:** der gemessene Durchfluss je Pumpenstufe, mit dem Wert in L/min darüber. Eine übersprungene Pumpenstufe hat keinen Punkt.
- **Dunkle Linie:** der Durchfluss, den die Durchflussquelle `Pumpenkennlinie (Durchflusskalibrierung)` verwendet. Zwischen zwei gemessenen Pumpenstufen verläuft sie gerade, oberhalb der höchsten gemessenen Stufe bleibt der Durchfluss gleich.
- **Helle Linie:** der Abschnitt zwischen der minimalen Pumpenstufe und der niedrigsten gemessenen Stufe. Dort wurde nicht gemessen, der Durchfluss wird entlang der zwei niedrigsten Punkte verlängert.
- **Orange gestrichelte Linie:** die minimale Pumpenstufe, bei der der Strömungsschalter Durchfluss meldete.

Ohne gespeicherte Kalibrierung ist das Diagramm ausgeblendet.

### Leistung des Heizstabs

Die Kalibrierung berechnet den Durchfluss aus der Leistung des Heizstabs. Je genauer diese Leistung ist, desto genauer ist der Durchfluss. Du stellst sie auf der Seite Durchflusskalibrierung oder in Home Assistant ein.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Leistungsquelle** | Manuell / *gekoppelter Energiezähler* / Extern | Manuell | `Flowkalibratie vermogensbron` | Woher die Leistung des Heizstabs kommt. Der Energiezähler steht nur in der Liste, wenn einer [gekoppelt](./einstellungen-verbindung/energiezaehler.html) ist. Unabhängig von der Leistungsquelle für den COP. |
| **Leistung Heizstab** | 500 – 6000 W | 2600 W | `Flowkalibratie vermogen element` | Bei `Manuell`: die Leistung, mit der die Kalibrierung rechnet. Am Display in Schritten von 50 W, in Home Assistant in Schritten von 10 W. |
| **Kanal des Heizstabs** | Summe / L1 / Kanal 1 / L2 / Kanal 2 / L3 / Kanal 3 | Summe | `Flowkalibratie kanaal energiemeter` | Bei einem Energiezähler: die Phase oder der Kanal, an dem der Heizstab hängt. Darunter steht, was dieser Kanal gerade misst. |
| **Leistung Heizstab** (extern) | 0 – 30000 W | – | `Flowkalibratie vermogen extern` | Bei `Extern`: die gemessene Leistung, gefüllt aus Home Assistant. |

Bei einem Energiezähler oder `Extern` misst OpenAmber je Pumpenstufe die Leistung mit ausgeschaltetem und mit eingeschaltetem Heizstab. Die Differenz ist die Leistung des Heizstabs. Die Pumpe und andere Geräte, die ständig laufen, zählen also nicht mit. Sende bei `Extern` die Messung deshalb während der ganzen Kalibrierung, auch wenn der Heizstab aus ist.

Steigt die gemessene Leistung beim Einschalten des Heizstabs um weniger als 500 W, zum Beispiel wegen eines falschen Kanals, rechnet OpenAmber mit der manuellen Leistung und meldet das unter **Letztes Ergebnis**. Dort steht auch, mit welcher Leistung gerechnet wurde.

```yaml
automation:
  - alias: "OpenAmber: Leistung des Heizstabs weitergeben"
    trigger:
      - platform: state
        entity_id: sensor.heizstab_leistung
    condition:
      - condition: template
        value_template: "{{ states('sensor.heizstab_leistung') | is_number }}"
    action:
      - service: number.set_value
        target:
          entity_id: number.openamber_flowkalibratie_vermogen_extern
        data:
          value: "{{ states('sensor.heizstab_leistung') | float | abs | round(0) }}"
```

Ersetze `sensor.heizstab_leistung` durch deinen eigenen Sensor, in W. Wechsle den Energiezähler nicht während einer Kalibrierung: Messungen eines anderen Zählers zählen dann nicht.

:::: details Die Formel hinter der Durchflusskalibrierung

Der Heizstab wandelt eine bekannte Leistung in Wärme um, und diese Wärme geht vollständig in das Wasser, das am Heizstab vorbeiströmt. Je mehr Wasser pro Minute vorbeikommt, desto weniger erwärmt es sich. Daraus folgt der Durchfluss:

```
              P
Q = ─────────────────────
      ρ · c · ΔT / 60000
```

| Symbol | Bedeutung | Wert |
| :-- | :-- | :-- |
| **Q** | Durchfluss | in l/min |
| **P** | Leistung des Heizstabs | eingegeben (Standard 2600 W) oder gemessen |
| **ρ** | Dichte von Wasser | 998 kg/m³ |
| **c** | Spezifische Wärmekapazität von Wasser | 4190 J/(kg·K) |
| **ΔT** | Temperaturanstieg durch den Heizstab | in K |
| **60000** | Umrechnung von m³/s in l/min | |

Zusammen ergeben `ρ · c / 60000` eine Konstante von etwa **69,7 W pro (l/min · K)**. Das ist dieselbe Konstante, die OpenAmber für die Wärmeleistung verwendet. Mit 2600 W wird die Formel damit:

```
Q = 2600 / (69,7 · ΔT)
```

Der Temperaturanstieg ΔT ist die Differenz der beiden Messungen je Pumpenstufe. So fällt die Abweichung zwischen den Fühlern Tuo und Tui weg, zusammen mit der kleinen Wärmemenge, die das Wasser ohne Heizstab schon aufnimmt oder verliert:

```
ΔT = (Tuo − Tui mit Heizstab) − (Tuo − Tui nur mit Pumpe)
```

**Rechenbeispiel:** Mit Heizstab ist Tuo − Tui 3,9 K, nur mit Pumpe 0,1 K. Dann ist ΔT = 3,8 K und der Durchfluss Q = 2600 / (69,7 × 3,8) ≈ **9,8 l/min**.

Ist ΔT kleiner als 0,3 K, ist der Durchfluss zu hoch für eine zuverlässige Messung, und OpenAmber überspringt diese Pumpenstufe. Deshalb erhält die Kalibrierung bei hoher Pumpenstufe manchmal keinen Wert.

**Zwischen den Pumpenstufen:** Im Betrieb rechnet OpenAmber mit der aktuellen Pumpen-PWM. Zwischen zwei gemessenen Pumpenstufen wird linear interpoliert. Über der höchsten gemessenen Stufe gilt deren Durchfluss. Unter der niedrigsten gemessenen Stufe extrapoliert OpenAmber entlang der beiden niedrigsten Stufen.

::: tip Genauigkeit
Bei `Manuell` rechnet die Kalibrierung mit einer festen Leistung. Die tatsächliche Leistung hängt von der Netzspannung ab: Bei niedrigerer Spannung liefert der Heizstab weniger, und die Kalibrierung schätzt den Durchfluss dann etwas zu hoch. Bei 220 V statt 230 V sind das etwa 9 %. Mit einem Energiezähler oder `Extern` misst OpenAmber die tatsächliche Leistung, und das spielt keine Rolle.
:::

::::
