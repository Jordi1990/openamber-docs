---
title: Probleme & FAQ
---

# Probleme & FAQ

## Fehlercodes

Aktive Meldungen stehen am Display unter **Service > Störungen** und **Service > Warnungen**. Jede Meldung zeigt den Code mit einer kurzen Erklärung. In Home Assistant stehen dieselben Meldungen als einzelne binäre Sensoren in der Gruppe **Foutcodes**. Die Sammelsensoren `Error actief` und `Waarschuwing actief` gehen an, sobald eine Störung oder Warnung aktiv ist.

Die P-, F- und E-Codes kommen von der Wärmepumpe selbst: von der Außeneinheit oder von der Inneneinheit. OpenAmber liest sie über Modbus und zeigt sie an, erzeugt sie aber nicht. Nur die TO- und B-Meldungen kommen von OpenAmber selbst.

OpenAmber teilt die Meldungen in drei Arten ein:

| Art | Bedeutung |
|---|---|
| **Störung** | Die Wärmepumpe oder OpenAmber stoppt. Steht unter Störungen und schaltet `Error actief` ein. |
| **Warnung** | Die Wärmepumpe passt sich an oder wartet, arbeitet aber grundsätzlich weiter. Steht unter Warnungen und schaltet `Waarschuwing actief` ein. |
| **Status** | Gehört zum normalen Betrieb. Nur als Diagnosesensor in Home Assistant sichtbar. |

Die Namen unten sind die, die die OpenAmber-Firmware verwendet: zuerst der Text am Display, danach der Name des Sensors in Home Assistant. Die Home-Assistant-Namen sind niederländisch. Die Erklärungen beruhen auf dem Störungskapitel der Installationsanleitung der Amber von Itho Daalderop, ergänzt um den Umgang von OpenAmber mit dem jeweiligen Code. Klicke auf einen Code für die Erklärung.

::: warning Sicherheit
Arbeiten am Kältemittelkreis, am Inverter oder an der 230-V-Verdrahtung überlässt du einem zugelassenen Installateur. Bei Verdacht auf ein Kältemittelleck (F05 und F06 gleichzeitig) hältst du Abstand zur Außeneinheit und wendest dich an den Lieferanten.
:::

### OpenAmber-Meldungen (TO und B)

Diese Meldungen erzeugt OpenAmber selbst. Bei einer TO-Störung stoppt die Regelung. Erst nach einem Zurücksetzen läuft wieder etwas an, mit der Taste **Timeout-Fehler zurücksetzen** unter **Service > Störungen** oder mit dem Schalter `Reset systeem timeout fouten` in Home Assistant. TO03 ist die Ausnahme: Das ist eine Warnung, die von selbst verschwindet.

::: details TO01 – Zeitüberschreitung Pumpenstart
**Art:** Störung · **HA:** `Pomp start timeout`

Die Pumpe ist nicht in der erwarteten Zeit angelaufen. OpenAmber erkennt das an der Durchflusserkennung.

- Prüfe die Pumpenansteuerung, das Relais und den Strömungsschalter oder Durchflusssensor.
- Prüfe, ob Durchfluss möglich ist: Hähne offen, Filter sauber, Anlage entlüftet.
:::

::: details TO02 – Zeitüberschreitung Kompressorstart
**Art:** Störung · **HA:** `Compressor start timeout`

Der Kompressor ist nicht in der erwarteten Zeit angelaufen.

- Schau, ob die Außeneinheit selbst einen P-, F- oder E-Code meldet.
- Prüfe die Startbedingungen, zum Beispiel die Außentemperatur (P11) und die Vorheizung (P07).
:::

::: details TO03 – Strömungsschalter fällt langsam ab
**Art:** Warnung · **HA:** `Pomp stop timeout`

Der Strömungsschalter meldete 2 Minuten nach dem Pumpenstopp noch Durchfluss. Die Pumpe ist gestoppt, die Regelung läuft also weiter und die Wärmepumpe kann wieder starten. Die Meldung verschwindet von selbst, sobald der Strömungsschalter abfällt; ein Zurücksetzen ist nicht nötig.

- Tritt das oft auf, prüfe den Strömungsschalter auf Schmutz oder Magnetit.
:::

::: details TO04 – Statusfehler 3-Wege-Ventil
**Art:** Störung · **HA:** `3-weg klep status fout`

