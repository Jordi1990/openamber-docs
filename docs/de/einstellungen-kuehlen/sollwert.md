---
title: Sollwert
---

# Sollwert

Am Display: **Einstellungen › Kühlen › Sollwert**

![Einstellungen › Kühlen › Sollwert](/images/instellingen/de/cooling_setpoint.jpg)

| Einstellung | Optionen / Bereich | Standard | Home-Assistant-Entität | Beschreibung |
| :-- | :-- | :-- | :-- | :-- |
| **Kühlmodus** | Interner Sollwert / Externer Sollwert | Interner Sollwert | `Koelmodus` | Wahl zwischen interner fester Temperaturregelung und externer Steuerung über Home Assistant. Nutze `Interner Sollwert` für eine einfache, eigenständige Anlage und `Externer Sollwert` für fortgeschrittene Regelungen (z. B. dynamisch knapp über dem aktuellen Taupunkt). In Home Assistant heißen die Optionen `Intern setpoint` und `Extern setpoint`. |
| **Sollwert (°C)** | 5 bis 25 °C (Schritt 1) | 7 °C | `Koelen setpoint` | Zieltemperatur des Kühlwassers im internen Kühlmodus. **Warnung:** Der Werkswert von 7 °C ist nur für Gebläsekonvektoren gedacht. Erhöhe ihn bei Fußbodenkühlung sofort auf mindestens 18 °C! |
| **Externer Sollwert (°C)** | 15 bis 45 °C (Schritt 1) | 30 °C | `Handmatig setpoint Cv-aanvoertemperatuur` | Aktive Vorlauftemperatur, wenn der Kühlmodus auf *Externer Sollwert* steht. Wird typischerweise über Home-Assistant-Automatisierungen anhand der Außentemperatur oder der relativen Luftfeuchte im Haus gesteuert. |
