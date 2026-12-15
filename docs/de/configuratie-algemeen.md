---
title: Allgemein
---

# Allgemein

Die allgemeinen Einstellungen steuern den Systemaufbau der Wärmepumpe, etwa ob ein Warmwasserspeicher vorhanden ist, den Fühlerabgleich, Mischer für mehrere Heizkreise und optionale Hardware wie die Durchflussmessung (Durchflusssensor oder Pumpenkennlinie).

::: tip Synchronisation mit Home Assistant
Alle folgenden Einstellungen lassen sich am Touchscreen und in Home Assistant ändern. Änderungen wirken sofort und werden gespeichert.
:::

Am Display findest du diese Einstellungen unter **Einstellungen > Allgemein**, verteilt auf die Kacheln System, Anzeige, Analytics, Mischer, Fühlerabgleich, Flüstermodus und Optionen.

## Kategorie: System

![System](/images/instellingen-algemeen-systeem.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Warmwasser vorhanden** | Ein / Aus | Aus | `Tapwater aanwezig` | Gibt an, ob ein Warmwasserspeicher (Boiler) angeschlossen ist. Schaltet die Warmwasserlogik, die Sensoren und die zugehörigen UI-Reiter ein oder aus. Schalte dies nur bei Anlagen aus, die ausschließlich heizen/kühlen. |
| **Quelle Regeltemperatur** | Vorlauf (Tc) / Vorlauf Zone 1 (Tv1) | Vorlauf (Tc) | `Regeltemperatuur bron` | Welcher Temperaturfühler dem Regler als Istwert für die PID-Regelung auf den Sollwert dient. Wähle `Vorlauf (Tc)` für Standardanlagen und `Vorlauf Zone 1 (Tv1)` bei gemischten Heizkreisen mit Nachregelung. |
| **Erweiterte Einstellungen** | Ein / Aus | Aus | `Geavanceerde instellingen` | Blendet die erweiterten Einstellungsreiter in der UI ein (etwa Kompressor-PID, Abtauparameter und Bodenwannenheizung). |

---

## Kategorie: Analytics

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Analytics senden** | Ein / Aus | Aus | `Analytics versturen` | Teilt anonyme Leistungs- und Diagnosedaten mit dem Community-Dashboard unter [openamber.nl/devices](https://openamber.nl/devices). Die Daten werden alle 5 Minuten sicher übertragen. Unter dem Schalter steht die **Analytics-ID**, mit der du dein Gerät im Dashboard wiederfindest. |

---

## Kategorie: Mischer

![Mischer](/images/instellingen-algemeen-mengventielen-1.jpg)
![Mischer](/images/instellingen-algemeen-mengventielen-2.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Mischer Zone 1 vorhanden** | Ein / Aus | Aus | `Mengventiel zone 1 aanwezig` | Gibt an, ob ein gemischter Heizkreis (Zone 1) mit motorischem Mischer vorhanden ist. Aktiviert die automatische Mischersteuerung und die zugehörige Regellogik. |
| **Minimale Stellung** | 0 bis 100 % (Schritt 1) | 0 % | `Mengventiel zone 1 minimum positie` | Minimale Öffnung des Mischers Zone 1. Verhindert, dass der Mischer ganz schließt, und sichert einen Mindestdurchfluss. |
| **Maximale Stellung** | 0 bis 100 % (Schritt 1) | 100 % | `Mengventiel zone 1 maximum positie` | Maximal zulässige Öffnung des Mischers Zone 1. |
| **Mischer Zone 2 vorhanden** | Ein / Aus | Aus | `Mengventiel zone 2 aanwezig` | Gibt an, ob ein zweiter gemischter Heizkreis (Zone 2) vorhanden ist. Aktiviert die Mischersteuerung für Zone 2. |
| **Minimale Stellung** | 0 bis 100 % (Schritt 1) | 0 % | `Mengventiel zone 2 minimum positie` | Minimale Öffnung des Mischers Zone 2. |
| **Maximale Stellung** | 0 bis 100 % (Schritt 1) | 100 % | `Mengventiel zone 2 maximum positie` | Maximal zulässige Öffnung des Mischers Zone 2. |

Die PID-Regler der Mischer stellst du unter [Erweitert > PID-Regelung](./configuratie-geavanceerd.html#kategorie-pid-mischer) ein.

---

## Kategorie: Fühlerabgleich

Mit dem Fühlerabgleich gleichst du Abweichungen zwischen den NTC-Temperaturfühlern und einem externen, kalibrierten Thermometer aus.

::: tip Tipp zum Abgleich
Ändere den Abgleich immer in kleinen Schritten von 0,1 °C und beurteile die Messwerte erst nach einer stabilen Phase von mindestens 24 Stunden bei durchgehend laufender Anlage.
:::

![Fühlerabgleich](/images/instellingen-algemeen-sensor-kalibratie-1.jpg)
![Fühlerabgleich](/images/instellingen-algemeen-sensor-kalibratie-2.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Raumtemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `Ruimte temperatuur offset` | Korrektur für den internen Raumtemperaturfühler des Touchscreens oder des angeschlossenen Raumthermostats. |
| **Warmwassertemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `Tapwater temperatuur offset` | Korrektur für den Tauchfühler des Warmwasserspeichers (Tw). Nach einem vollständigen Aufheizzyklus prüfen. |
| **Vorlauftemperatur-Offset** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-aanvoertemperatuur offset` | Korrektur für die interne Vorlauftemperaturmessung (Tc). |
| **Rücklauftemperatur-Offset (Tui)** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-retourtemperatuur (Tui) offset` | Korrektur für den Rücklauffühler zur Außeneinheit (Tui). Wichtig für ein genaues Delta-T über den Wärmetauscher. |
| **Vorlauftemperatur-Offset (Tuo)** | -5,0 bis +5,0 °C (Schritt 0,1) | 0,0 °C | `CV-aanvoertemperatuur (Tuo) offset` | Korrektur für den Vorlauffühler aus der Außeneinheit (Tuo). |

---

## Kategorie: Flüstermodus

Der Flüstermodus begrenzt die maximale Kompressorleistung in einem festgelegten Zeitfenster, zum Beispiel nachts, wenn die Außeneinheit stören würde.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Flüstermodus aktiv** | Ein / Aus | Aus | `Stille modus` | Schaltet den Flüstermodus ein. Die Begrenzung gilt nur im Zeitfenster unten; außerhalb läuft die Wärmepumpe ohne zusätzliche Begrenzung. |
| **Startzeit / Endzeit** | Uhrzeit | 23:00 / 07:00 | `Stille modus starttijd` / `Stille modus eindtijd` | Zeitfenster des Flüstermodus. Das Fenster darf über Mitternacht gehen (z. B. 22:00 - 06:00). |
| **Leistung Flüstermodus** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Mittel | `Stille modus vermogen` | Maximale Kompressorstufe, solange der Flüstermodus aktiv ist. Heizen, Warmwasser und Kühlen bleiben innerhalb dieser Grenze; eine niedrigere Stufe macht die Einheit leiser, kostet aber verfügbare Leistung. |

---

## Kategorie: Anzeige

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Sprache** | Nederlands / Deutsch / English | Nederlands | `Display taal` | Sprache des Displays und der Web-UI. Nicht übersetzte Texte erscheinen auf Niederländisch. Einstellbar über das Auswahlmenü im Reiter Allgemein > Anzeige. |
| **Bildschirm aus nach** | Nie / 30 Sekunden / 1 Minute / 2 Minuten / 5 Minuten | 1 Minute | `Scherm uit na` | Nach dieser Zeit ohne Berührung schaltet sich der Bildschirm aus. Tippe auf den Bildschirm, um ihn wieder einzuschalten. |

---

## Kategorie: Optionen

![Optionen](/images/instellingen-algemeen-opties.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Durchflussquelle** | Keine / Externer Durchflusssensor (GPIO) / Pumpenkennlinie (Durchflusskalibrierung) / Pumpen-Rückmeldung | Keine | `Debietbron` | Woher OpenAmber den Durchfluss bezieht. Damit berechnet es den aktuellen Durchfluss (l/min), die abgegebene Wärmeleistung (kW) und den Echtzeit-COP. Siehe [Durchflussquelle wählen](#durchflussquelle-wahlen) unten. Ersetzt den alten Schalter *Flow sensor aanwezig*: War er eingeschaltet, setzt die Firmware die Quelle beim ersten Start einmalig auf `Externer Durchflusssensor (GPIO)`. |
| **Kalibrierung externer Durchflusssensor** | 1 bis 1000 p/l (Schritt 1) | 476 p/l | `Flow sensor calibration` | Nur für die Quelle `Externer Durchflusssensor (GPIO)`: Impulse pro Liter des eingebauten Durchflussmessers. Der Standardwert von 476 p/l gehört zu den Grundfos-VFS- und Sika-Vortex-Sensoren. Für die YF-Sensoren steht der Wert in der Tabelle [Impulse pro Liter von YF-Durchflusssensoren](#impulse-pro-liter-von-yf-durchflusssensoren); bei anderen Typen siehe Datenblatt. Anschluss: siehe [Durchflusssensor anschließen](./waveshare-5-inch.html#durchflusssensor-anschliessen-optional). |

### Durchflussquelle wählen

::: tip Verfügbarkeit
Die Auswahl *Durchflussquelle* und die Durchflusskalibrierung sind in der **Beta**-Firmware enthalten, über den [Beta-Kanal](./installatie/firmware-flashen.html#updates-und-update-kanal). In der stabilen Version 0.9.3 heißt diese Einstellung noch *Flow sensor aanwezig* (ein/aus) und die Kalibrierung *Flow sensor kalibratie*.
:::

| Quelle | Was du brauchst | Wie es funktioniert |
| :-- | :-- | :-- |
| **Keine** | Nichts | Es werden kein Durchfluss, keine Wärmeleistung und kein COP berechnet. |
| **Externer Durchflusssensor (GPIO)** | Ein Durchflusssensor mit Impulsausgang am Durchflusssensoreingang der Platine | OpenAmber zählt die Impulse und rechnet sie mit *Kalibrierung externer Durchflusssensor* in Liter pro Minute um. Das ist die genaueste Quelle. |
| **Pumpenkennlinie (Durchflusskalibrierung)** | Einmal eine erfolgreiche [Durchflusskalibrierung](./onderhoud.html#durchflusskalibrierung) | Bei der Kalibrierung misst OpenAmber den Durchfluss bei fünf Pumpenstufen (100, 85, 70, 55 und 40 %). Danach leitet es den Durchfluss aus der aktuellen Pumpen-PWM ab. Solange keine Kalibrierung gelungen ist, verhält sich diese Quelle wie `Keine`. |
| **Pumpen-Rückmeldung** | Keine zusätzliche Hardware | Eine Schätzung anhand der PWM-Rückmeldung von Pumpe P0. Experimentell und grob; nutze diese Quelle nur, wenn du keinen Durchflusssensor hast und keine Kalibrierung durchführen willst. |

Der Durchfluss der gewählten Quelle steht im Sensor **Durchfluss** (*Debiet*). Bei ausgeschalteter Pumpe melden die pumpenbasierten Quellen 0 l/min.

### Impulse pro Liter von YF-Durchflusssensoren

Nutzt du einen Durchflusssensor der YF-Serie, trage unter **Kalibrierung externer Durchflusssensor** den Wert für die Rohrgröße deines Sensors ein. Wähle einen Sensor, dessen Messbereich zum Durchfluss deiner Anlage passt.

| Rohrgröße | Typ | Impulse pro Liter | Impulsformel (F in Hz, Q in l/min) | Messbereich |
| :-- | :-- | --: | :-- | :-- |
| 2" (DN50) | YF-DN50-S | 12 | F = 0,2 × Q | 10–200 l/min |
| 1 1/2" (DN40) | YF-DN40-S | 27 | F = 0,45 × Q | 5–150 l/min |
| 1 1/4" (DN32) | YF-DN32-S | 108 | F = 1,8 × Q | 3–60 l/min |
| 1" (DN25) | YF-B10-S | 595 | F = 10 × Q − 5 | 2–50 l/min |
| 3/4" (DN20) | YF-B5 / YF-B5-S | 897 | F = 15 × Q − 3 | 1–30 l/min |
| 1/2" (DN15) | YF-B1 / YF-B1-S | 1077 | F = 18 × Q − 3 | 1–25 l/min |

Laut Hersteller ist der Sensor im Messbereich je nach Typ auf 3 bis 5 % genau. Die Impulse pro Liter ergeben sich aus der Impulsformel: `F × 60 / Q`.

::: tip Kleine Sensoren messen bei geringem Durchfluss zu wenig
Die Sensoren 1", 3/4" und 1/2" sind nicht ganz linear: Ihre Impulsformel hat einen Abzugsterm (−3 oder −5 Hz). OpenAmber rechnet mit festen Impulsen pro Liter und misst daher bei geringem Durchfluss zu wenig. Laut Tabelle im Datenblatt des YF-B5-S (3/4") liefert dieser Sensor bei 2 l/min 27 Hz. Das sind 810 statt 897 Impulse pro Liter, also etwa 10 % zu wenig. Bei 10 l/min liefert er 149 Hz (894 Impulse pro Liter), die Abweichung ist vernachlässigbar. Die Sensoren 2", 1 1/2" und 1 1/4" sind linear, dort spielt das keine Rolle.
:::

**Weitere Daten aus den Produktangaben:**

- **Versorgung:** 3,5–24 V DC (YF-DN32-S: 5–24 V DC), höchstens 15 mA. Die 5 V von `DI_COM` reichen also aus.
- **Anschluss:** rot = Versorgung (IN), gelb = Impulsausgang (OUT), schwarz = GND. Wie du den Sensor an den Waveshare anschließt, einschließlich des 4,7-kΩ-Widerstands, steht unter [Durchflusssensor anschließen](./waveshare-5-inch.html#durchflusssensor-anschliessen-optional).