Das 3-Wege-Ventil steht nicht in der erwarteten Stellung. Entweder fehlt die Rückmeldung des Relais, oder die Temperatur weicht zu stark ab.

- Prüfe die Ansteuerung, die Verdrahtung und den Ventilmotor.
:::

::: details TO05 – Zeitüberschreitung Modbus-Verbindung
**Art:** Störung · **HA:** `Modbus verbinding timeout`

Die Modbus-Verbindung zur Inneneinheit oder zur Außeneinheit war zu lange weg.

- Prüfe die Verkabelung (A/B nicht vertauscht, gute Kontakte) und die Stromversorgung.
- Die Sensoren `Modbus binnenunit` und `Modbus buitenunit` zeigen, welche Seite ausfällt.
:::

::: details TO06 – Inneneinheit Failsafe / Neustart
**Art:** Störung · **HA:** `Binnenunit failsafe - herstart fout`

Die Inneneinheit wurde neu gestartet oder ist in den Failsafe gegangen. Ein oder mehrere Ausgänge (Register 1099–1113) stehen anders, als OpenAmber erwartet, deshalb ist die Regelung gestoppt.

- Suche die Ursache des Neustarts (Stromversorgung, Modbus-Kommunikation) und setze die Störung zurück.
:::

::: details TO07 – Kompressor unerwartet gestoppt
**Art:** Störung · **HA:** `Compressor onverwacht gestopt`

Die Außeneinheit hat den Kompressor selbst ausgeschaltet, während OpenAmber ihn laufen ließ.

- Schau, ob die Außeneinheit gleichzeitig einen P-, F- oder E-Code gemeldet hat: Der nennt den Grund.
- Prüfe die Stromversorgung und die Modbus-Verbindung zur Außeneinheit und setze danach die Störung zurück.
:::

::: details TO08 – Temperaturdifferenz Tuo-Tui zu groß
**Art:** Störung · **HA:** `Temperatuurverschil Tuo-Tui te groot`

Die Differenz zwischen Vorlauf (Tuo) und Rücklauf (Tui) über den Plattenwärmetauscher war 60 Sekunden lang zu groß: über 15 °C beim Heizen und bei Warmwasser, über 8 °C beim Kühlen. Das deutet fast immer auf zu wenig Durchfluss hin.

- Prüfe die Pumpe, den Filter, Luft in der Anlage und geschlossene Hähne oder Kreise.
:::

::: details TO09 – Kein Durchfluss bei laufendem Kompressor
**Art:** Störung · **HA:** `Geen flow bij draaiende compressor`

Der Strömungsschalter sah keinen Durchfluss, während der Kompressor lief, länger als die eingestellte Verzögerung. In OpenAmber ersetzt diese Störung die Itho-Codes S02 und S10.

- Prüfe Pumpe P0, den Filter, die Entlüftung und den Strömungsschalter.
:::

::: details TO10 – Zeitüberschreitung Abtaustart
**Art:** Störung · **HA:** `Defrost start timeout`

OpenAmber hat einen Abtauzyklus angefordert, aber die Außeneinheit hat ihn nicht innerhalb von 120 Sekunden begonnen. Das kann nur mit der eigenen Abtausteuerung von OpenAmber passieren.

- Prüfe die Modbus-Verbindung zur Außeneinheit.
- Stelle bei Bedarf die **Abtausteuerung** zurück auf `Außeneinheit` (siehe [Abtauen](./einstellungen-erweitert/abtauen.md)).
:::

::: details TO11 – Vorlauftemperatur Zone zu hoch
**Art:** Störung · **HA:** `Aanvoertemperatuur zone te hoog`

Der Vorlauf von Zone 1 oder Zone 2 lag beim Heizen 60 Sekunden über der eingestellten maximalen Vorlauftemperatur dieser Zone. OpenAmber stoppt dann, zum Beispiel um die Fußbodenheizung zu schützen.

- Prüfe die Heizkurve oder den Sollwert, den Mischer und **Maximale Vorlauftemperatur Zone 1/2** (siehe [Schutz](./einstellungen-heizen/schutz.md)).
:::

::: details B01 – Kein Messwert vom BLE-Raumfühler
**Art:** Störung · **HA:** `Geen meting BLE-ruimtesensor (B01)`

