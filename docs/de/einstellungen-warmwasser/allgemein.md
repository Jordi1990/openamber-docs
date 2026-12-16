---
title: Allgemein
---

# Allgemein

Am Display: **Einstellungen › Warmwasser › Allgemein**

![Einstellungen › Warmwasser › Allgemein](/images/instellingen/de/dhw_algemeen.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Sollwert (°C)** | 25 bis 75 °C (Schritt 1) | 55 °C | `Tapwater temperatuur setpoint` | Zieltemperatur des Warmwasserspeichers. Richtwert: 50 bis 55 °C ist ein guter Kompromiss zwischen Warmwasserkomfort und hoher Effizienz (COP). |
| **Wiederstart-Delta (°C)** | 5 bis 25 °C (Schritt 1) | 15 °C | `∆T herstart tapwater verwarmen` | Um wie viel die Speichertemperatur unter den Sollwert fallen muss, bevor die Wärmepumpe wieder Warmwasser bereitet. Bei 55 °C Sollwert und 15 °C Delta startet der Speicher erst bei 40 °C neu. Das verhindert unnötiges Takten. |
| **Grundleistung** | Begrenzt / Sehr niedrig / Niedrig / Mittel / Erhöht / Hoch / Maximal | Begrenzt | `Tapwater basisvermogen` | Begrenzt die Kompressorleistung bei der normalen Warmwasserladung. „Begrenzt“ sorgt für ruhiges Aufheizen mit niedrigeren Heißgastemperaturen und maximaler Effizienz. |
| **Startmodus Warmwasserpumpe** | Vorlauf wärmer als Speicher (ΔT) / Zusammen mit Kompressor | Vorlauf wärmer als Speicher (ΔT) | `Tapwater pomp startmodus` | Wann die Warmwasser-Ladepumpe anläuft. Im Delta-T-Modus startet die Pumpe erst, wenn der Vorlauf wärmer als der Speicher ist; so kühlt der Speicher beim Hochfahren des Kompressors nicht aus. |
