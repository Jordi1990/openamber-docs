---
title: Pumpendrehzahl
---

# Pumpendrehzahl

Am Display: **Einstellungen › Pumpe › Pumpendrehzahl**

![Einstellungen › Pumpe › Pumpendrehzahl](/images/instellingen/de/pump_pompsnelheid.jpg)

Feste Drehzahlen der Umwälzpumpe je Betriebsart (wenn die dynamische PWM-Regelung aus ist).

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Pumpendrehzahl Heizen** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid verwarmen` | Feste Pumpendrehzahl im Heizbetrieb. Suche einen Kompromiss zwischen ausreichendem Durchfluss über den Wärmetauscher und geringem Stromverbrauch und Strömungsgeräusch. |
| **Pumpendrehzahl Kühlen** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid koelen` | Feste Pumpendrehzahl im aktiven Kühlbetrieb. |
| **Pumpendrehzahl Warmwasser** | 0 bis 100 % (Schritt 1) | 100 % | `Pomp snelheid tapwater` | Pumpendrehzahl während der Warmwasserladung. Eine hohe Drehzahl fördert die schnelle Wärmeübertragung in der Speicherwendel. |