Der gewählte Bluetooth-Raumfühler hat seit 10 Minuten nichts gesendet.

- Prüfe die Batterie und den Abstand zum Display.
:::

### P-Codes (Außeneinheit)

Die P-Codes kommen von der Außeneinheit. Ein Teil davon sind Schutzfunktionen, die die Außeneinheit selbst wieder aufhebt.

::: details P01 – Betriebsstrom Wärmepumpe
**Art:** Warnung · **HA:** `Bedrijfstroom warmtepomp (P01)`

Die Außeneinheit stoppt, weil der Strom zu hoch ist: Die Netzspannung weicht ab oder die Anlage ist überlastet. Nach 5 Minuten versucht sie es selbst erneut.

- Miss die Netzspannung.
- Sorge für genug offene Kreise und genug Wasserinhalt. Ist Tuo − Tui größer als 8 °C, ist der Durchfluss so gut wie sicher zu gering.
- Prüfe, ob Lüfter und Lamellen der Außeneinheit frei und sauber sind.
- Steigen Pd und Td beim Anlaufen extrem an, ist eventuell Luft oder ein anderes nicht kondensierbares Gas im Kältemittel. Das ist Arbeit für einen Kältetechniker.
- Eine neuere EEPROM-Version der Außeneinheit kann helfen.
:::

::: details P02 – Betriebsstrom Wärmepumpe
**Art:** Warnung · **HA:** `Bedrijfstroom warmtepomp (P02)`

Das ist dieselbe Situation wie bei P01. Nach 5 Minuten folgt ein Neustart, aber nach drei Mal in kurzer Zeit sperrt die Außeneinheit bis zu einem Neustart. Die Prüfpunkte sind dieselben wie bei P01.
:::

::: details P03 – Störung Kompressorstart
**Art:** Störung · **HA:** `Storing compressorstart (P03)`

Der Kompressorantrieb hat den Kompressor nicht richtig zum Laufen gebracht. Die Außeneinheit sperrt.

- Geh zuerst die Punkte von P01 durch: Spannung, Durchfluss, Luftseite, Kältemittel und EEPROM.
- Kommt es immer wieder, ist die Wärmepumpenplatine oder die Inverterplatine eventuell defekt.
:::

::: details P04 – Ölrückführzyklus aktiv
**Art:** Status · **HA:** `Olieretourcyclus actief`

Lief der Kompressor lange (etwa 2 Stunden) mit niedriger Drehzahl, fährt die Außeneinheit kurz eine höhere Drehzahl, um das Öl zurück in den Kompressor zu bringen. Das ist normal und erfordert nichts. Itho nennt das „Öldruckschutz“.
:::

::: details P05 – Störung Kompressor - Hochdruckschutz
**Art:** Störung · **HA:** `Hogedrukbeveiliging (P05)`

Der Hochdruck stieg über etwa 32 bar, danach ging der Kompressor aus. Meist kann die Wärme nicht schnell genug abgegeben werden.

- Sorge für genug Durchfluss: offene Kreise, sauberer Filter, Tuo − Tui nicht größer als 8 °C.
- Prüfe, ob die Vorlauftemperatur nicht höher eingestellt ist als nötig.
- Für die übrigen Punkte siehe P01.
:::

::: details P06 – Störung Kompressor - geringer Druckunterschied
**Art:** Warnung · **HA:** `Laag drukverschil (P06)`

Die Außeneinheit begrenzt die Kompressorfrequenz, um den Druck im Kältemittelkreis zu senken, und arbeitet danach normal weiter. Tritt das oft auf, prüfe dieselben Punkte wie bei P05.
:::

::: details P07 – Kompressor-Vorheizung
**Art:** Warnung · **HA:** `Compressor voorverwarming (P07)`

Der Kompressor ist zu kalt zum Starten und wird zuerst aufgewärmt. Das dauert höchstens eine halbe Stunde, danach startet er von selbst. Du musst nichts tun.
:::

::: details P08 – Störung Hochdrucksensor
**Art:** Störung · **HA:** `Storing sensor persgasdruk (P08)`

Der Hochdrucksensor (Pd) liefert einen unplausiblen Wert.

