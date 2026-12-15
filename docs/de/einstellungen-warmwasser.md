---
title: Warmwasser
---

# Warmwasser

Die Einstellungen für Trinkwarmwasser (DHW) steuern das Aufheizen des Warmwasserspeichers. OpenAmber bietet viele Möglichkeiten für sparsames Aufheizen, Zeitpläne (z. B. für eigenen Solarstrom), Winter-Boost und automatischen Legionellenschutz.

::: tip Empfohlene Reihenfolge
1. Stelle einen realistischen Grundkomfort ein (`Sollwert` und `Wiederstart-Delta`).
2. Wähle die Grundleistung und stelle den Pumpen-Startmodus auf Delta-T.
3. Aktiviere bei Bedarf den Zeitplan, um tagsüber mit Solarstrom zu laden.
4. Stelle die Winter-Temperaturschwelle und die Winterleistung ein.
5. Aktiviere und konfiguriere den periodischen Legionellenschutz.
:::

## Kategorie: Allgemein

![Warmwasser allgemein](/images/instellingen-tapwater-algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Sollwert (°C)** | 25 bis 75 °C (Schritt 1) | 55 °C | `Tapwater temperatuur setpoint` | Zieltemperatur des Warmwasserspeichers. Richtwert: 50 bis 55 °C ist ein guter Kompromiss zwischen Warmwasserkomfort und hoher Effizienz (COP). |
| **Wiederstart-Delta (°C)** | 5 bis 25 °C (Schritt 1) | 15 °C | `∆T herstart tapwater verwarmen` | Um wie viel die Speichertemperatur unter den Sollwert fallen muss, bevor die Wärmepumpe wieder Warmwasser bereitet. Bei 55 °C Sollwert und 15 °C Delta startet der Speicher erst bei 40 °C neu. Das verhindert unnötiges Takten. |
| **Grundleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Begrenzt | `Tapwater basisvermogen` | Begrenzt die Kompressorleistung bei der normalen Warmwasserladung. „Begrenzt“ sorgt für ruhiges Aufheizen mit niedrigeren Heißgastemperaturen und maximaler Effizienz. |
| **Startmodus Warmwasserpumpe** | Vorlauf wärmer als Speicher (ΔT) / Zusammen mit Kompressor | Vorlauf wärmer als Speicher (ΔT) | `Tapwater pomp startmodus` | Wann die Warmwasser-Ladepumpe anläuft. Im Delta-T-Modus startet die Pumpe erst, wenn der Vorlauf wärmer als der Speicher ist; so kühlt der Speicher beim Hochfahren des Kompressors nicht aus. |

---

## Kategorie: Zeitplan

Mit dem Wochenplan beschränkst du die Warmwasserbereitung auf bestimmte Zeiten und Tage, etwa um eigenen Solarstrom oder günstige Niedertarife optimal zu nutzen.

![Warmwasser-Zeitplan](/images/instellingen-tapwater-schema.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Warmwasser-Zeitplan** | Ein / Aus | Aus | `Tapwater schema actief` | Schaltet die Zeitplansteuerung ein. Wenn aus, darf der Speicher jederzeit laden, sobald die Temperatur unter `Sollwert - Wiederstart-Delta` fällt. |
| **Mo bis So** | Ein / Aus | Aus (pro Tag) | `Tapwater schema Maandag` bis `Tapwater schema Zondag` | An welchen Tagen der Speicher im Zeitfenster laden darf. An einem ausgeschalteten Tag lädt der Speicher gar nicht, solange der Zeitplan an ist. **Achtung:** Alle Tage sind standardmäßig aus. Schalte also zuerst die Tage ein, bevor du den Zeitplan aktivierst, sonst wird kein Warmwasser mehr bereitet. |
| **Startzeit** | 00:00 bis 23:30 (Schritt 30 min) | 10:00 | `Tapwater starttijd` | Beginn des erlaubten Ladefensters (z. B. 10:00, wenn die Solaranlage zu liefern beginnt). |
| **Endzeit** | 00:00 bis 23:30 (Schritt 30 min) | 17:00 | `Tapwater eindtijd` | Ende des Ladefensters. Fenster über Mitternacht werden voll unterstützt (z. B. 22:00 bis 06:00). |

---

## Kategorie: Winter

Bei niedrigen Außentemperaturen dauert das Aufheizen des Warmwassers länger. Der Wintermodus schaltet unterhalb einer einstellbaren Außentemperatur automatisch auf eine höhere Kompressorleistung.

![Warmwasser Winter](/images/instellingen-tapwater-winter.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Winterleistung** | Mittel / Erhöht / Hoch / Maximal | Mittel | `Tapwater wintervermogen` | Höhere Leistungsgrenze des Kompressors im Wintermodus, damit die Aufheizzeit bei Frost im Rahmen bleibt. |
| **Winter-Temperaturschwelle** | -20 bis 10 °C (Schritt 1) | 5 °C | `Buitentemperatuur Tapwater winter vermogen` | Außentemperatur, unter der der Wintermodus für Warmwasser aktiv wird. In kleinen Schritten anpassen und die Aufheizdauer beobachten. |

---

## Kategorie: Abtauen

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Abtauen über Warmwasserspeicher** | Ein / Aus | Aus | `Ontdooien via tapwatervat` | Führt eine Abtauung im Heizbetrieb mit Wasser aus dem Warmwasserspeicher statt aus dem Heizkreis durch, wenn der Heizungsvorlauf zu kalt für wirksames Abtauen ist (Tuo ≤ 22,5 °C) und der Speicher zwischen 30 und 60 °C hat. Der Speicher liefert dann die Wärme für die Abtauung und kühlt dabei etwas ab; das 3-Wege-Ventil geht dazu in die Warmwasserstellung. Nach 90 s prüft OpenAmber, ob der Speicher wirklich Wärme liefert (Tui über dem Startwert); wenn nicht, läuft die Abtauung doch über den Heizkreis, und der Speicher wird erst wieder genutzt, nachdem ein Warmwasserzyklus ihn aufgeheizt hat. Setzt eingeschaltetes Warmwasser voraus. Verfügbar in der Beta ([Beta-Kanal](./installation/firmware-flashen.html#updates-und-update-kanal)). |

---

## Kategorie: Legionellen

![Warmwasser Legionellen](/images/instellingen-tapwater-legionella.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Legionellenschutz** | Ein / Aus | Aus | `Legionellapreventie` | Schaltet die periodische thermische Desinfektion ein. Empfohlen für Haushalte mit Warmwasserspeicher. |
| **Legionellen-Intervall (Tage)** | 7 bis 60 Tage (Schritt 1) | 7 T | `Legionellapreventie herhaling (dagen)` | Abstand in Tagen zwischen automatischen Legionellen-Desinfektionen. Standardmäßig wöchentlich (7 Tage). |
| **Legionellen-Zieltemperatur (°C)** | 55 bis 65 °C (Schritt 1) | 60 °C | `Legionellapreventie doeltemperatuur` | Zieltemperatur während des Legionellenzyklus. Mindestens 60 °C gemäß Hygienerichtlinien. Kann bei Bedarf mithilfe des Heizstabs erreicht werden. |
