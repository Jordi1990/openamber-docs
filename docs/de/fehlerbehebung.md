---
title: Probleme & FAQ
---

# Probleme & FAQ

## Fehlercodes und Warnungen

Aktive Störungen und Warnungen stehen am Display unter **Service > Störungen** und **Service > Warnungen** sowie in Home Assistant als Sensoren. Die Codes der Außeneinheit (P, F und E) sind dieselben wie in der Anleitung der Amber; die TO-Codes kommen von OpenAmber selbst.

Jede Meldung hat eine eigene Karte mit Code, Name und Erklärung. Die Leiste darüber zählt die aktiven Meldungen. Im Servicemenü wird das Symbol von **Störungen** rot und das von **Warnungen** orange, solange etwas aktiv ist.

<div class="screen-grid">

![Störungen mit einer TO-Störung](/images/instellingen/de/service_errors.jpg)
![Warnungen](/images/instellingen/de/service_warnings.jpg)

</div>

### Eine Störung zurücksetzen

Eine TO-Störung stoppt die Regelung und bleibt stehen, bis du sie zurücksetzt, auch wenn die Ursache weg ist. Behebe zuerst die Ursache und setze die Störung dann mit der Taste **Zurücksetzen** bei den Störungen am Display zurück oder mit dem Schalter *Reset systeem timeout fouten* in Home Assistant.

## Fehlercodes von OpenAmber

| Code | Meldung | Erklärung |
| :-- | :-- | :-- |
| **TO01** | Zeitüberschreitung Pumpenstart | Die Pumpe ist nicht in der erwarteten Zeit angelaufen. Prüfe Pumpenansteuerung, Relais, Betriebszustand und den Durchfluss (Strömungsschalter), denn diese Zeitüberschreitung beruht auf der Durchflusserkennung. |
| **TO02** | Zeitüberschreitung Kompressorstart | Der Kompressor ist nicht in der erwarteten Zeit angelaufen. Prüfe Freigaben, Schutzeinrichtungen und Startbedingungen. |
| **TO03** | Zeitüberschreitung Pumpenstopp | Die Pumpe hat nicht in der erwarteten Zeit gestoppt. Prüfe Relaisstatus, Steuerlogik und den Durchfluss (Strömungsschalter), denn diese Zeitüberschreitung beruht auf der Durchflusserkennung. |
| **TO04** | Statusfehler 3-Wege-Ventil | Das 3-Wege-Ventil steht nicht in der erwarteten Stellung (Relaisrückmeldung fehlt oder Temperaturabweichung überschritten). Prüfe Ventilansteuerung, Verdrahtung und Ventilmotor. |
| **TO05** | Zeitüberschreitung Modbus-Verbindung | Die Modbus-Kommunikation mit der Innen- oder Außeneinheit ließ sich nicht in der erwarteten Zeit wiederherstellen. Prüfe Verkabelung, Stromversorgung und Modbus-Einstellungen. |
| **TO06** | Inneneinheit Failsafe / Neustart | Die Inneneinheit ist im Failsafe oder wurde neu gestartet. Ein oder mehrere Ausgangsregister (1099-1113) weichen vom erwarteten Zustand ab. Die Regelung ist gestoppt. |
| **TO07** | Kompressor unerwartet gestoppt | Die Außeneinheit hat den Kompressor selbst gestoppt, während OpenAmber ihn laufen ließ. Die Regelung ist gestoppt. Prüfe Schutzeinrichtungen, Stromversorgung und die Modbus-Verbindung zur Außeneinheit und setze danach den Fehler zurück. |
| **TO08** | Temperaturdifferenz Tuo-Tui zu groß | Die Temperaturdifferenz über den Plattenwärmetauscher (Tuo-Tui) lag 60 Sekunden über der Grenze (15 °C beim Heizen und bei Warmwasser, 8 °C beim Kühlen). Die Regelung ist gestoppt. Prüfe den Durchfluss (Pumpe, Filter, Luft, Hähne) und setze danach den Fehler zurück. |
| **TO09** | Kein Durchfluss bei laufendem Kompressor | Der Strömungsschalter meldete keinen Durchfluss, während der Kompressor lief, länger als die eingestellte Verzögerung. Die Regelung ist gestoppt. Prüfe Pumpe P0, Filter, Luft und den Strömungsschalter und setze danach den Fehler zurück. |
| **TO10** | Zeitüberschreitung Abtaustart | Die Außeneinheit hat innerhalb von 120 Sekunden nach der Anforderung durch OpenAmber kein Abtauen gestartet. Die Regelung ist gestoppt. Prüfe die Modbus-Verbindung zur Außeneinheit oder stelle die Abtausteuerung auf Außeneinheit und setze danach den Fehler zurück. |
| **TO11** | Vorlauftemperatur Zone zu hoch | Die Vorlauftemperatur von Zone 1 oder Zone 2 lag beim Heizen 60 Sekunden über der eingestellten maximalen Vorlauftemperatur dieser Zone. Die Regelung ist gestoppt, um zum Beispiel die Fußbodenheizung zu schützen. Prüfe die Heizkurve oder den Sollwert, den Mischer und die Einstellungen Maximale Vorlauftemperatur Zone 1/2 und setze danach den Fehler zurück. |