- Schau, ob die angeforderte Vorlauftemperatur nicht zu hoch ist, besonders bei Frost.
- Prüfe den Durchfluss und die Anzahl offener Kreise.
- Lass die Kältemittelfüllung (Verdampfungsdruck) und mögliche Undichtigkeiten prüfen.
:::

::: details P09 – Störung Fühler Verdampfer/Verflüssiger Außenteil
**Art:** Störung · **HA:** `Storing sensor verdamper⁄condensor (P09)`

Der Luftstrom durch die Außeneinheit reicht nicht aus.

- Mach Lüfter und Lamellen frei und sauber und entferne Laub, Schnee oder Eis.
:::

::: details P10 – Versorgungsspannung zu hoch oder zu niedrig
**Art:** Störung · **HA:** `Voedingsspanning (P10)`

Die Versorgungsspannung der Außeneinheit liegt außerhalb des zulässigen Bereichs.

- Miss die Netzspannung.
- Schalte die Außeneinheit spannungsfrei, trenne den Lüftermotor von der Platine und schalte die Spannung wieder ein. Ist die Meldung dann weg, ist der Lüftermotor die Ursache.
- Sonst ist die Wärmepumpenplatine verdächtig.
:::

::: details P11 – Kompressor durch Außentemperatur gesperrt
**Art:** Warnung · **HA:** `Compressor geblokkeerd door buitentemperatuur (P11)`

Bei der aktuellen Außentemperatur (Ta) lässt die Außeneinheit den Kompressor nicht laufen. Beim Heizen passiert das unter etwa −25 °C und über 46 °C. Sobald Ta wieder im Arbeitsbereich liegt, startet er von selbst.

- Scheint Ta nicht zu stimmen, schau, ob der Fühler in der Sonne hängt oder nicht richtig im Luftstrom sitzt.
- Prüfe auch die Verkabelung und den Widerstand des Fühlers.
:::

::: details P12 – Begrenzung durch Außentemperatur aktiv
**Art:** Status · **HA:** `Begrenzing op buitentemperatuur actief (P12)`

Die Außeneinheit begrenzt die maximale Kompressorfrequenz anhand der Außentemperatur. Bei mildem Wetter ist das normaler Betrieb. Die Meldung verschwindet von selbst.
:::

::: details P13 – Störung Kompressor - geringer Druckunterschied
**Art:** Warnung · **HA:** `Laag drukverschil (P13)`

Der Druck im Kältemittelkreis ist zu hoch oder zu niedrig, deshalb sinkt die Drehzahl. Passiert das drei Mal in kurzer Zeit, sperrt die Außeneinheit bis zu einem Neustart.

- Prüfe den Lüfter, die Umwälzpumpe und den Plattenwärmetauscher (Verstopfung).
- Ist Tuo − Tui größer als 8 °C, ist der Durchfluss zu gering.
- Lass die Kältemittelfüllung prüfen.
:::

### F-Codes (Außeneinheit)

Bei Fühlerstörungen ist das Vorgehen immer gleich. Prüfe, ob der Fühler angeschlossen ist, kontrolliere Kabel und Stecker und miss den Widerstand. Tausche den Fühler, wenn der Wert nicht stimmt. Bei allen F-Codes der Außeneinheit sperrt die Wärmepumpe.

::: details F01 – Störung Außentemperaturfühler
**Art:** Störung · **HA:** `Storing buitentemperatuursensor (F01)`

Der Fühler für die Außentemperatur (Ta) ist lose, unterbrochen oder kurzgeschlossen oder misst etwas außerhalb des normalen Bereichs. Führe die Standard-Fühlerprüfung durch.
:::

::: details F02 – Störung Fühler Verdampfer/Verflüssiger Außenteil
**Art:** Störung · **HA:** `Storing sensor verdamper⁄condensor (F02)`

Das ist der Fühler am Lamellenwärmetauscher der Außeneinheit (Tp). Führe die Standard-Fühlerprüfung durch.
:::

::: details F03 – Störung Heißgas-Temperaturfühler
**Art:** Störung · **HA:** `Storing persgas temperatuursensor (F03)`

Das ist der Temperaturfühler an der Druckleitung (Td). Führe die Standard-Fühlerprüfung durch.
:::

::: details F04 – Störung Sauggas-Temperaturfühler
**Art:** Störung · **HA:** `Storing zuigas temperatuursensor (F04)`

