---
title: Konfiguration & Einstellungen
---

# Konfiguration und Einstellungen

Dieser Abschnitt beschreibt alle Einstellungen der OpenAmber-Benutzeroberfläche (UI) und ihre Zuordnung zu Home Assistant. Mit OpenAmber hast du die volle Kontrolle über Verhalten, Effizienz und Komfort deiner Itho Daalderop Amber Wärmepumpe.

::: tip Echtzeit-Synchronisation mit Home Assistant
Jede Einstellung auf dem Touchscreen steht auch in Home Assistant als Entität zur Verfügung. Änderungen werden in beide Richtungen synchronisiert und im nichtflüchtigen Flash-Speicher (NVS) des ESP32 oder direkt in den Modbus-EEPROM-Registern der Außeneinheit gespeichert.
:::

## Übersicht der Einstellungsseiten

![Einstellungen](/images/instellingen/de/overview.jpg)

Jede Kategorie hat eine Übersichtsseite mit den Kacheln am Display, und jede Kachel hat eine eigene Seite mit den Einstellungen, einem Bildschirmfoto, den Standardwerten und den Home-Assistant-Entitäten.

Die Seiten folgen den Kacheln unter **Einstellungen** auf dem Display. Klicke auf eine Kategorie für ihre Einstellungen mit Erklärung, Standardwerten und Home-Assistant-Entitäten:

<div class="config-grid">
  <a class="config-card" href="./einstellungen-allgemein.html">
    <h3>⚙️ Allgemein</h3>
    <p>Systemaufbau, Display, Analytics, Mischer Zone 1 & 2, Fühlerabgleich, Flüstermodus und Durchflussquelle (Durchflusssensor oder Pumpenkennlinie).</p>
  </a>
  <a class="config-card" href="./einstellungen-thermostat.html">
    <h3>🌡️ Thermostat</h3>
    <p>Interner Raumthermostat oder externe Anforderung (verdrahteter Kontakt oder Home Assistant), Sollwerte, Totbänder, Bluetooth-Sensoren und Funkthermostat.</p>
  </a>
  <a class="config-card" href="./einstellungen-pumpe.html">
    <h3>🔄 Pumpe</h3>
    <p>Umwälzpumpe P0, P1 & P2, Spülintervalle, feste Drehzahlen, dynamische Delta-T-Regelung mit PID und zweistufiger Frostschutz.</p>
  </a>
  <a class="config-card" href="./einstellungen-heizen.html">
    <h3>🔥 Heizen</h3>
    <p>Heizmodus, Heizkurve pro Zone (5 Punkte), Leistungskurve je Außentemperatur, Start- und Stoppdelta, maximale Vorlauftemperatur und Notbetrieb.</p>
  </a>
  <a class="config-card" href="./einstellungen-kuehlen.html">
    <h3>❄️ Kühlen</h3>
    <p>Kühlmodus, interner oder externer Kühlsollwert, Leistungskurve sowie Start- und Stoppdelta.</p>
  </a>
  <a class="config-card" href="./einstellungen-warmwasser.html">
    <h3>🚿 Warmwasser</h3>
    <p>Speichertemperatur, Neustartdelta, Wochenplan, Leistungskurve, Abtauen über den Warmwasserspeicher und Legionellenschutz.</p>
  </a>
  <a class="config-card" href="./einstellungen-zusatzheizung.html">
    <h3>🔌 Zusatzheizung</h3>
    <p>Heizstab (internes Element oder externe Quelle), Boost nach dem Abtauen, Gradminuten-Schwelle und Warmwasserunterstützung.</p>
  </a>
  <a class="config-card" href="./einstellungen-energiemanagement.html">
    <h3>⚡ Energiemanagement</h3>
    <p>SG Ready (Kontakte oder Home Assistant) und EEBUS für Energiemanagementsysteme: bei PV-Überschuss puffern, bei Netzengpass drosseln.</p>
  </a>
  <a class="config-card" href="./einstellungen-verbindung.html">
    <h3>📶 Verbindung</h3>
    <p>WLAN-Verbindung des Displays und Bluetooth-Sensoren für Raumtemperatur und Außenluftfeuchte.</p>
  </a>
  <a class="config-card" href="./einstellungen-erweitert.html">
    <h3>🔧 Erweitert</h3>
    <p>PID-Regler, Bodenwannenheizung, Abtauen, Kompressor, Lüfter und Durchflussüberwachung.</p>
  </a>
  <a class="config-card" href="./abtauen.html">
    <h3>🧊 Abtauen (Defrost)</h3>
    <p>Wie das OpenAmber-Abtauen funktioniert, mit adaptivem Intervall und Eiszähler mit optionalem Feuchtesensor.</p>
  </a>
  <a class="config-card" href="./wartung.html">
    <h3>🛠️ Wartung</h3>
    <p>Kontrolliertes Stoppen, Wartungsmodus, Entlüftungsroutine und Durchflusskalibrierung mit dem Heizstab.</p>
  </a>
