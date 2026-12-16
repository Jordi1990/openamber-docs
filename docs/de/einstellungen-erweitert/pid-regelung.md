---
title: PID-Regelung
---

# PID-Regelung

Am Display: **Einstellungen › Erweitert › PID-Regelung**

![Einstellungen › Erweitert › PID-Regelung](/images/instellingen/de/advanced_pid.jpg)

## Heizen

![Einstellungen › Erweitert › PID-Regelung › Heizen](/images/instellingen/de/advanced_pid_heat.jpg)

Der PID-Regler für das Heizen steuert Leistung und Drehzahl des Kompressors anhand der Differenz zwischen Ist-Wassertemperatur und berechnetem Vorlaufsollwert.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizen PID P (Kp)** | 0,00 bis 3,00 (Schritt 0,01) | 0,60 | `PID verwarmen Kp` | Proportionalverstärkung: wie stark der Kompressor bei einer Temperaturabweichung hochfährt. Ein höherer Wert reagiert schneller auf Abkühlung, erhöht aber das Risiko von Überschwingen und Takten; ein niedrigerer ist ruhiger, aber träger. |
| **Heizen PID I (Ki)** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0020 | `PID verwarmen Ki` | Integralanteil: beseitigt bleibende kleine Abweichungen zwischen Ist-Temperatur und Sollwert. Ein niedriger Wert passt am besten zur trägen Reaktion einer Fußbodenheizung. |
| **Heizen PID D (Kd)** | 0,00 bis 25,00 (Schritt 0,01) | 0,70 | `PID verwarmen Kd` | Differentialanteil: dämpft schnelle Temperaturschwankungen und verhindert Überschwingen bei schneller Annäherung an die Zieltemperatur. |
| **Heizen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID verwarmen deadband` | Neutrale Zone um den Sollwert, in der das PID-Ausgangssignal konstant bleibt. Verhindert, dass der Kompressor bei minimalen Schwankungen ständig die Frequenz wechselt. |

## Kühlen

![Einstellungen › Erweitert › PID-Regelung › Kühlen](/images/instellingen/de/advanced_pid_cool.jpg)

Der PID-Regler für das Kühlen steuert den Kompressor, wenn die Anlage im Kühlmodus ist.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlen PID P (Kp)** | 0,00 bis 3,00 (Schritt 0,01) | 0,60 | `PID koelen Kp` | Proportionalanteil der Kühlregelung. Bestimmt, wie stark die Regelung auf eine steigende Wassertemperatur reagiert. |
| **Kühlen PID I (Ki)** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0020 | `PID koelen Ki` | Integralanteil zum Ausgleich bleibender Abweichungen der Kühltemperatur. |
| **Kühlen PID D (Kd)** | 0,00 bis 25,00 (Schritt 0,01) | 0,70 | `PID koelen Kd` | Differentialanteil für Stabilität um den Kühlsollwert. |
| **Kühlen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID koelen deadband` | Totband um den Kühlsollwert, in dem der Kompressor mit stabiler Leistung weiterläuft. |

## Pumpe P0

![Einstellungen › Erweitert › PID-Regelung › Pumpe P0](/images/instellingen/de/advanced_pid_pump.jpg)

Regelt die automatische Drehzahlmodulation der primären Umwälzpumpe (P0) anhand des Delta-T über die Wärmepumpe.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P0 PID P (Kp)** | 0,00 bis 1,00 (Schritt 0,01) | 0,12 | `Pomp P0 PID Kp` | Proportionalverstärkung: erhöht den Pumpendurchfluss schnell, wenn das Delta-T (Tuo - Tui) über den Zielwert steigt. |
| **Pumpe P0 PID I (Ki)** | 0,0000 bis 0,0100 (Schritt 0,0001) | 0,0015 | `Pomp P0 PID Ki` | Integralanteil: sorgt für eine sehr ruhige Anpassung an die Trägheit des Rohrnetzes, ohne dass die Pumpe pendelt. |
| **Pumpe P0 PID D (Kd)** | 0,00 bis 2,00 (Schritt 0,01) | 0,00 | `Pomp P0 PID Kd` | Differentialdämpfung bei abrupten Druck- oder Durchflussänderungen. |

## Mischer Zone 1 und 2

<div class="screen-grid">

![Einstellungen › Erweitert › PID-Regelung › Mischer Zone 1](/images/instellingen/de/advanced_pid_mv1.jpg)
![Einstellungen › Erweitert › PID-Regelung › Mischer Zone 2](/images/instellingen/de/advanced_pid_mv2.jpg)

</div>

Stellt die PID-Regler der Mischer von Zone 1 und Zone 2 ein (nur sichtbar, wenn der [Mischer vorhanden](../einstellungen-allgemein/mischer.html) ist). Der Regler fährt den Mischer auf die Heizkurve dieser Zone.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Mischer Zone 1 PID Kp** | 0,00 bis 5,00 (Schritt 0,01) | 1,00 | `Mengventiel zone 1 PID Kp` | Proportionalverstärkung: wie stark der Mischer auf eine Abweichung der Zonen-Vorlauftemperatur reagiert. |
| **Mischer Zone 1 PID Ki** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0050 | `Mengventiel zone 1 PID Ki` | Integralanteil: beseitigt eine bleibende kleine Abweichung. |
| **Mischer Zone 1 PID Kd** | 0,00 bis 25,00 (Schritt 0,01) | 0,00 | `Mengventiel zone 1 PID Kd` | Differentialanteil: dämpft schnelle Änderungen. |
| **Mischer Zone 1 PID-Totband** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `Mengventiel zone 1 PID deadband` | Innerhalb dieses Abstands zum Sollwert bleibt der Mischer stehen. |

Für Zone 2 gibt es dieselben vier Einstellungen, mit Zone 2 im Namen (*Mengventiel zone 2 PID Kp* usw.).