Das ist der Temperaturfühler an der Saugleitung (Ts). Führe die Standard-Fühlerprüfung durch.
:::

::: details F05 – Störung Saugdrucksensor
**Art:** Störung · **HA:** `Storing zuiggas druk sensor (F05)`

Das ist der Drucksensor auf der Saugseite (Ps).

- **Ist F06 gleichzeitig an, gibt es wahrscheinlich ein Kältemittelleck.** Halte dich von der Außeneinheit fern und wende dich an den Lieferanten.
- Sonst: Führe die Standard-Fühlerprüfung durch.
:::

::: details F06 – Störung Hochdrucksensor
**Art:** Störung · **HA:** `Storing persgas druk sensor (F06)`

Das ist der Drucksensor auf der Druckseite (Pd).

- **Ist F05 gleichzeitig an, gibt es wahrscheinlich ein Kältemittelleck.** Halte dich von der Außeneinheit fern und wende dich an den Lieferanten.
- Sonst: Führe die Standard-Fühlerprüfung durch.
:::

::: details F07 – Störung Hochdruckschutz
**Art:** Störung · **HA:** `Storing hogedrukbeveiliging (F07)`

Der Hochdruckschutz hat dreimal innerhalb einer halben Stunde ausgelöst.

- Kommt F07 nach einem Neustart im Heizbetrieb sofort zurück, ist der Hochdruckschalter selbst wahrscheinlich defekt.
- Steigt Pd beim Start innerhalb weniger Minuten über 30 bar, prüfe den Durchfluss und die Wärmeabgabe wie bei P05.
:::

::: details F09 – Störung DC-Lüftermotor
**Art:** Störung · **HA:** `Storing ventilatormotor DC (F09)`

Der Lüfter erreicht seine Drehzahl nicht oder gibt keine Rückmeldung.

- Schau, ob der Lüfter frei drehen kann, und reinige ihn bei Bedarf.
- Bläst starker Wind direkt gegen den Ausblas, schirme ihn ab.
- Kommt F09 nach einem Neustart sofort zurück, prüfe Motorkabel und Stecker.
:::

::: details F10 – Störung DC-Lüftermotor
**Art:** Störung · **HA:** `Storing ventilatormotor DC (F10)`

Der Lüftermotor oder seine Ansteuerung ist defekt. Tausche den Motor. Hilft das nicht, tausche die Wärmepumpenplatine.
:::

### E-Codes (Außeneinheit)

Bei allen E-Codes sperrt die Wärmepumpe.

::: details E01 – Kommunikationsstörung
**Art:** Störung · **HA:** `Communicatiefout PCB (E01)`

Die Kommunikation zwischen den Platinen oder mit der Bedienung funktioniert nicht.

- Prüfe die Kabelverbindung.
- Prüfe, ob die vier DIP-Schalter auf der Platine der Inneneinheit auf 1-0-0-0 stehen.
- Hilft das nicht, ist eventuell eine der Platinen defekt.
:::

::: details E02 – Kommunikationsstörung
**Art:** Störung · **HA:** `Storing inverter communicatie (E02)`

Die beiden Platinen in der Außeneinheit sprechen nicht miteinander. Das kommt vor allem bei der Amber 120 vor.

- Prüfe das Kabel zwischen Wärmepumpenplatine und Inverterplatine.
- Auf beiden Platinen sollte eine LED blinken. Blinkt eine nicht, ist diese Platine verdächtig.
- Trenne Lüfter, Kompressor und Bodenwannenheizung nacheinander, um zu sehen, welches Teil die Störung verursacht.
:::

::: details E03 – Versorgungsspannung
**Art:** Störung · **HA:** `Bedrijfsstroom warmtepomp (E03)`

Der Strom zum Kompressor ist nicht in Ordnung.

- Lass die Kompressorverdrahtung und den Kompressor selbst auf Beschädigung oder Kurzschluss prüfen.
- Ist dort nichts, ist die Inverterplatine verdächtig.
:::

::: details E04 – Überlastung Versorgungsspannung
**Art:** Störung · **HA:** `Bedrijfsstroom warmtepomp (E04)`

Der Strom zum Kompressor ist zu hoch. Die Prüfung ist dieselbe wie bei E03. Eine neuere EEPROM-Version der Außeneinheit kann ebenfalls helfen.
:::

