---
title: Winter
---

# Winter

Am Display: **Einstellungen › Warmwasser › Winter**

![Einstellungen › Warmwasser › Winter](/images/instellingen/de/dhw_winter.jpg)

Bei niedrigen Außentemperaturen dauert das Aufheizen des Warmwassers länger. Der Wintermodus schaltet unterhalb einer einstellbaren Außentemperatur automatisch auf eine höhere Kompressorleistung.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Winterleistung** | Mittel / Erhöht / Hoch / Maximal | Mittel | `Tapwater wintervermogen` | Höhere Leistungsgrenze des Kompressors im Wintermodus, damit die Aufheizzeit bei Frost im Rahmen bleibt. |
| **Winter-Temperaturschwelle** | -20 bis 10 °C (Schritt 1) | 5 °C | `Buitentemperatuur Tapwater winter vermogen` | Außentemperatur, unter der der Wintermodus für Warmwasser aktiv wird. In kleinen Schritten anpassen und die Aufheizdauer beobachten. |
