---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Heizen › Allgemein**

![Einstellungen › Heizen › Allgemein](/images/instellingen/de/heating_algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heizmodus** | Heizkurve / Externer Sollwert | Heizkurve | `Verwarmingsmodus` | Wie die Ziel-Vorlauftemperatur berechnet wird. Mit `Heizkurve` regelt OpenAmber witterungsgeführt anhand der Außentemperatur. Mit `Externer Sollwert` regelt die Anlage auf eine feste Temperatur oder einen in Home Assistant berechneten Sollwert. In Home Assistant heißen die Optionen `Stooklijn` und `Extern setpoint`. |
| **Externer Sollwert (°C)** | 15 bis 45 °C (Schritt 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Gewünschte Vorlauftemperatur, wenn der Heizmodus auf *Externer Sollwert* steht. Kann von Home-Assistant-Automatisierungen dynamisch angepasst werden (z. B. anhand eines smarten Thermostats oder der Strompreise). |
| **Heizleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Maximal | `Verwarmen vermogen` | Begrenzt die maximale Kompressorleistung im Heizbetrieb. Eine niedrigere Stufe senkt die maximale Kompressorfrequenz; die Wärmepumpe läuft leiser, behält einen höheren COP und taktet in der Übergangszeit weniger. |