::: details E05 – Problem Inverterplatine
**Art:** Störung · **HA:** `Storing inverter (E05)`

Die Inverterplatine meldet ein Problem.

- Schalte die Außeneinheit spannungsfrei, **warte mindestens 2 Minuten** und schalte die Spannung wieder ein.
- Kommt die Störung zurück, prüfe Kompressorverdrahtung und Kompressor wie bei E03.
:::

::: details E06 – Versorgungsspannung VDC-Modul
**Art:** Störung · **HA:** `Storing VCD-module (E06)`

Die 24-V-Versorgung in der Außeneinheit (VDC-Modul) ist zu hoch oder zu niedrig.

- Miss die Netzspannung.
- Trenne den Lüftermotor von der Platine. Ist die Störung dann weg, ist der Motor die Ursache.
:::

::: details E07 – Versorgungsspannung zu hoch oder zu niedrig
**Art:** Störung · **HA:** `Storing voedingsspanning (E07)`

Die Versorgungsspannung liegt außerhalb des Bereichs.

- Starte die Außeneinheit neu. Siehst du danach eine auffällig niedrige Verdampfungstemperatur oder eine auffällig hohe Heißgastemperatur, denk an ein Kältemittelleck.
- Miss die Netzspannung und teste den Lüftermotor wie bei E06.
- Hilft nichts, ist die Wärmepumpenplatine verdächtig.
:::

::: details E08 – EEPROM-Störung Wärmepumpe
**Art:** Störung · **HA:** `Storing EEPROM warmtepomp (E08)`

Der EEPROM-Speicher der Außeneinheit funktioniert nicht richtig. Ein Update auf die neueste EEPROM-Version löst das manchmal. Sonst muss die Wärmepumpenplatine getauscht werden.
:::

### F-Codes (Inneneinheit)

