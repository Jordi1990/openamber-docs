---
title: Leistungskurve
---

# Leistungskurve

Am Display: **Einstellungen › Heizen › Leistungskurve**

![Einstellungen › Heizen › Leistungskurve](/images/instellingen/de/heating_vermogenscurve.jpg)

Die Leistungskurve begrenzt den Kompressor je Außentemperatur. Du gibst fünf Punkte ein, jeweils mit einer Außentemperatur und einer maximalen Kompressorfrequenz (Hz). So läuft die Wärmepumpe bei Frost mit voller Leistung und an milden Tagen ruhig, leise und mit höherem COP. Zwischen zwei Punkten verläuft die Grenze geradlinig von einem Punkt zum nächsten; unterhalb des ersten und oberhalb des letzten Punkts bleibt sie gleich.

Die Kurve ersetzt die frühere Einstellung *Heizleistung*. Beim ersten Start nach dem Update füllt OpenAmber die Kurve mit der Frequenz deiner früheren Wahl (eine flache Linie), sodass sich nichts ändert, bis du die Kurve anpasst.

Oben steht die Grenze, die bei der aktuellen Außentemperatur gilt: der niedrigere Wert aus deiner Kurve und der festen Grenze (die orange Linie, siehe [Feste Grenze](#feste-grenze)). Tippe auf einen Punkt (P1 bis P5), um ihn zu ändern:

![Einstellungen › Heizen › Leistungskurve › Kurvenpunkt](/images/instellingen/de/vermogenscurve_punt.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Außentemperatur** (Punkt 1 bis 5) | -25 bis 50 °C (Schritt 1) | -10 / 0 / 7 / 12 / 18 °C | `Vermogenscurve verwarmen punt 1 buitentemperatuur` bis `punt 5` | Außentemperatur des Punkts. Die Reihenfolge spielt keine Rolle: OpenAmber sortiert die Punkte nach Temperatur. |
| **Max. Frequenz** (Punkt 1 bis 5) | 20 bis 90 Hz (Schritt 1) | 90 Hz | `Vermogenscurve verwarmen punt 1 max frequentie` bis `punt 5` | Höchste Kompressorfrequenz bei dieser Außentemperatur. |

::: tip Namen der Home-Assistant-Entitäten
Die Entitäten behalten in Home Assistant ihre niederländischen Namen: *buitentemperatuur* ist Außentemperatur, *max frequentie* ist max. Frequenz, *verwarmen* / *koelen* / *tapwater* ist Heizen / Kühlen / Warmwasser.
:::

## So wirkt die Grenze

- **Von Hz zur Kompressorstufe:** Der Kompressor läuft in 10 Stufen mit festen Frequenzen: 20, 28, 36, 43, 55, 63, 72, 79, 85 und 90 Hz (die Tabelle, die OpenAmber in die Außeneinheit schreibt). Die Grenze ist die höchste Stufe, die innerhalb der Kurve bleibt. Ein Kurvenwert von 50 Hz ergibt also Stufe 4 (43 Hz).
- **PID-Bereich:** Der PID-Regler verteilt seine Anforderung auf Stufe 1 bis zur Grenze, sodass der Kompressor auch bei einer niedrigen Grenze fein moduliert.
- **Hysterese:** Die Kurve folgt der Außentemperatur erst nach 1 °C Änderung, damit die Grenze nicht hin und her springt.
- **Andere Grenzen gehen vor:** die [feste Grenze](#feste-grenze) je Außentemperatur, der [Flüstermodus](../einstellungen-allgemein/fluestermodus.html) und der Heißgasbegrenzer können den Kompressor weiter begrenzen.
- **Abtauen und EEBUS:** die Erholung nach dem Abtauen und die Leistungsschätzung für EEBUS verwenden dieselbe Grenze.

::: tip Beispiel
Für ein gut gedämmtes Haus mit Fußbodenheizung: -10 °C 90 Hz, 0 °C 79 Hz, 7 °C 63 Hz, 12 °C 43 Hz, 18 °C 36 Hz (die Kurve im Bildschirmfoto). Bei 3,5 °C liegt die Grenze dann bei 71 Hz, also Stufe 6 (63 Hz).
:::

Hz ist nicht kW: Bei gleicher Frequenz nimmt der Kompressor mehr Leistung auf, je höher die Vorlauftemperatur ist. Die Leistung je Modell steht unter [Leistung und Effizienz](../leistung-und-effizienz.html).

## Feste Grenze

Mit der Kurve kann der Kompressor nicht schneller laufen als die feste Grenze je Außentemperatur. Diese Grenze ist dieselbe wie in der Originalsoftware und nicht einstellbar. Gibst du einen höheren Wert ein, gilt die feste Grenze. Warmwasser verwendet dieselbe Tabelle wie Heizen.

| Außentemperatur | Feste Grenze |
| :-- | :-- |
| -25 bis 12 °C | 90 Hz |
| 12 bis 20 °C | 74 Hz |
| 20 bis 24 °C | 55 Hz |
| 24 bis 28 °C | 43 Hz |
| 28 bis 46 °C | 36 Hz |

Außerhalb dieses Bereichs läuft der Kompressor auf der niedrigsten Stufe. Um jeden Übergang liegt eine Toleranz von 1 bis 2 °C, damit die Grenze nicht hin und her springt.
