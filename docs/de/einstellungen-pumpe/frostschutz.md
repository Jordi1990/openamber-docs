---
title: Frostschutz
---

# Frostschutz

Am Display: **Einstellungen › Pumpe › Frostschutz**

![Einstellungen › Pumpe › Frostschutz](/images/instellingen/de/pump_vorstbescherming.jpg)

Der zweistufige Frostschutz schützt die Außenleitungen und den Wärmetauscher bei kaltem Wetter vor dem Einfrieren.

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Außentemperatur Stufe 1** | 0,0 bis 10,0 °C (Schritt 0,1) | 5,0 °C | `Vorstbescherming 1e trap buiten temperatuur(Ta)` | Außentemperatur (Ta), unter der die Umwälzpumpe periodisch startet, um stehendes Wasser in den Außenleitungen in Bewegung zu halten. |
| **Außentemperatur Stufe 2** | 0,0 bis 10,0 °C (Schritt 0,1) | 4,0 °C | `Vorstbescherming 2e trap buiten temperatuur(Ta)` | Außentemperatur für Stufe 2 des Frostschutzes (intensiverer Pumpenzyklus oder elektrische Unterstützung). |
| **Wassertemperatur Stufe 2** | 0,0 bis 10,0 °C (Schritt 0,1) | 7,0 °C | `Vorstbescherming 2e trap water temperatuur (Tui)` | Rücklauftemperatur (Tui), unter der Stufe 2 sofort eingreift, damit der Plattenwärmetauscher nicht einfriert. |