Diese Fühler sind an der Inneneinheit angeschlossen, und die Inneneinheit meldet die Störung. OpenAmber zeigt die Meldung nur, wenn der Fühler in deiner Konfiguration auch verwendet wird. Ein nicht angeschlossener Fühler, den du nicht brauchst, gibt also keine Störung. Zum Vorgehen siehe die Standard-Fühlerprüfung bei den [F-Codes der Außeneinheit](#f-codes-ausseneinheit).

::: details F13 – Störung Raumtemperaturfühler
**Art:** Störung · **HA:** `Storing sensor ruimtetemperatuur (F13)`

Das ist der verdrahtete Raumfühler (Tr). Du siehst diese Störung nur, wenn **Thermostatquelle** auf `Intern` und **Quelle Raumtemperatur** auf `Tr` steht. Hast du keinen verdrahteten Fühler, wähle eine andere Quelle (siehe [Thermostat](./einstellungen-thermostat/allgemein.md)).
:::

::: details F14 – Störung Warmwasserfühler
**Art:** Störung · **HA:** `Storing sensor tapwatertemperatuur (F14)`

Das ist der Fühler im Warmwasserspeicher (Tw). Du siehst diese Störung nur, wenn **Warmwasser vorhanden** an ist. Hast du keinen Speicher, schalte diese Einstellung aus (siehe [System](./einstellungen-allgemein/system.md)). Steckt der Fühler in der Tauchhülse des Speichers? Dann prüfe, ob er richtig und tief genug eingesteckt ist.
:::

::: details F15 – Störung Vorlauffühler
**Art:** Störung · **HA:** `Storing sensor cv-aanvoertemperatuur (F15)`

Das ist der Systemvorlauffühler (Tc). Er gehört an die Vorlaufleitung zwischen Wärmepumpe und Heizsystem. Itho nennt das die Systemwassertemperatur.
:::

::: details F16 – Störung Vorlauffühler Tuo
**Art:** Störung · **HA:** `Storing sensor aanvoertemperatuur Tuo (F16)`

Das ist der Vorlauffühler direkt nach dem Plattenwärmetauscher. Sowohl die Inneneinheit als auch die Außeneinheit kann diese Störung melden.
:::

::: details F17 – Störung Rücklauffühler Tui
**Art:** Störung · **HA:** `Storing sensor retourtemperatuur Tui (F17)`

Das ist der Rücklauffühler vor dem Plattenwärmetauscher. Sowohl die Inneneinheit als auch die Außeneinheit kann diese Störung melden.
:::

::: details F18 – Störung Verflüssigerfühler Tup
**Art:** Störung · **HA:** `Storing sensor condensortemperatuur Tup (F18)`

Das ist der Kältemittelfühler am Plattenwärmetauscher. Sowohl die Inneneinheit als auch die Außeneinheit kann diese Störung melden.
:::

::: details F21 – Störung Vorlauffühler Zone 1
**Art:** Störung · **HA:** `Storing sensor cv-aanvoertemperatuur zone 1 (F21)`

Das ist der Vorlauffühler von Zone 1 (Tv1). Du siehst diese Störung nur, wenn der Mischer von Zone 1 an ist oder Tv1 als Regeltemperatur gewählt ist. Itho nennt das den Fühler von Mischventil 1.
:::

::: details F22 – Störung Vorlauffühler Zone 2
**Art:** Störung · **HA:** `Storing sensor cv-aanvoertemperatuur zone 2 (F22)`

Das ist der Vorlauffühler von Zone 2 (Tv2). Du siehst diese Störung nur, wenn der Mischer von Zone 2 an ist. Itho nennt das den Fühler von Mischventil 2.
:::

### Status der Inneneinheit

Diese Meldungen haben keinen Code am Display. Sie stehen unter **Warnungen**.

::: details Kommunikations-Failsafe Inneneinheit
**Art:** Warnung · **HA:** `Communicatie-failsafe binnenunit`

Die Inneneinheit ist in ihren Kommunikations-Failsafe gegangen. Das passiert, wenn sie zu lange nichts über Modbus gehört hat. Prüfe die Modbus-Verbindung. Siehe auch TO05 und TO06.
:::

::: details EEPROM-Fehler Inneneinheit
**Art:** Warnung · **HA:** `EEPROM-fout binnenunit`

Der Speicher der Platine der Inneneinheit funktioniert nicht richtig. Itho nennt das F27. Die Wärmepumpe arbeitet weiter.

- Prüfe die Stromversorgung der Platine.
- Bleibt die Meldung stehen, muss die Platine getauscht werden.
:::

::: details Alarm Rückmeldung Pumpe P0
**Art:** Warnung · **HA:** `Pompterugmelding P0 alarm`

Das Rückmeldesignal der Umwälzpumpe P0 stimmt nicht. Itho nennt das F28. Die Wärmepumpe arbeitet weiter.

- Prüfe das Signalkabel und den Stecker der Pumpe.
- Tausche die Pumpe bei Bedarf.
:::

### Itho-Codes, die OpenAmber nicht verwendet

Die Itho-Anleitung nennt noch weitere Codes. Die Innen- und Außeneinheit geben diese nicht als Code über Modbus weiter, daher kann OpenAmber sie nicht anzeigen. Für einen Teil davon hat OpenAmber eine eigene Meldung oder eine Meldung ohne Code:

| Itho-Code | In OpenAmber |
|---|---|
| F11, F12 (Verdampfungsdruck zu niedrig, Verflüssigungsdruck zu hoch) | Keine eigene Meldung. Die Außeneinheit meldet Druckprobleme mit P05, P06 oder P13. |
| F25 (Kommunikationsfehler Platine) | TO05 und `Communicatie-failsafe binnenunit` |
| F27 (EEPROM Regelmodul) | `EEPROM-fout binnenunit` |
| F28 (Rückmeldung Pumpe P0) | `Pompterugmelding P0 alarm` |
| F29 (Mischventil) | Keine eigene Meldung. Ein Mischer, der nicht richtig regelt, kann aber TO11 auslösen. |
| S02, S03, S10 (Durchfluss, Strömungsschalter) | TO01, TO03 und TO09 |
| S04, S05 (Kommunikation) | TO05 |
| S01, S06, S11 (Frostschutz beim Kühlen) | Keine eigene Meldung. Siehe [Kühlen](./einstellungen-kuehlen/allgemein.md). |
| S07 (Vorlauf über 57 °C) | TO11 überwacht die maximale Vorlauftemperatur pro Zone. |
| S08, S09 (Vorlauf beim Abtauen zu niedrig) | Keine eigene Meldung. |
| S13 (Vierwegeventil) | Keine eigene Meldung. |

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