</div>

---

## Die Tabellenspalten

Jede Einstellungsseite enthält Tabellen mit diesen Spalten:

| Spalte | Bedeutung |
| :-- | :-- |
| **Einstellung** | Der Name, wie er auf dem OpenAmber-Touchscreen erscheint (mit deutscher Displaysprache). |
| **Optionen / Bereich** | Die erlaubten Werte, die Auswahlmöglichkeiten oder der Zahlenbereich mit Einheit und Schrittweite. |
| **Standard** | Die Werkseinstellung oder der empfohlene Standardwert bei Inbetriebnahme. |
| **Home-Assistant-Entität** | Der Entitätsname, wie Home Assistant ihn anzeigt (ESPHome-Integration). Steht dort *nur am Display*, ist die Einstellung in Home Assistant nicht verfügbar. |
| **Beschreibung** | Was die Einstellung macht, wie sie wirkt und praktische Tipps zum Einregeln deiner Anlage. |

::: tip Entitätsnamen bleiben Niederländisch
Die Firmware gibt ihren Home-Assistant-Entitäten niederländische Namen, egal welche Displaysprache du wählst. Deshalb stehen in der Home-Assistant-Spalte niederländische Namen, etwa *Tapwater aanwezig* für **Warmwasser vorhanden**. Auch die Optionen von Auswahl-Entitäten sind in Home Assistant niederländisch.
:::

## Entitätstypen in Home Assistant

Home Assistant bildet die Entity-ID aus Gerätename und Entitätsname. Mit dem Standard-Gerätenamen *OpenAmber* wird *Tapwater aanwezig* zu `switch.openamber_tapwater_aanwezig`. Hast du dem Gerät einen anderen Namen gegeben, beginnt die Entity-ID mit diesem Namen. Die genaue ID findest du in Home Assistant bei der Entität unter **Einstellungen > Geräte & Dienste > Entitäten**.

Die Entitäten von OpenAmber folgen den Konventionen von Home Assistant:

- **`switch.*`**: Ein/Aus-Schalter für Funktionen, Zeitpläne und Komponenten (z. B. *Tapwater aanwezig*).
- **`number.*`**: Zahlenwerte, Offsets, Temperaturen und PID-Parameter (z. B. *Tapwater temperatuur setpoint*).
- **`select.*`**: Auswahlmenüs mit festen Optionen (z. B. *Verwarmingsmodus*).
- **`datetime.*`**: Uhrzeiten für Zeitpläne und Zeitfenster (z. B. *Tapwater starttijd*).
- **`sensor.*`**: Messwerte und Echtzeitzustände von Sensoren oder Berechnungen.

::: warning Vorsicht mit Extremwerten
Ändere erweiterte Parameter (wie PID-Regelung, Abtauschwellen und Deltas) immer in kleinen Schritten und beobachte das Verhalten der Anlage mindestens 24 bis 48 Stunden, bevor du weitere Änderungen vornimmst.
:::