## Codes der Außeneinheit und Warnungen

### Warnungen (B)

| Code | Meldung | Erklärung |
| :-- | :-- | :-- |
| **B01** | Kein Messwert vom BLE-Raumfühler | Der gewählte BLE-Raumfühler hat seit 10 Minuten keinen Messwert gesendet. Prüfe Batterie und Reichweite des Fühlers. |

### Schutzfunktionen der Außeneinheit (P)

| Code | Meldung | Erklärung |
| :-- | :-- | :-- |
| **P01** | Betriebsstrom Wärmepumpe | Beim ersten Mal setzt die Wärmepumpe den Normalbetrieb nach 5 Minuten automatisch fort. |
| **P02** | Betriebsstrom Wärmepumpe | Beim ersten Mal setzt die Wärmepumpe den Normalbetrieb nach 5 Minuten automatisch fort. Tritt dieselbe Störung innerhalb einer bestimmten Zeit dreimal auf, wird die Wärmepumpe gesperrt und muss neu gestartet werden. |
| **P03** | Störung Kompressorstart | Die Wärmepumpe ist durch eine Störung beim Kompressorstart gesperrt. |
| **P05** | Störung Kompressor - Hochdruckschutz | Liegt der Hochdruck über 32 bar, wird der Kompressor abgeschaltet. |
| **P06** | Störung Kompressor - geringer Druckunterschied | Die Kompressorfrequenz wird begrenzt. Dadurch sinkt der Druck und der Normalbetrieb wird fortgesetzt. |
| **P07** | Kompressor-Vorheizung | Der Kompressor wird zum Starten vorgeheizt. Es dauert höchstens 30 Minuten, bis er Betriebstemperatur hat. Danach verschwindet diese Meldung von selbst und der Kompressor startet. |
| **P08** | Störung Hochdrucksensor | Störung Hochdrucksensor. |
| **P09** | Störung Fühler Verdampfer/Verflüssiger Außenteil | Störung Fühler Verdampfer/Verflüssiger Außenteil. |
| **P10** | Versorgungsspannung zu hoch oder zu niedrig | Versorgungsspannung zu hoch oder zu niedrig. |
| **P11** | Kompressor durch Außentemperatur gesperrt | Die Außeneinheit lässt den Kompressor bei dieser Außentemperatur (Ta) nicht laufen. Beim Heizen geschieht das unter etwa -25°C und über 46°C. Der Kompressor startet wieder, sobald Ta im Arbeitsbereich liegt. |
| **P13** | Störung Kompressor - geringer Druckunterschied | Die Kompressordrehzahl wird gesenkt. Tritt dieselbe Störung innerhalb einer bestimmten Zeit dreimal auf, wird die Wärmepumpe gesperrt und muss neu gestartet werden. |

### Fühlerstörungen der Außeneinheit (F)

