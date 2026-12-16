---
title: Abtauen
---

# Abtauen

Am Display: **Einstellungen › Erweitert › Abtauen**

<div class="screen-grid">

![Einstellungen › Erweitert › Abtauen (Abtausteuerung: OpenAmber)](/images/instellingen/de/advanced_defrost_oa.jpg)
![Einstellungen › Erweitert › Abtauen (Abtausteuerung: Außeneinheit)](/images/instellingen/de/advanced_defrost.jpg)

</div>

Am Display stehen die Abtaueinstellungen unter **Erweitert > Abtauen**, verteilt auf fünf Kacheln. Welche du siehst, hängt von der **Abtausteuerung** ab:

| Kachel | Inhalt | Sichtbar |
| :-- | :-- | :-- |
| **Allgemein** | Abtausteuerung; bei OpenAmber auch das minimale Intervall und die Quelle der Außenfeuchte | immer |
| **Luftfeuchte** | Schwelle und Tp-Grenze des Eiszählers, aktuelle Feuchte und Eiszähler | bei OpenAmber |
| **Starttemperaturen Einheit** | Die Starttemperaturen der Außeneinheit selbst | bei Außeneinheit |
| **Abtauende** | Stopptemperatur und maximale Abtaudauer der Außeneinheit | bei Außeneinheit |
| **Status** | Laufzeit und Intervall seit dem letzten Abtauen, Eiszähler, letzter Auslöser und Abtaudauer, dazu eine Taste zum Erzwingen eines Abtauzyklus | bei OpenAmber |

Wie das OpenAmber-Abtauen funktioniert und wann ein Feuchtesensor hilft, steht unter [Abtauen (Defrost)](../abtauen.html).

## OpenAmber-Abtauen

<div class="screen-grid">

![Einstellungen › Erweitert › Abtauen › Allgemein (OpenAmber)](/images/instellingen/de/advanced_defrost_general_oa.jpg)
![Einstellungen › Erweitert › Abtauen › Luftfeuchte](/images/instellingen/de/advanced_defrost_vocht.jpg)
![Einstellungen › Erweitert › Abtauen › Status](/images/instellingen/de/advanced_defrost_status.jpg)

</div>

