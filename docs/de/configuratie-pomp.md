---
title: Pumpe
---

# Pumpe

Die Pumpeneinstellungen steuern die primäre Umwälzpumpe (P0) und die optionalen Pumpen P1 und P2. Du kannst feste Drehzahlen einstellen, periodische Spülzyklen feinjustieren, eine dynamische PWM-Modulation anhand des Delta-T einschalten und den zweistufigen Frostschutz konfigurieren.

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

## Kategorie: Allgemein

![Pumpe allgemein](/images/instellingen-pomp-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P1 vorhanden** | Ein / Aus | Aus | `Pomp P1 aanwezig` | Aktiviert die Ansteuerung einer zweiten Umwälzpumpe (P1). Nur einschalten, wenn die Pumpe an der dafür vorgesehenen Klemmleiste angeschlossen ist. |
| **Pumpe P2 vorhanden** | Ein / Aus | Aus | `Pomp P2 aanwezig` | Aktiviert die Ansteuerung einer Umwälzpumpe für Zone 2 (P2). P2 läuft nur bei Wärmeanforderung von Zone 2 und beim Frostschutz, wenn die Hauptpumpe läuft. Beim Kühlen und beim [Entlüften](./onderhoud.html#entluften) des Warmwasserkreises bleibt P2 aus. Schaltest du den Schalter aus, geht auch das Relais aus. Verfügbar in der Beta ([Beta-Kanal](./installatie/firmware-flashen.html#updates-und-update-kanal)). |
| **Pumpenintervall (min)** | 5 bis 60 min (Schritt 1) | 15 min | `Pomp interval (minuten)` | Wartezeit zwischen periodischen Spülvorgängen bei Heiz- oder Kühlanforderung, um stehendes Wasser für eine zuverlässige Temperaturmessung zu bewegen. |
| **Pumpdauer (min)** | 2 bis 10 min (Schritt 1) | 2 min | `Pomp duur (minuten)` | Laufzeit der Pumpe bei jedem periodischen Spülvorgang. So kurz wie möglich, um Strom zu sparen, aber lang genug für eine stabile Temperaturmessung. |

Die Verzögerung der Durchflussüberwachung (*Flow switch uitvalvertraging*) steht unter [Erweitert > Pumpe](./configuratie-geavanceerd.html#kategorie-pumpe).

---

## Kategorie: Drehzahl

Feste Drehzahlen der Umwälzpumpe je Betriebsart (wenn die dynamische PWM-Regelung aus ist).

![Pumpendrehzahl](/images/instellingen-pomp-snelheid.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpendrehzahl Heizen** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid verwarmen` | Feste Pumpendrehzahl im Heizbetrieb. Suche einen Kompromiss zwischen ausreichendem Durchfluss über den Wärmetauscher und geringem Stromverbrauch und Strömungsgeräusch. |
| **Pumpendrehzahl Kühlen** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid koelen` | Feste Pumpendrehzahl im aktiven Kühlbetrieb. |
| **Pumpendrehzahl Warmwasser** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid tapwater` | Pumpendrehzahl während der Warmwasserladung. Eine hohe Drehzahl fördert die schnelle Wärmeübertragung in der Speicherwendel. |

---

## Kategorie: Dynamisches PWM P0

Die dynamische PWM-Modulation passt die Drehzahl der Umwälzpumpe P0 laufend über einen PID-Regler an, um eine konstante Temperaturdifferenz (Delta-T) zwischen Vor- und Rücklauf zu halten.

![Pumpe dynamisches PWM P0](/images/instellingen-pomp-dynamisch-1.jpg)
![Pumpe dynamisches PWM P0](/images/instellingen-pomp-dynamisch-2.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P0 dynamisches PWM (Heizen)** | Ein / Aus | Aus | `Pomp P0 PID regeling` | Schaltet die automatische PID-Drehzahlregelung von Pumpe P0 beim Heizen ein. |
| **Gewünschtes Delta-T** | 2,0 bis 10,0 °C (Schritt 0,1) | 3,0 °C | `Pomp P0 PID gewenste delta-T` | Gewünschte Temperaturdifferenz zwischen Vor- und Rücklauf (Tuo - Tui) beim Heizen (typisch 3,0 bis 5,0 °C bei Fußbodenheizung). |
| **Minimale Pumpendrehzahl** | 20 bis 100 % (Schritt 1) | 70 % | `Pomp P0 PID minimum PWM` | Untergrenze des PWM-Signals zur Pumpe, damit der Mindestdurchfluss der Außeneinheit immer erreicht wird. |
| **Maximale Pumpendrehzahl** | 20 bis 100 % (Schritt 1) | 100 % | `Pomp P0 PID maximum PWM` | Obergrenze der Pumpe bei dynamischer Modulation. |
| **Pumpendrehzahl Abtauen** | 20 bis 100 % (Schritt 1) | 100 % | `Pomp P0 PID defrost PWM` | Pumpendrehzahl während eines aktiven Abtauzyklus. **Wichtig:** immer auf 100 % lassen, um möglichst viel Wärme aus der Heizungsanlage zum Verdampfer zu bringen. |
| **PID P (Kp)** | 0,00 bis 1,00 (Schritt 0,01) | 0,12 | `Pomp P0 PID Kp` | Proportionalverstärkung: erhöht schnell den Pumpendurchfluss bei steigendem Delta-T. |
| **PID I (Ki)** | 0,0000 bis 0,0100 (Schritt 0,0001) | 0,0015 | `Pomp P0 PID Ki` | Integralanteil: beseitigt bleibende kleine Delta-T-Abweichungen, ohne dass die Pumpe pendelt. |
| **PID D (Kd)** | 0,00 bis 2,00 (Schritt 0,01) | 0,00 | `Pomp P0 PID Kd` | Differentialdämpfung: stabilisiert bei plötzlichen Durchfluss- oder Temperaturschwankungen. |

---

## Kategorie: Frostschutz

Der zweistufige Frostschutz schützt die Außenleitungen und den Wärmetauscher bei kaltem Wetter vor dem Einfrieren.

![Frostschutz](/images/instellingen-pomp-vorstbescherming.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Außentemperatur Stufe 1** | 0,0 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Außentemperatur (Ta), unter der die Umwälzpumpe periodisch startet, um stehendes Wasser in den Außenleitungen in Bewegung zu halten. |
| **Außentemperatur Stufe 2** | 0,0 bis 10,0 °C (Schritt 0,1) | 4,0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Außentemperatur für Stufe 2 des Frostschutzes (intensiverer Pumpenzyklus oder elektrische Unterstützung). |
| **Wassertemperatur Stufe 2** | 0,0 bis 10,0 °C (Schritt 0,1) | 7,0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Rücklauftemperatur (Tui), unter der Stufe 2 sofort eingreift, damit der Plattenwärmetauscher nicht einfriert. |