| Code | Meldung | Erklärung |
| :-- | :-- | :-- |
| **F01** | Störung Außentemperaturfühler | Störung Außentemperaturfühler. |
| **F02** | Störung Fühler Verdampfer/Verflüssiger Außenteil | Störung Fühler Verdampfer/Verflüssiger Außenteil. |
| **F03** | Störung Heißgas-Temperaturfühler | Störung Heißgas-Temperaturfühler. |
| **F04** | Störung Sauggas-Temperaturfühler | Störung Sauggas-Temperaturfühler. |
| **F05** | Störung Saugdrucksensor | Störung Saugdrucksensor. |
| **F06** | Störung Hochdrucksensor | Störung Hochdrucksensor. |
| **F07** | Störung Hochdruckschutz | Störung Hochdruckschutz. |
| **F09** | Störung DC-Lüftermotor | Störung DC-Lüftermotor. |
| **F10** | Störung DC-Lüftermotor | Störung DC-Lüftermotor. |
| **F13** | Störung Raumtemperaturfühler | Störung Raumtemperaturfühler. |
| **F14** | Störung Warmwasserfühler | Störung Warmwasserfühler. |
| **F15** | Störung Vorlauffühler | Störung Vorlauffühler. |
| **F16** | Störung Vorlauffühler Tuo | Störung Vorlauffühler Tuo. |
| **F17** | Störung Rücklauffühler Tui | Störung Rücklauffühler Tui. |
| **F18** | Störung Verflüssigerfühler Tup | Störung Verflüssigerfühler Tup. |
| **F21** | Störung Vorlauffühler Zone 1 | Störung Vorlauffühler Zone 1. |
| **F22** | Störung Vorlauffühler Zone 2 | Störung Vorlauffühler Zone 2. |

### Kommunikation und Versorgung (E)

| Code | Meldung | Erklärung |
| :-- | :-- | :-- |
| **E01** | Kommunikationsstörung | Kommunikationsstörung zwischen Platinen und/oder Bedienteil. |
| **E02** | Kommunikationsstörung | Es gibt eine Kommunikationsstörung zwischen den beiden Platinen der Wärmepumpe. |
| **E03** | Versorgungsspannung | Die Versorgungsspannung ist nicht in Ordnung. |
| **E04** | Überlastung Versorgungsspannung | Die Versorgungsspannung ist überlastet. |
| **E05** | Problem Inverterplatine | Es gibt ein Problem mit der Inverterplatine. |
| **E06** | Versorgungsspannung VDC-Modul | Die Versorgungsspannung im VDC-Modul (24-Volt-Wandler) ist zu hoch oder zu niedrig. |
| **E07** | Versorgungsspannung zu hoch oder zu niedrig | Versorgungsspannung zu hoch oder zu niedrig. |
| **E08** | EEPROM-Störung Wärmepumpe | EEPROM-Störung Wärmepumpe. |

## Häufige Fragen

### Die Platine verbindet sich nicht mit dem WLAN

Wähle das Netzwerk am Display erneut unter **Einstellungen > Verbindung > WLAN**. Ohne Bildschirm: Verbinde dich mit dem Netzwerk **OpenAmber** (Passwort `openamber`) und wähle dort dein eigenes Netzwerk, oder öffne `http://192.168.4.1`. Hängt die Platine weit vom Router entfernt, prüfe die Signalstärke auf derselben Seite; ein schwaches Signal kann auch ein Update über das Display scheitern lassen.

### TO05: keine Verbindung zur Innen- oder Außeneinheit

Prüfe die Modbus-Leitungen: A an A und B an B, nicht vertauscht und fest in der Klemme. Beim Waveshare 5 Zoll muss der RS485-Abschlusswiderstand (DIP-Schalter) eingeschaltet sein. Siehe [Hardware anschließen](./installation/hardware-anschliessen.html).

### Der Kompressor startet nicht und es steht P07 da

Das ist keine Störung: Die Außeneinheit heizt den Kompressor nach langem Stillstand bei Kälte vor. Das dauert höchstens 30 Minuten; danach startet der Kompressor von selbst.

### Ich möchte zurück zur stabilen Version

Stelle den **Update-Kanal** auf `Stabil`. Das Display bietet dann **Stabile installieren** an. Siehe [Updates und Update-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal).

### Meine Frage ist nicht dabei

Suche oder stelle deine Frage in den [Issues auf GitHub](https://github.com/Jordi1990/openamber/issues). Siehe auch [Mitwirken & Support](./mitwirken.html).
