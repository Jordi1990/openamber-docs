---
title: Erweitert
---

# Erweitert

Die erweiterte Einstellungsseite enthält Parameter zur Feinabstimmung der PID-Regler (Kompressor, Pumpe und Mischer), der Bodenwannenheizung, des Abtauzyklus, des Kompressors, des Lüfters der Außeneinheit und der Durchflussüberwachung.

::: tip Sichtbarkeit
Diese Seite und ihre Reiter erscheinen, sobald **Erweiterte Einstellungen** auf der [Seite Allgemein](./einstellungen-allgemein.html) eingeschaltet ist.
:::

::: warning Vorsicht bei PID- und Abtauänderungen
Die Werkseinstellungen wurden sorgfältig für typische niederländische Häuser mit Fußbodenheizung gewählt. Ändere PID-Parameter und Abtauregister nur, wenn du dich mit Regelungstechnik auskennst. Passe Werte immer in sehr kleinen Schritten an.
:::

## Kategorie: PID-Regelung Heizen

Der PID-Regler für das Heizen steuert Leistung und Drehzahl des Kompressors anhand der Differenz zwischen Ist-Wassertemperatur und berechnetem Vorlaufsollwert.

![Heizen PID](/images/instellingen-geavanceerd-pid-1.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizen PID P (Kp)** | 0,00 bis 3,00 (Schritt 0,01) | 0,60 | `PID verwarmen Kp` | Proportionalverstärkung: wie stark der Kompressor bei einer Temperaturabweichung hochfährt. Ein höherer Wert reagiert schneller auf Abkühlung, erhöht aber das Risiko von Überschwingen und Takten; ein niedrigerer ist ruhiger, aber träger. |
| **Heizen PID I (Ki)** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0020 | `PID verwarmen Ki` | Integralanteil: beseitigt bleibende kleine Abweichungen zwischen Ist-Temperatur und Sollwert. Ein niedriger Wert passt am besten zur trägen Reaktion einer Fußbodenheizung. |
| **Heizen PID D (Kd)** | 0,00 bis 25,00 (Schritt 0,01) | 0,70 | `PID verwarmen Kd` | Differentialanteil: dämpft schnelle Temperaturschwankungen und verhindert Überschwingen bei schneller Annäherung an die Zieltemperatur. |
| **Heizen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID verwarmen deadband` | Neutrale Zone um den Sollwert, in der das PID-Ausgangssignal konstant bleibt. Verhindert, dass der Kompressor bei minimalen Schwankungen ständig die Frequenz wechselt. |

---

## Kategorie: PID-Regelung Kühlen

Der PID-Regler für das Kühlen steuert den Kompressor, wenn die Anlage im Kühlmodus ist.

![Kühlen PID](/images/instellingen-geavanceerd-pid-2.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlen PID P (Kp)** | 0,00 bis 3,00 (Schritt 0,01) | 0,60 | `PID koelen Kp` | Proportionalanteil der Kühlregelung. Bestimmt, wie stark die Regelung auf eine steigende Wassertemperatur reagiert. |
| **Kühlen PID I (Ki)** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0020 | `PID koelen Ki` | Integralanteil zum Ausgleich bleibender Abweichungen der Kühltemperatur. |
| **Kühlen PID D (Kd)** | 0,00 bis 25,00 (Schritt 0,01) | 0,70 | `PID koelen Kd` | Differentialanteil für Stabilität um den Kühlsollwert. |
| **Kühlen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID koelen deadband` | Totband um den Kühlsollwert, in dem der Kompressor mit stabiler Leistung weiterläuft. |

---

## Kategorie: PID-Totband

Übersicht und schnelle Einstellung der neutralen Zonen um den Sollwert für Heizen und Kühlen.

![PID-Totband](/images/instellingen-geavanceerd-pid-3.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID verwarmen deadband` | Neutrales Band um den Heizsollwert. |
| **Kühlen PID-Totband (+/-)** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `PID koelen deadband` | Neutrales Band um den Kühlsollwert. |

---

## Kategorie: PID-Regelung Pumpe P0

Regelt die automatische Drehzahlmodulation der primären Umwälzpumpe (P0) anhand des Delta-T über die Wärmepumpe.

![Pumpe P0 PID](/images/instellingen-geavanceerd-pid-4.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpe P0 PID P (Kp)** | 0,00 bis 1,00 (Schritt 0,01) | 0,12 | `Pomp P0 PID Kp` | Proportionalverstärkung: erhöht den Pumpendurchfluss schnell, wenn das Delta-T (Tuo - Tui) über den Zielwert steigt. |
| **Pumpe P0 PID I (Ki)** | 0,0000 bis 0,0100 (Schritt 0,0001) | 0,0015 | `Pomp P0 PID Ki` | Integralanteil: sorgt für eine sehr ruhige Anpassung an die Trägheit des Rohrnetzes, ohne dass die Pumpe pendelt. |
| **Pumpe P0 PID D (Kd)** | 0,00 bis 2,00 (Schritt 0,01) | 0,00 | `Pomp P0 PID Kd` | Differentialdämpfung bei abrupten Druck- oder Durchflussänderungen. |

---

## Kategorie: PID Mischer

Stellt die PID-Regler der Mischer von Zone 1 und Zone 2 ein (nur sichtbar, wenn der [Mischer vorhanden](./einstellungen-allgemein.html#kategorie-mischer) ist). Der Regler fährt den Mischer auf die Heizkurve dieser Zone.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Mischer Zone 1 PID Kp** | 0,00 bis 5,00 (Schritt 0,01) | 1,00 | `Mengventiel zone 1 PID Kp` | Proportionalverstärkung: wie stark der Mischer auf eine Abweichung der Zonen-Vorlauftemperatur reagiert. |
| **Mischer Zone 1 PID Ki** | 0,0000 bis 0,0500 (Schritt 0,0001) | 0,0050 | `Mengventiel zone 1 PID Ki` | Integralanteil: beseitigt eine bleibende kleine Abweichung. |
| **Mischer Zone 1 PID Kd** | 0,00 bis 25,00 (Schritt 0,01) | 0,00 | `Mengventiel zone 1 PID Kd` | Differentialanteil: dämpft schnelle Änderungen. |
| **Mischer Zone 1 PID-Totband** | 0,0 bis 5,0 °C (Schritt 0,1) | 1,0 °C | `Mengventiel zone 1 PID deadband` | Innerhalb dieses Abstands zum Sollwert bleibt der Mischer stehen. |

Für Zone 2 gibt es dieselben vier Einstellungen, mit Zone 2 im Namen (*Mengventiel zone 2 PID Kp* usw.).

---

## Kategorie: Bodenwanne

Diese Einstellungen steuern das elektrische Heizelement in der Kondensatwanne der Außeneinheit, um Eisbildung bei Frost zu verhindern und den Kondensatablauf freizuhalten.

::: note Direkte Modbus-Kopplung
Diese Einstellungen werden direkt an die EEPROM-Holding-Register der Außeneinheit übertragen (Register 3236, 3237 und 3238).
:::

![Bodenwanne](/images/instellingen-geavanceerd-bodemplaat.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Bodenwanne** | Unbekannt / Außentemperatur / Beim Abtauen | Beim Abtauen | `Bodemplaat verwarmingsmodus` | Wann das Wannenelement einschaltet (Register 3236). Mit `Beim Abtauen` schaltet es beim Start des Abtauzyklus ein und 2 Minuten nach dessen Ende aus. Mit `Außentemperatur` schaltet es unter der eingestellten Außentemperatur ein. |
| **Starttemperatur Bodenwanne** | -10 bis 10 °C (Schritt 1) | 4 °C *(34 roh)* | – (nur am Display) | Außentemperatur, unter der das Bodenwannenelement im Außentemperaturmodus einschaltet (Register 3237, Rohwert = T + 30). |
| **Stopp-Hysterese Bodenwanne** | 1 bis 10 °C (Schritt 1) | 3 °C | – (nur am Display) | Hysterese für das Ausschalten der Bodenwannenheizung (Register 3238). Ausgeschaltet wird bei `Starttemperatur + Hysterese`. |

---

## Kategorie: Abtauen

Am Display stehen die Abtaueinstellungen unter **Erweitert > Abtauen**, verteilt auf fünf Unterreiter. Welche du siehst, hängt von der **Abtausteuerung** ab:

| Unterreiter | Inhalt | Sichtbar |
| :-- | :-- | :-- |
| **Allgemein** | Abtausteuerung; bei OpenAmber auch das minimale Intervall und die Quelle der Außenfeuchte | immer |
| **Luftfeuchte** | Schwelle und Tp-Grenze des Eiszählers, aktuelle Feuchte und Eiszähler | bei OpenAmber |
| **Starttemperaturen Einheit** | Die Starttemperaturen der Außeneinheit selbst | bei Außeneinheit |
| **Abtauende** | Stopptemperatur und maximale Abtaudauer der Außeneinheit | bei Außeneinheit |
| **Status** | Laufzeit und Intervall seit dem letzten Abtauen, Eiszähler, letzter Auslöser und Abtaudauer, dazu eine Taste zum Erzwingen eines Abtauzyklus | bei OpenAmber |

Wie das OpenAmber-Abtauen funktioniert und wann ein Feuchtesensor hilft, steht unter [Abtauen (Defrost)](./abtauen.html).

### OpenAmber-Abtauen (Unterreiter Allgemein und Luftfeuchte)

::: tip Verfügbarkeit
Das OpenAmber-Abtauen und die Unterreiter Luftfeuchte und Status sind in der **Beta**-Firmware enthalten, über den [Beta-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 fehlen sie noch.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtausteuerung** | Außeneinheit / OpenAmber | Außeneinheit | `Defrost controle` | Wer den Abtauzeitpunkt bestimmt. Mit `Außeneinheit` (Werkseinstellung) macht das die Außeneinheit mit ihrer eigenen Logik, wie bisher. Mit `OpenAmber` entscheidet OpenAmber selbst und fordert die Außeneinheit zum Abtauen auf. Eine Änderung muss am Display bestätigt werden. OpenAmber setzt Register 3274 bei jeder Änderung und nach jedem Neustart neu. In Home Assistant heißen die Optionen `Buitenunit` und `OpenAmber`. |
| **Minimales Intervall** | 30 bis 120 min (Schritt 5) | 35 min | `Defrost minimaal interval` | Nur bei OpenAmber: Kompressorlaufzeit, mit der das adaptive Intervall beginnt, und minimale Laufzeit zwischen zwei Abtauzyklen. |
| **Quelle Außenfeuchte** | Keine / BLE 1 / BLE 2 / BLE 3 / Extern | Keine | `Luchtvochtigheid buiten bron` | Nur bei OpenAmber: Quelle der Außenluftfeuchte für den Eiszähler. Ein gekoppelter Bluetooth-Sensor oder `Extern` für einen Wert aus Home Assistant. Steht im Unterreiter **Allgemein**. Nur auf den Bildschirm-Boards. |
| **Außenfeuchte extern** | 0 bis 100 % (Schritt 1) | leer | `Luchtvochtigheid buiten extern` | Der Wert für die Quelle `Extern`. Fülle ihn aus Home Assistant mit einer Automatisierung, siehe [Sensor aus Home Assistant](./abtauen.html#sensor-aus-home-assistant). Wird nicht gespeichert: Nach einem Neustart leer, bis Home Assistant einen neuen Wert sendet. |
| **Schwelle Eiszähler** | 0 bis 300 Pa·h (Schritt 5) | 90 Pa·h | `Defrost drempel ijsteller` | Nur mit gültiger Feuchte: Bei diesem aufsummierten Eiszuwachs startet ein Abtauzyklus; 0 schaltet den Eiszähler aus. OpenAmber passt die Schwelle nach kurzen oder langen Abtauzyklen selbst an (zwischen −30 und +60 Pa·h um diesen Wert); der Sensor *Defrost drempel ijsteller actueel* zeigt die aktuell gültige Schwelle. |
| **Tp-Grenze Eiszähler** | -3,0 bis 0,0 °C (Schritt 0,5) | -1,0 °C | `Defrost ijsteller grens Tp` | Der Eiszähler zählt nur, solange die Verdampfertemperatur Tp unter dieser Grenze liegt. Tp wird an der kältesten Stelle des Verdampfers gemessen; knapp unter 0 °C ist ein großer Teil der Lamellen noch über dem Gefrierpunkt, und Kondensat läuft als Wasser ab. Niedriger = nur kältere Verdampfer zählen. |

Im Unterreiter **Status** kannst du einen Abtauzyklus erzwingen. Das geht nur im Heizbetrieb bei laufendem Kompressor und nicht innerhalb von 30 Minuten Laufzeit nach dem vorigen Abtauen. Reagiert die Außeneinheit nicht auf ein angefordertes Abtauen, stoppt die Regelung mit der Störung **TO10 - Zeitüberschreitung Abtaustart**; sie bleibt stehen, bis du die Störung zurücksetzt.

### Abtauen durch die Außeneinheit (Unterreiter Starttemperaturen Einheit und Abtauende)

Diese Werte nutzt die Außeneinheit, wenn sie selbst den Abtauzeitpunkt bestimmt (Abtausteuerung = `Außeneinheit`). Sie werden direkt in die Holding-Register der Außeneinheit geschrieben.

::: warning Experimentell und nicht dauerhaft
Änderungen werden in der Außeneinheit nicht gespeichert: Nach einer Stromunterbrechung der Außeneinheit gelten wieder die Standardwerte. Die Entitäten sind in Home Assistant standardmäßig deaktiviert (`disabled_by_default`). Aktiviere sie unter **Einstellungen → Entitäten** (deaktivierte Entitäten anzeigen), um sie zu nutzen.
:::

![Abtauen](/images/instellingen-geavanceerd-defrost-1.jpg)
![Abtauen](/images/instellingen-geavanceerd-defrost-2.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtau-Starttemperatur 1** | -15 bis 5 °C (Schritt 1) | -3 °C *(27 roh)* | `EEPROM defrost starttemperatuur` | Verdampfertemperatur, unter der die Außeneinheit bei einer Außentemperatur ab 3 °C abtaut (Register 3276, Rohwert = T + 30). |
| **Abtau-Starttemperatur 2** | -15 bis 0 °C (Schritt 1) | -3 °C *(27 roh)* | `EEPROM defrost starttemperatuur 2` | Dasselbe bei einer Außentemperatur von -3 bis 3 °C (Register 3336). |
| **Abtau-Starttemperatur 3** | -15 bis 0 °C (Schritt 1) | -5 °C *(25 roh)* | `EEPROM defrost starttemperatuur 3` | Dasselbe bei einer Außentemperatur von -10 bis -3 °C (Register 3337). |
| **Abtau-Starttemperatur 4** | -15 bis 0 °C (Schritt 1) | -12 °C *(18 roh)* | `EEPROM defrost starttemperatuur 4` | Dasselbe bei einer Außentemperatur unter -10 °C (Register 3338). |
| **Abtau-Endtemperatur** | 0 bis 25 °C (Schritt 1) | 17 °C *(47 roh)* | `EEPROM defrost stoptemperatuur` | Temperatur des Außenwärmetauschers, bei der der Abtauzyklus als beendet gilt und das Vierwegeventil zurück auf Heizen schaltet (Register 3277, Rohwert = T + 30). |
| **Maximale Abtaudauer** | 1 bis 30 min (Schritt 1) | 8 min | `EEPROM maximale ontdooitijd` | Maximale Dauer eines Abtauzyklus (Register 3278). |

---

## Kategorie: Kompressor

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kompressor-Hysterese** | 0,1 bis 2,0 °C (Schritt 0,1) | 1,0 °C | `Compressor hysterese` | Solange die Regeltemperatur innerhalb dieses Abstands zum Sollwert bleibt, wird die aktuelle Kompressorstufe gehalten. Verhindert, dass der PID-Ausgang im Totband den Kompressor zwischen zwei benachbarten Leistungsstufen hin- und herschaltet. |
| **Optimierungen Außeneinheit** | Ein / Aus | Ein | `Buitenunit optimalisaties` | Schreibt beim Start die OpenAmber-Frequenztabelle in den RAM der Außeneinheit (Stufe 1 bis 10: Heizen 20/28/36/43/55/63/72/79/85/90 Hz, Kühlen 20/26/30/36/43/48/55/69/74/82 Hz) und schaltet die eigene Begrenzung der Einheit je Außentemperatur aus; OpenAmber wendet diese Begrenzung dann selbst an. Die niedrigeren Frequenzen in den unteren Stufen geben mehr Regelbereich bei schwach belasteten Anlagen. Was das für die Mindestleistung je Modell bedeutet, steht unter [Leistung und Effizienz](./leistung-und-effizienz.html). Wird bei HPS-Außeneinheiten übersprungen. |

::: tip Standard-Frequenztabelle
Ist **Optimierungen Außeneinheit** aus, bleibt die Standard-Frequenztabelle der Außeneinheit aktiv; die Hz-Werte je Leistungsstufe hängen dann von der Firmware der Außeneinheit ab. Die Leistungsstufen begrenzen immer nur das Maximum; der PID regelt darunter.
:::

---

## Kategorie: Lüfter

Mit diesen Einstellungen änderst du die Lüfterdrehzahl der Außeneinheit. Die Außeneinheit wählt die niedrigere von zwei Obergrenzen: eine nach Außentemperatur und eine nach Kompressorstufe (F1 bis F10). Am Display stehen sie unter **Erweitert > Lüfter**, verteilt auf vier Unterreiter (Heizen und Kühlen, jeweils nach Außentemperatur und nach Kompressorstufe).

::: warning Experimentell und nicht dauerhaft
Die Werte werden direkt in die Außeneinheit geschrieben (Register 3301 bis 3328), aber nicht gespeichert: Nach einer Stromunterbrechung der Außeneinheit gelten wieder die Standardwerte. In Home Assistant sind diese Entitäten standardmäßig deaktiviert.
:::

| Einstellung | Bereich | Register | Home-Assistant-Entität |
| :-- | :-- | :-- | :-- |
| **Heizen: Ta ab 17 °C** | 300 bis 900 U/min (Schritt 10) | 3301 | `EEPROM fan verwarmen Ta vanaf 17°C` |
| **Heizen: Ta 11-17 °C** | 300 bis 900 U/min (Schritt 10) | 3304 | `EEPROM fan verwarmen Ta 11-17°C` |
| **Heizen: Ta unter 11 °C oder Kompressor ab F7** | 300 bis 900 U/min (Schritt 10) | 3306 | `EEPROM fan verwarmen Ta onder 11°C of compressor vanaf F7` |
| **Heizen: Kompressor unter F4** | 300 bis 900 U/min (Schritt 10) | 3303 | `EEPROM fan verwarmen compressor onder F4` |
| **Heizen: Kompressor F4 bis F7** | 300 bis 900 U/min (Schritt 10) | 3305 | `EEPROM fan verwarmen compressor F4-F7` |
| **Kühlen: Ta unter 14 °C** | 300 bis 900 U/min (Schritt 10) | 3323 | `EEPROM fan koelen Ta onder 14°C` |
| **Kühlen: Ta 14-25 °C** | 300 bis 900 U/min (Schritt 10) | 3326 | `EEPROM fan koelen Ta 14-25°C` |
| **Kühlen: Ta ab 25 °C oder Kompressor ab F7** | 300 bis 900 U/min (Schritt 10) | 3328 | `EEPROM fan koelen Ta vanaf 25°C of compressor vanaf F7` |
| **Kühlen: Kompressor unter F4** | 300 bis 900 U/min (Schritt 10) | 3325 | `EEPROM fan koelen compressor onder F4` |
| **Kühlen: Kompressor F4 bis F7** | 300 bis 900 U/min (Schritt 10) | 3327 | `EEPROM fan koelen compressor F4-F7` |

---

## Kategorie: Pumpe

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abfallverzögerung Strömungsschalter (min)** | 0 bis 10 min (Schritt 1) | 0 min | `Flow switch uitvalvertraging (minuten)` | Wie lange der Strömungsschalter bei laufendem Kompressor keinen Durchfluss melden darf, bevor die Regelung mit der Störung **TO09 - Kein Durchfluss bei laufendem Kompressor** stoppt. |