::: tip Verfügbarkeit
Das OpenAmber-Abtauen und die Kacheln Luftfeuchte und Status sind in der **Beta**-Firmware enthalten, über den [Beta-Kanal](../installation/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 fehlen sie noch.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtausteuerung** | Außeneinheit / OpenAmber | Außeneinheit | `Defrost controle` | Wer den Abtauzeitpunkt bestimmt. Mit `Außeneinheit` (Werkseinstellung) macht das die Außeneinheit mit ihrer eigenen Logik, wie bisher. Mit `OpenAmber` entscheidet OpenAmber selbst und fordert die Außeneinheit zum Abtauen auf. Eine Änderung muss am Display bestätigt werden. OpenAmber setzt Register 3274 bei jeder Änderung und nach jedem Neustart neu. In Home Assistant heißen die Optionen `Buitenunit` und `OpenAmber`. |
| **Minimales Intervall** | 30 bis 120 min (Schritt 5) | 35 min | `Defrost minimaal interval` | Nur bei OpenAmber: Kompressorlaufzeit, mit der das adaptive Intervall beginnt, und minimale Laufzeit zwischen zwei Abtauzyklen. |
| **Quelle Außenfeuchte** | Keine / BLE 1 / BLE 2 / BLE 3 / Extern | Keine | `Luchtvochtigheid buiten bron` | Nur bei OpenAmber: Quelle der Außenluftfeuchte für den Eiszähler. Ein gekoppelter Bluetooth-Sensor oder `Extern` für einen Wert aus Home Assistant. Steht in der Kachel **Allgemein**. Nur auf den Bildschirm-Boards. |
| **Außenfeuchte extern** | 0 bis 100 % (Schritt 1) | leer | `Luchtvochtigheid buiten extern` | Der Wert für die Quelle `Extern`. Fülle ihn aus Home Assistant mit einer Automatisierung, siehe [Sensor aus Home Assistant](../abtauen.html#sensor-aus-home-assistant). Wird nicht gespeichert: Nach einem Neustart leer, bis Home Assistant einen neuen Wert sendet. |
| **Schwelle Eiszähler** | 0 bis 300 Pa·h (Schritt 5) | 90 Pa·h | `Defrost drempel ijsteller` | Nur mit gültiger Feuchte: Bei diesem aufsummierten Eiszuwachs startet ein Abtauzyklus; 0 schaltet den Eiszähler aus. OpenAmber passt die Schwelle nach kurzen oder langen Abtauzyklen selbst an (zwischen −30 und +60 Pa·h um diesen Wert); der Sensor *Defrost drempel ijsteller actueel* zeigt die aktuell gültige Schwelle. |
| **Tp-Grenze Eiszähler** | -3,0 bis 0,0 °C (Schritt 0,5) | -1,0 °C | `Defrost ijsteller grens Tp` | Der Eiszähler zählt nur, solange die Verdampfertemperatur Tp unter dieser Grenze liegt. Tp wird an der kältesten Stelle des Verdampfers gemessen; knapp unter 0 °C ist ein großer Teil der Lamellen noch über dem Gefrierpunkt, und Kondensat läuft als Wasser ab. Niedriger = nur kältere Verdampfer zählen. |

In der Kachel **Status** kannst du einen Abtauzyklus erzwingen. Das geht nur im Heizbetrieb bei laufendem Kompressor und nicht innerhalb von 30 Minuten Laufzeit nach dem vorigen Abtauen. Reagiert die Außeneinheit nicht auf ein angefordertes Abtauen, stoppt die Regelung mit der Störung **TO10 - Zeitüberschreitung Abtaustart**; sie bleibt stehen, bis du die Störung zurücksetzt.

## Abtauen durch die Außeneinheit

<div class="screen-grid">

![Einstellungen › Erweitert › Abtauen › Allgemein (Außeneinheit)](/images/instellingen/de/advanced_defrost_general.jpg)
![Einstellungen › Erweitert › Abtauen › Starttemperaturen Einheit](/images/instellingen/de/advanced_defrost_start_temps.jpg)
![Einstellungen › Erweitert › Abtauen › Abtauende](/images/instellingen/de/advanced_defrost_end.jpg)

</div>

Diese Werte nutzt die Außeneinheit, wenn sie selbst den Abtauzeitpunkt bestimmt (Abtausteuerung = `Außeneinheit`). Sie werden direkt in die Holding-Register der Außeneinheit geschrieben.

::: warning Experimentell und nicht dauerhaft
Änderungen werden in der Außeneinheit nicht gespeichert: Nach einer Stromunterbrechung der Außeneinheit gelten wieder die Standardwerte. Die Entitäten sind in Home Assistant standardmäßig deaktiviert (`disabled_by_default`). Aktiviere sie unter **Einstellungen → Entitäten** (deaktivierte Entitäten anzeigen), um sie zu nutzen.
:::

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtau-Starttemperatur 1** | -15 bis 5 °C (Schritt 1) | -3 °C *(27 roh)* | `EEPROM defrost starttemperatuur` | Verdampfertemperatur, unter der die Außeneinheit bei einer Außentemperatur ab 3 °C abtaut (Register 3276, Rohwert = T + 30). |
| **Abtau-Starttemperatur 2** | -15 bis 0 °C (Schritt 1) | -3 °C *(27 roh)* | `EEPROM defrost starttemperatuur 2` | Dasselbe bei einer Außentemperatur von -3 bis 3 °C (Register 3336). |
| **Abtau-Starttemperatur 3** | -15 bis 0 °C (Schritt 1) | -5 °C *(25 roh)* | `EEPROM defrost starttemperatuur 3` | Dasselbe bei einer Außentemperatur von -10 bis -3 °C (Register 3337). |
| **Abtau-Starttemperatur 4** | -15 bis 0 °C (Schritt 1) | -12 °C *(18 roh)* | `EEPROM defrost starttemperatuur 4` | Dasselbe bei einer Außentemperatur unter -10 °C (Register 3338). |
| **Abtau-Endtemperatur** | 0 bis 25 °C (Schritt 1) | 17 °C *(47 roh)* | `EEPROM defrost stoptemperatuur` | Temperatur des Außenwärmetauschers, bei der der Abtauzyklus als beendet gilt und das Vierwegeventil zurück auf Heizen schaltet (Register 3277, Rohwert = T + 30). |
| **Maximale Abtaudauer** | 1 bis 30 min (Schritt 1) | 8 min | `EEPROM maximale ontdooitijd` | Maximale Dauer eines Abtauzyklus (Register 3278). |
