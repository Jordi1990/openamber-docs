---
title: SG-Ready
---

# SG-Ready

Am Display: **Einstellungen › Energie › SG-Ready**

![Einstellungen › Energie › SG-Ready](/images/instellingen/de/energie_sgready.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Heiz-Boost (°C)** | 0 bis 10 °C (Schritt 1) | 5 °C | `SG-Ready verwarmingsboost setpoint` | Zusätzliche Anhebung der Vorlauftemperatur über den Heizkurven- oder manuellen Sollwert bei Boost und Max-Boost. So wird der Fußboden als Wärmepuffer geladen. Begrenze den Boost, damit das Haus nicht überheizt. |
| **Warmwasser-Boost (°C)** | 0 bis 25 °C (Schritt 1) | 5 °C | `SG-Ready tapwaterboost setpoint` | Zusätzliche Anhebung der Speichertemperatur über den normalen Warmwasser-Sollwert bei Boost und Max-Boost. So lädt der Speicher mit günstigem Strom weiter, und später am Tag ist kein teurer Strom nötig. |
| **SG-Ready-Modus** | Normal / Sperre / Boost / Max-Boost | Normal | `SG-Ready modus` | Wählt den Zustand per Software, zusätzlich zu den Kontakten. Nicht am Touchscreen: Du setzt ihn über Home Assistant, die Weboberfläche oder EEBUS. Wird nicht gespeichert: Nach einem Neustart steht er wieder auf `Normaal`. |
