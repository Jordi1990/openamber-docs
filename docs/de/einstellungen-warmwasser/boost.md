---
title: Boost
---

# Boost

Am Display: **Einstellungen › Warmwasser › Boost**

![Einstellungen › Warmwasser › Boost](/images/instellingen/de/dhw_boost.jpg)

Ein Warmwasser-Boost heizt den Speicher sofort auf, zum Beispiel vor einer langen Dusche. Gestartet wird ein Boost mit der **Boost**-Taste auf der Warmwasserkarte des Startbildschirms, mit dem Schalter auf dieser Seite oder aus Home Assistant (`Tapwaterboost`). Die Taste ist orange, solange der Boost läuft; erneut tippen beendet den Boost.

![Startbildschirm mit aktivem Boost](/images/instellingen/de/home_dhw_boost.jpg)

Während eines Boosts:

- startet das Aufheizen sofort, auch außerhalb des [Warmwasser-Zeitplans](./zeitplan.html) und auch wenn der Speicher noch über Sollwert − Neustart-Delta liegt;
- ist das Ziel der Warmwasser-Sollwert plus die **Sollwerterhöhung** (ein Legionellenlauf behält sein eigenes Ziel, wenn dieses höher ist);
- läuft der Kompressor mit der **Boost-Leistung**, aber nie unter der normalen Leistung oder der [Winterleistung](./winter.html);
- begrenzt der [Flüstermodus](../einstellungen-allgemein/fluestermodus.html) die Leistung nicht.

Der Boost endet von selbst, sobald der Speicher den Boost-Sollwert erreicht, wenn Warmwasser ausgeschaltet wird, oder spätestens nach 3 Stunden. Danach gilt wieder der normale Sollwert. Nach einem Neustart von OpenAmber ist der Boost aus.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Warmwasser-Boost** | An / Aus | Aus | `Tapwaterboost` | Startet oder beendet einen Boost. Schaltet sich von selbst aus, wenn der Boost fertig ist. |
| **Sollwerterhöhung** | 0 bis 20 °C (Schritt 1) | 5 °C | `Tapwaterboost setpointverhoging` | Grad über dem Warmwasser-Sollwert während eines Boosts. Mit 0 °C heizt der Boost nur bis zum normalen Sollwert. |
| **Boost-Leistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Maximal | `Tapwaterboost vermogen` | Kompressorleistung während eines Boosts. Ist die normale oder die Winterleistung höher, gilt diese. |
| **Zusatzheizung bei Boost** | An / Aus | Aus | `Tapwaterboost met bijverwarming` | Schaltet die Zusatzheizung zu, sobald die Warmwasserpumpe läuft, statt erst bei zu langsamem Aufheizen. Nicht, wenn der Speicher den Sollwert ohnehin gleich erreicht. |
